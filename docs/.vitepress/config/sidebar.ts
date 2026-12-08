import { primaryNav } from './nav';

export function getSectionSidebar(routePath: string) {
  const clean = routePath.startsWith('/') ? routePath : `/${routePath}`;
  if (clean.startsWith('/recommend/')) return primaryNav[0].groups;
  if (clean.startsWith('/observatory/') || clean.startsWith('/evidence/')) return primaryNav[1].groups;
  if (clean.startsWith('/routes/')) return primaryNav[2].groups;
  if (clean.startsWith('/brands/') || clean.startsWith('/reviews/') || clean.startsWith('/compare/') || clean.startsWith('/offers/')) return primaryNav[3].groups;
  if (clean.startsWith('/pricing/') || clean.startsWith('/tools/')) return primaryNav[4].groups;
  if (clean.startsWith('/clients/')) return primaryNav[5].groups;
  if (clean.startsWith('/academy/') || clean.startsWith('/ai/') || clean.startsWith('/scenarios/')) return primaryNav[6].groups;
  if (clean.startsWith('/intel/') || clean.startsWith('/methodology/') || clean.startsWith('/about/') || clean.startsWith('/disclosure/') || clean.startsWith('/editorial-policy/')) return primaryNav[7].groups;
  return [];
}
