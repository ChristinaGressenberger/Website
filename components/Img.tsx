import type { Img as ImgT } from "@/lib/types";
import { asset } from "@/lib/util";

export default function Img({ img }: { img: ImgT }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={asset(img.src)} alt={img.alt} />;
}
