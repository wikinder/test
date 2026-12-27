import type { ArticlePageData } from "../page-data/route-view";
import type { ArticleEntry } from "../pipeline/content.ts";
import ArticleMeta from "./ArticleMeta";
import TocToggle from "./toc/TocToggle";
import Typeset from "./Typeset";

// One article page; redirects and stubs never reach this view.
export default function ArticleView({
  entry,
  data,
}: {
  entry: ArticleEntry;
  data: ArticlePageData;
}) {
  return (
    <article>
      <header className="relative">
        <h1 className="text-4xl font-extrabold">
          <TocToggle label={data.ui.contents} />
          {entry.data.title}
        </h1>
        {/* The meta bundle is typed as ArticleMetaProps itself; enumerating
            its optional fields would pass explicit undefined values, which
            exactOptionalPropertyTypes rejects. */}
        <ArticleMeta {...data.meta}>
        </ArticleMeta>
      </header>

      <Typeset hasMath={data.hasMath} articleKey={entry.id}>
        <div className="prose mx-auto mt-8 w-full">{data.body}</div>
      </Typeset>
    </article>
  );
}
