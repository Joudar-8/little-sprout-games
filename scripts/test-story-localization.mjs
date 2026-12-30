import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { STORIES, getStoryTitle, getStoryPageText, getStoryEndMatter, isStoryAvailable } from '../src/stories.js';
import { LANGUAGES } from '../src/i18nPlatform.js';

for (const language of LANGUAGES) {
  for (const story of STORIES) {
    assert.ok(getStoryTitle(story, language.code), `Missing title: ${story.id} / ${language.code}`);
    assert.ok(isStoryAvailable(story, language.code), `Story should be complete: ${story.id} / ${language.code}`);
    const endMatter = getStoryEndMatter(story, language.code);
    assert.ok(endMatter?.learningObjective, `Missing learning objective: ${story.id} / ${language.code}`);
    assert.ok(endMatter?.takeaway, `Missing takeaway: ${story.id} / ${language.code}`);
    assert.ok(endMatter?.caregiverQuestion, `Missing caregiver question: ${story.id} / ${language.code}`);
    for (const [index, page] of story.pages.entries()) {
      assert.ok(getStoryPageText(page, language.code), `Missing page: ${story.id} / ${index} / ${language.code}`);
    }
  }
}

const incompleteStory = {
  id: 'test-incomplete',
  titles: { 'en-US': 'English only' },
  pages: [{ text: { 'en-US': 'English page' } }, { text: { 'en-US': 'Another English page' } }],
  endMatter: {
    learningObjective: { 'en-US': 'A test objective' },
    takeaway: { 'en-US': 'A test takeaway' },
    caregiverQuestion: { 'en-US': 'A test question?' }
  }
};
assert.equal(getStoryTitle(incompleteStory, 'nl-NL'), null, 'Missing title must not silently fall back to English');
assert.equal(getStoryTitle(incompleteStory, 'nl-NL'), null, 'Unregistered locale must not normalize to English');
assert.equal(getStoryPageText(incompleteStory.pages[0], 'nl-NL'), null, 'Unregistered locale page must not normalize to English');
assert.equal(isStoryAvailable(incompleteStory, 'nl-NL'), false, 'Unregistered Dutch locale must remain unavailable');

assert.equal(getStoryPageText(incompleteStory.pages[0], 'nl-NL'), null, 'Missing page must not silently fall back to English');
assert.equal(isStoryAvailable(incompleteStory, 'nl-NL'), false, 'Incomplete Dutch story must not be listed');
assert.equal(isStoryAvailable(incompleteStory, 'en-US'), true, 'Complete English story remains available');
const missingEndMatterStory = { id: 'test-no-end-matter', titles: { 'en-US': 'No ending metadata' }, pages: [{ text: { 'en-US': 'A complete page' } }] };
assert.equal(isStoryAvailable(missingEndMatterStory, 'en-US'), false, 'A story without localized end matter must not be listed');

const incompletePageStory = { id: 'test-incomplete-page', titles: { 'nl-NL': 'Nederlandse titel' }, pages: [{ text: { 'nl-NL': 'Nederlandse pagina' } }, { text: { 'en-US': 'English-only page' } }] };
assert.equal(isStoryAvailable(incompletePageStory, 'nl-NL'), false, 'One untranslated page makes the full story unavailable');

const mainSource = await readFile(new URL('../src/main.js', import.meta.url), 'utf8');
assert.doesNotMatch(mainSource, /setTimeout\(\(\)\s*=>\s*sound\.speak/, 'Opening a story must never autoplay narration');
assert.match(mainSource, /btn-story-bedtime/, 'Bedtime mode control must be present');
assert.match(mainSource, /sound\.stopSpeech\(\);\s*state\.storyMode = 'bedtime'/, 'Switching to bedtime must stop narration');
assert.match(mainSource, /btn-story-anytime/, 'Anytime mode control must be present');
console.log(`Story locale tests passed: ${STORIES.length} stories × ${LANGUAGES.length} supported locales, end-matter coverage, and no-autoplay guards.`);
