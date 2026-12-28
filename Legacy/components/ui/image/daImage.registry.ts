/**
 * DaImage.registry.ts
 * Centralized image registry for the application.
 * Reference images by their typed name instead of file paths.
 */

import { generalImages } from "./registries/general.registry";
import { portfolioImages } from "./registries/portfolio.registry";
import { servicesImages } from "./registries/services.registry";
import { brandsImages } from "./registries/brands.registry";

export const IMAGE_MAP = {
  ...generalImages,
  ...portfolioImages,
  ...servicesImages,
  ...brandsImages,
} as const;

export type DaImageName = keyof typeof IMAGE_MAP;

/**
 * Robustly matches a file path to an image registry name.
 * Handles whitespace, line endings, and leading slashes.
 */
export function getImageNameFromPath(path: string): DaImageName | undefined {
  if (!path) return undefined;
  
  // Clean the path: remove whitespace, normalize slashes, remove carriage returns
  const cleanPath = path.trim().replace(/\\/g, '/').replace(/\r/g, '');
  
  // Ensure leading slash
  const normalizedPath = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
  
  // 1. Try exact match
  let entry = Object.entries(IMAGE_MAP).find(([, value]) => value.src === normalizedPath);
  if (entry) return entry[0] as DaImageName;

  // 2. Try match without leading slash (if registry paths ever skip them)
  const pathWithoutSlash = normalizedPath.substring(1);
  entry = Object.entries(IMAGE_MAP).find(([, value]) => value.src === pathWithoutSlash);
  if (entry) return entry[0] as DaImageName;

  // 3. Try fuzzy match (ends with the same path)
  entry = Object.entries(IMAGE_MAP).find(([, value]) => normalizedPath.endsWith(value.src) || value.src.endsWith(normalizedPath));
  if (entry) return entry[0] as DaImageName;

  return undefined;
}
