import { useContent } from "@/i18n/locale-context";
import { ChapterLine, ChapterPageLayout } from "../ChapterPageLayout";
import { PageShell } from "../PageShell";

export function StoryPage() {
  const c = useContent();
  return (
    <PageShell>
      <ChapterPageLayout label={c.story.chapterLabel}>
        {c.story.lines.map((line, i) => (
          <ChapterLine
            key={i}
            italic={i === c.story.lines.length - 1}
          >
            {line}
          </ChapterLine>
        ))}
      </ChapterPageLayout>
    </PageShell>
  );
}
