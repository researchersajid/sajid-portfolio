import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CYBER_SECURITY,
  PROJECT_ITEMS,
  SKILL_GROUPS,
  WORK_EXPERIENCE,
} from '../content/portfolio';
import {
  filterProjectsByCategory,
  formatCounterValue,
  getWrappedSlideIndex,
} from './portfolioUtils';

test('filterProjectsByCategory returns all items for All and filters accurately by domain', () => {
  assert.equal(filterProjectsByCategory(PROJECT_ITEMS, 'All').length, PROJECT_ITEMS.length);

  const cvProjects = filterProjectsByCategory(PROJECT_ITEMS, 'Computer Vision');
  assert.equal(cvProjects.length, 1);
  assert.equal(cvProjects[0]?.id, 'mangofusionnet-app');

  const llmProjects = filterProjectsByCategory(PROJECT_ITEMS, 'LLM & Data');
  assert.equal(llmProjects.length, 2);

  const flutterProjects = filterProjectsByCategory(PROJECT_ITEMS, 'Mobile / Flutter');
  assert.equal(flutterProjects.length, 3);
});

test('formatCounterValue formats integer counts with commas and decimals cleanly', () => {
  assert.equal(formatCounterValue(3.91, 2), '3.91');
  assert.equal(formatCounterValue(3900, 0), '3,900');
  assert.equal(formatCounterValue(25825, 0), '25,825');
  assert.equal(formatCounterValue(12, 0), '12');
});

test('getWrappedSlideIndex wraps forward and backward safely across slide boundaries', () => {
  assert.equal(getWrappedSlideIndex(0, 1, 5), 1);
  assert.equal(getWrappedSlideIndex(4, 1, 5), 0);
  assert.equal(getWrappedSlideIndex(0, -1, 5), 4);
  assert.equal(getWrappedSlideIndex(2, -1, 5), 1);
  assert.equal(getWrappedSlideIndex(0, 1, 0), 0);
});

test('SKILL_GROUPS, CYBER_SECURITY, and WORK_EXPERIENCE reflect latest exact user updates', () => {
  const aiGroup = SKILL_GROUPS.find((group) => group.id === 'ai-ml');
  assert.ok(aiGroup);
  assert.deepEqual(aiGroup.items, [
    'Python',
    'PyTorch',
    'NumPy',
    'Pandas',
    'OpenCV',
    'YOLO',
    'Swin / Vision Transformers',
    'Grad-CAM & SHAP',
  ]);
  assert.equal(aiGroup.subSections, undefined);

  assert.equal(CYBER_SECURITY.rankPlaceholder, 'Top 5 Finisher — Cyber Security Contest');
  assert.equal(WORK_EXPERIENCE.role, 'Data Analyst');
});
