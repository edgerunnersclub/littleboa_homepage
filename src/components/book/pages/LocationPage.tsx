import { useContent } from "@/i18n/locale-context";
import { ChapterPageLayout } from "../ChapterPageLayout";
import { PageShell } from "../PageShell";

export function LocationPage() {
  const c = useContent();
  return (
    <PageShell>
      <ChapterPageLayout
        label={c.location.chapterLabel}
        className="page-chapter--location"
      >
        <h2 className="page-chapter__title">{c.location.title}</h2>

        <p className="page-chapter__text">{c.location.address}</p>

        <div className="page-chapter__map">
          <iframe
            src={c.location.mapEmbedUrl}
            title="LITTLE BOA location"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        <a
          href={c.location.mapLinkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="page-chapter__link"
        >
          {c.location.mapLinkLabel}
        </a>

        <div className="page-chapter__hours">
          <p className="page-chapter__hours-label">{c.location.hoursLabel}</p>
          <p className="page-chapter__text">{c.location.hours}</p>
          <p className="page-chapter__status">{c.status}</p>
        </div>
      </ChapterPageLayout>
    </PageShell>
  );
}
