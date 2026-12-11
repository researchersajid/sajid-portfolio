import type { ProjectCategory, ProjectItem } from '../content/portfolio';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Computer Vision',
  'LLM & Data',
  'Mobile / Flutter',
];

export function filterProjectsByCategory(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter(
    (project) => project.category === category || project.categories.includes(category)
  );
}

export function formatCounterValue(value: number, decimals: number): string {
  if (decimals > 0) {
    return value.toFixed(decimals);
  }
  return Math.round(value).toLocaleString('en-US');
}

export function getWrappedSlideIndex(current: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return (((current + delta) % total) + total) % total;
}
