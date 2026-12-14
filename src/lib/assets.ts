import { ASSET_BASE_URL } from "@/config/assets.config";

export function assetPath(path: string): string {
  const baseUrl = (
    ASSET_BASE_URL ||
    process.env.NEXT_PUBLIC_BASE_PATH ||
    ""
  ).replace(/\/+$/, "");

  const cleanPath = path.replace(/^\/+/, "");

  return `${baseUrl}/${cleanPath}`;
}