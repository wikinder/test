import { createInstance } from "i18next";
import { defaultLanguage } from "../site-language.ts";
import { uiResources } from "./ui-translations.ts";

export interface UiStrings {
  editPage: string;
  editPageFrom: (originalLanguageName: string) => string;
  byline: string;
  translationNotice: (originalLanguageName: string) => string;
  originalArticle: string;
  redirect: string;
  notFound: string;
  contents: string;
  close: string;
  errorTitle: string;
  errorRetry: string;
  skipToContent: string;
}

// i18next instance; interpolation is unescaped because React escapes the
// rendered strings.
const i18n = createInstance();
void i18n.init({
  resources: uiResources,
  fallbackLng: defaultLanguage,
  interpolation: { escapeValue: false },
});

// UI strings for a language, falling back per key to the default
// language.
export const getUiStrings = (language: string): UiStrings => {
  const t = i18n.getFixedT(language);
  return {
    editPage: t("editPage"),
    editPageFrom: (name) => t("editPageFrom", { name }),
    byline: t("byline"),
    translationNotice: (name) => t("translationNotice", { name }),
    originalArticle: t("originalArticle"),
    redirect: t("redirect"),
    notFound: t("notFound"),
    contents: t("contents"),
    close: t("close"),
    errorTitle: t("errorTitle"),
    errorRetry: t("errorRetry"),
    skipToContent: t("skipToContent"),
  };
};

