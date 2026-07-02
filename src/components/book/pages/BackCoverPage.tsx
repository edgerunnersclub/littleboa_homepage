import { useContent } from "@/i18n/locale-context";
import { PageShell } from "../PageShell";

export function BackCoverPage() {
  const c = useContent();
  return (
    <PageShell variant="back">
      <div className="page-chapter page-chapter--back">
        <div className="page-chapter__body page-chapter__body--back">
          <p className="font-serif text-lg text-cream/80">{c.tagline}</p>
          <p className="font-display text-2xl tracking-[0.15em] text-cream">
            {c.name}
          </p>
        </div>

        <div className="page-chapter__footer page-chapter__footer--back">
          <div className="flex gap-3">
            <SocialBookmark
              href={c.social.instagram}
              label={c.social.instagramLabel}
              icon="IG"
            />
            <SocialBookmark
              href={c.social.tiktok}
              label={c.social.tiktokLabel}
              icon="TT"
            />
          </div>
          <p className="text-[10px] tracking-wide text-cream/40">
            © {new Date().getFullYear()} {c.name}
          </p>
        </div>
      </div>
    </PageShell>
  );
}

function SocialBookmark({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="bookmark-link group flex flex-col items-center gap-0.5"
      aria-label={label}
    >
      <span className="bookmark-link__ribbon">{icon}</span>
      <span className="text-[9px] text-cream/50 group-hover:text-cream/80">
        {label}
      </span>
    </a>
  );
}
