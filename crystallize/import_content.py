#!/usr/bin/env python3
"""Create the folders, products and home document from content.json via the
Crystallize PIM API (uses the token of the logged-in `crystallize` CLI), then
publish them. Items that already exist (matched by path) are skipped.

  python3 crystallize/import_content.py gressenberger
"""
import json, re, subprocess, sys, urllib.request

tenant_identifier = sys.argv[1]
out = subprocess.run(["crystallize", "token", "pim", "--no-interactive"], capture_output=True, text=True).stdout
tok = json.loads(out[out.index("{"):out.rindex("}") + 1])
HEAD = {"Content-Type": "application/json", **tok}

def gql(query, variables=None):
    req = urllib.request.Request("https://pim.crystallize.com/graphql", method="POST", headers=HEAD,
                                 data=json.dumps({"query": query, "variables": variables or {}}).encode())
    res = json.load(urllib.request.urlopen(req))
    if res.get("errors"):
        raise SystemExit(json.dumps(res["errors"], indent=2, ensure_ascii=False))
    return res["data"]

tenant_id = [t["tenant"]["id"] for t in gql("{ me { tenants { tenant { id identifier } } } }")["me"]["tenants"] if t["tenant"]["identifier"] == tenant_identifier][0]
ops = json.load(open("crystallize/content.json"))["operations"]
MUT = {"folder/create": ("folder", "CreateFolderInput"), "product/create": ("product", "CreateProductInput"),
       "item/create": ("document", "CreateDocumentInput")}
ids = {}

# resume support: reuse items that already exist (matched by path)
root = gql("query($t:ID!){ tenant { get(id:$t){ rootItemId } } }", {"t": tenant_id})["tenant"]["get"]["rootItemId"]
def walk(node):
    for c in node.get("children") or []:
        ids[c["path"].lstrip("/").split("/")[-1]] = c["itemId"]
        walk(c)
walk(gql("query($i:ID!){ tree { getNode(itemId:$i, language:\"de\"){ children { itemId path children { itemId path } } } } }", {"i": root})["tree"]["getNode"])

def sub(o):
    if isinstance(o, str):
        m = re.fullmatch(r"\{\{(.*)\}\}", o)
        return ids[m.group(1)] if m else o
    if isinstance(o, list): return [sub(x) for x in o]
    if isinstance(o, dict): return {k: sub(v) for k, v in o.items()}
    return o

for op in ops:
    kind = {"folder/create": "folder", "product/create": "product", "item/create": "document", "document/create": "document"}.get(op["intent"])
    if not kind: continue
    ref, lang = op["_ref"], op["language"]
    if ref in ids: continue
    inp = {k: v for k, v in sub(op).items() if k not in ("intent", "_ref", "language", "resourceIdentifier")}
    inp["tenantId"] = tenant_id
    t = {"folder": "CreateFolderInput", "product": "CreateProductInput", "document": "CreateDocumentInput"}[kind]
    d = gql(f"mutation($i:{t}!,$l:String!){{ {kind} {{ create(input:$i, language:$l){{ id }} }} }}", {"i": inp, "l": lang})
    ids[ref] = d[kind]["create"]["id"]
    print("created", ref, ids[ref])

for ref, id_ in ids.items():
    gql("mutation($id:ID!,$l:String!){ item { publish(id:$id, language:$l){ id } } }", {"id": id_, "l": "de"})
    print("published", ref)
