import { useContent } from "@/i18n/locale-context";
import { ChapterLine, ChapterPageLayout } from "../ChapterPageLayout";
import { PageShell } from "../PageShell";

export function ProductPage() {
  const c = useContent();
  return (
    <PageShell>
      <ChapterPageLayout label={c.chapter2.chapterLabel}>
        {c.chapter2.lines.map((line, i) => (
          <ChapterLine
            key={i}
            italic={i === c.chapter2.lines.length - 1}
          >
            {line}
          </ChapterLine>
        ))}
      </ChapterPageLayout>
    </PageShell>
  );
}
