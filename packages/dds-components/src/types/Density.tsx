export const DENSITIES = ['tight', 'default', 'loose'] as const;

export type Density = (typeof DENSITIES)[number];

export function createDensities<T extends Array<Density>>(...sizes: T): T {
  return sizes;
}
