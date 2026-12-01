type LoaderProps = {
  src: string;
  width: number;
  quality?: number;
};

// Static export has no image optimizer. Prefix local files with the Pages base path.
export default function imageLoader({ src }: LoaderProps) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  if (src.startsWith("/") && !src.startsWith("//")) {
    return `${base}${src}`;
  }
  return src;
}
