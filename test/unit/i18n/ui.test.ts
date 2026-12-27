import assert from "node:assert/strict";
import { test } from "vitest";
import { type UiStrings, getUiStrings } from "../../../src/i18n/ui.ts";
import { defaultLanguage, supportedLanguages } from "../../../src/site-config.ts";

// UiStrings as plain data, its two functions called on a fixed name.
// The Record type makes the list exhaustive: a new string that is not
// added here fails the type check instead of escaping the comparison.
const snapshot = (ui: UiStrings): Record<keyof UiStrings, string> => ({
  editPage: ui.editPage,
  editPageFrom: ui.editPageFrom("Japanese"),
  byline: ui.byline,
  translationNotice: ui.translationNotice("Japanese"),
  originalArticle: ui.originalArticle,
  redirect: ui.redirect,
  notFound: ui.notFound,
  contents: ui.contents,
  close: ui.close,
  errorTitle: ui.errorTitle,
  errorRetry: ui.errorRetry,
  skipToContent: ui.skipToContent,
});

test("getUiStrings gives every supported language a complete set of strings", () => {
  for (const language of supportedLanguages) {
    const strings = snapshot(getUiStrings(language));
    for (const [key, value] of Object.entries(strings)) {
      assert.equal(typeof value, "string", `${language}.${key}`);
      assert.notEqual(value, "", `${language}.${key}`);
    }
    assert.ok(strings.editPageFrom.includes("Japanese"));
    assert.ok(strings.translationNotice.includes("Japanese"));
  }
});

test("getUiStrings reads the language's own strings", () => {
  assert.equal(getUiStrings("en").contents, "Contents");
  assert.equal(getUiStrings("ja").contents, "目次");
  assert.equal(getUiStrings("de").contents, "Inhalt");
  assert.equal(getUiStrings("en").editPageFrom("Japanese"), "Edit this page (Japanese)");
  assert.equal(getUiStrings("ja").translationNotice("英語"), "英語からの翻訳");
});

test("getUiStrings falls back to the default language for unsupported ones", () => {
  assert.deepEqual(snapshot(getUiStrings("fr")), snapshot(getUiStrings(defaultLanguage)));
});
