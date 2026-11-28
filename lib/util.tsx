import { Fragment } from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Prefix local public/ paths with the base path; leave remote URLs alone. */
export const asset = (src: string) => (src.startsWith("/") ? `${basePath}${src}` : src);

/** Render lines separated by <br>. */
export function Lines({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((l, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {l}
        </Fragment>
      ))}
    </>
  );
}
