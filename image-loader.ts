// GitHub Pages has no image server: serve files as-is, under the repo's sub-path.
export default function loader({ src }: { src: string; width: number; quality?: number }) {
  return src.startsWith("/") ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}` : src;
}
