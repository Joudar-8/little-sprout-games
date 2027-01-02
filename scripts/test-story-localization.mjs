import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { STORIES, getStoryTitle, getStoryPageText, getStoryPageImageAlt, getStoryEndMatter, isStoryAvailable } from '../src/stories.js';
import { LANGUAGES } from '../src/i18nPlatform.js';

for (const language of LANGUAGES) {
  for (const story of STORIES) {
    const title = getStoryTitle(story, language.code);
    if (!title) {
      assert.equal(isStoryAvailable(story, language.code), false, `Untranslated story must stay unavailable: ${story.id} / ${language.code}`);
      continue;
    }
    assert.ok(isStoryAvailable(story, language.code), `Story should be complete: ${story.id} / ${language.code}`);
    const endMatter = getStoryEndMatter(story, language.code);
    assert.ok(endMatter?.learningObjective, `Missing learning objective: ${story.id} / ${language.code}`);
    assert.ok(endMatter?.takeaway, `Missing takeaway: ${story.id} / ${language.code}`);
    assert.ok(endMatter?.caregiverQuestion, `Missing caregiver question: ${story.id} / ${language.code}`);
    for (const [index, page] of story.pages.entries()) {
      assert.ok(getStoryPageText(page, language.code), `Missing page: ${story.id} / ${index} / ${language.code}`);
      if (page.image) {
        assert.ok(getStoryPageImageAlt(page, language.code), `Missing localized image alt: ${story.id} / ${index} / ${language.code}`);
      }
    }
  }
}

const lsS02 = STORIES.find((story) => story.id === 'story_ls_s02_seed_found_spot');
assert.ok(lsS02, 'The distinct LS-S02 story entry must exist');
assert.equal(lsS02.pages.length, 8, 'LS-S02 must contain eight illustrated story pages');
assert.equal(isStoryAvailable(lsS02, 'en-US'), true, 'LS-S02 must be available in US English');
assert.equal(isStoryAvailable(lsS02, 'ar'), true, 'LS-S02 must be available in MSA Arabic');
for (const language of LANGUAGES.filter((item) => !['en-US', 'ar'].includes(item.code))) {
  assert.equal(isStoryAvailable(lsS02, language.code), false, `LS-S02 must not appear before translation: ${language.code}`);
}
for (const [index, page] of lsS02.pages.entries()) {
  assert.ok(page.image, `LS-S02 page ${index + 1} needs an illustration`);
  const imagePath = new URL(`../public${page.image}`, import.meta.url);
  const imageInfo = await stat(imagePath);
  assert.ok(imageInfo.size > 0, `LS-S02 image must be non-empty: ${page.image}`);
}


const lsS07 = STORIES.find((story) => story.id === 'story_ls_s07_new_baby');
assert.ok(lsS07, 'The distinct LS-S07 story entry must exist');
assert.equal(lsS07.ageLevel, 1, 'LS-S07 must belong to Little Sprout');
assert.equal(lsS07.pages.length, 8, 'LS-S07 must contain eight illustrated story pages');
assert.equal(getStoryTitle(lsS07, 'en-US'), 'A New Little Baby at Home');
assert.equal(getStoryTitle(lsS07, 'ar'), 'طفل صغير جديد في البيت');
assert.equal(isStoryAvailable(lsS07, 'en-US'), true, 'LS-S07 must be available in US English');
assert.equal(isStoryAvailable(lsS07, 'ar'), true, 'LS-S07 must be available in MSA Arabic');
for (const language of LANGUAGES.filter((item) => !['en-US', 'ar'].includes(item.code))) {
  assert.equal(isStoryAvailable(lsS07, language.code), false, `LS-S07 must not appear before translation: ${language.code}`);
}
for (const [index, page] of lsS07.pages.entries()) {
  assert.equal(page.image, `/assets/stories/LS-S07/${index + 1}.png`, `LS-S07 page ${index + 1} must use its matching numbered PNG`);
  assert.ok(getStoryPageImageAlt(page, 'en-US'), `LS-S07 page ${index + 1} needs English image alt text`);
  assert.ok(getStoryPageImageAlt(page, 'ar'), `LS-S07 page ${index + 1} needs Arabic image alt text`);
  const imagePath = new URL(`../public${page.image}`, import.meta.url);
  const imageInfo = await stat(imagePath);
  assert.ok(imageInfo.size > 0, `LS-S07 illustration must be non-empty: ${page.image}`);
}
assert.ok(getStoryEndMatter(lsS07, 'en-US')?.caregiverQuestion, 'LS-S07 needs English caregiver end matter');
assert.ok(getStoryEndMatter(lsS07, 'ar')?.caregiverQuestion, 'LS-S07 needs Arabic caregiver end matter');


const ceS07 = STORIES.find((story) => story.id === 'story_ce_s07_garden_quiet');
assert.ok(ceS07, 'The distinct CE-S07 story entry must exist');
assert.equal(ceS07.ageLevel, 2, 'CE-S07 must belong to Curious Explorer');
assert.equal(ceS07.pages.length, 12, 'CE-S07 must contain twelve illustrated spreads');
assert.equal(getStoryTitle(ceS07, 'en-US'), 'The Day the Garden Went Quiet');
assert.equal(getStoryTitle(ceS07, 'ar'), 'اليوم الذي هدأت فيه أصوات الحديقة');
assert.equal(isStoryAvailable(ceS07, 'en-US'), true, 'CE-S07 must be available in US English');
assert.equal(isStoryAvailable(ceS07, 'ar'), true, 'CE-S07 must be available in MSA Arabic');
for (const language of LANGUAGES.filter((item) => !['en-US', 'ar'].includes(item.code))) {
  assert.equal(isStoryAvailable(ceS07, language.code), false, `CE-S07 must not appear before translation: ${language.code}`);
}
for (const [index, page] of ceS07.pages.entries()) {
  assert.equal(page.image, `/assets/stories/CE-S07/${index + 1}.png`, `CE-S07 spread ${index + 1} must use its matching numbered PNG`);
  assert.ok(getStoryPageImageAlt(page, 'en-US'), `CE-S07 spread ${index + 1} needs English image alt text`);
  assert.ok(getStoryPageImageAlt(page, 'ar'), `CE-S07 spread ${index + 1} needs Arabic image alt text`);
  const imagePath = new URL(`../public${page.image}`, import.meta.url);
  const imageInfo = await stat(imagePath);
  assert.ok(imageInfo.size > 0, `CE-S07 illustration must be non-empty: ${page.image}`);
}
assert.ok(getStoryEndMatter(ceS07, 'en-US')?.caregiverQuestion, 'CE-S07 needs English caregiver end matter');
assert.ok(getStoryEndMatter(ceS07, 'ar')?.caregiverQuestion, 'CE-S07 needs Arabic caregiver end matter');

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
console.log(`Story locale tests passed: ${STORIES.length} stories; translated locales, LS-S02 and CE-S07 bilingual coverage, twenty-eight illustration assets, end matter, and no-autoplay guards verified.`);
