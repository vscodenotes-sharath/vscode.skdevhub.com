import { ASSET_BASE_URL } from "../../../config/assets.config";

export function resolveGifUrl(
  gif: string,
  basePath = "",
  cdnBase = ASSET_BASE_URL
): string | undefined {
  const value = gif.trim();

  // Support existing external URLs
  if (/^https?:\/\//i.test(value)) {
    try {
      const url = new URL(value);

      return url.hostname && !url.username && !url.password
        ? value
        : undefined;
    } catch {
      return undefined;
    }
  }

  // Validate relative asset paths
  if (
    !value ||
    value.startsWith("//") ||
    /[:\\?#\s]/.test(value)
  ) {
    return undefined;
  }

  const path = value.replace(/^\/+/, "");

  if (
    !path ||
    path.split("/").some(
      part => !part || part === "." || part === ".."
    )
  ) {
    return undefined;
  }

  // Use CloudFront CDN
  if (cdnBase) {
    return `${cdnBase.replace(/\/+$/, "")}/${path}`;
  }

  // Fall back to local hosting when CDN is disabled
  const prefix = basePath.replace(/^\/+|\/+$/g, "");

  return `${prefix ? `/${prefix}` : ""}/${path}`;
}