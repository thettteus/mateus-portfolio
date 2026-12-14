import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import BookCall from '@/components/ui/BookCall';
import { BOOK, EMAIL, GITHUB, LINKEDIN } from '@/components/sections/Contact/links';
import type { Dict } from '@/i18n/dictionaries';

const PHOTO = '/assets/me/profile_pic.avif';

const ICONS: Record<string, ReactNode> = {
  product: <path pathLength={1} d="M24 2.8L42.36 13.4M24 24L42.36 13.4M5.64 13.4L24 24M5.64 13.4L24 2.8M42.36 34.6L24 45.2M24 24L24 45.2M42.36 13.4L42.36 34.6M24 45.2L5.64 34.6M5.64 34.6L5.64 13.4M33.18 39.9L33.18 18.7M42.36 24L24 34.6M27.86 15.63L27.03 16.02L26.09 16.31L25.06 16.49L24 16.55L22.94 16.49L21.91 16.31L20.97 16.02L20.14 15.63L19.47 15.15L18.96 14.6L18.65 14.01L18.55 13.4L18.65 12.79L18.96 12.2L19.47 11.65L20.14 11.17L20.97 10.78L21.91 10.49L22.94 10.31L24 10.25L25.06 10.31L26.09 10.49L27.03 10.78L27.86 11.17L28.53 11.65L29.04 12.2L29.35 12.79L29.45 13.4L29.35 14.01L29.04 14.6L28.53 15.15L27.86 15.63Z" />,
  engineering: <path pathLength={1} d="M32.89 8.89 37.56 10.44 39.11 15.11 34.44 13.56Z M32.89 8.89 11.89 29.89M34.44 13.56 13.44 34.56M39.11 15.11 18.11 36.11M11.89 29.89 7.2 40.8 18.11 36.11M13.44 34.56 7.2 40.8M11.89 29.89 13.44 34.56 18.11 36.11M9.08 36.44 9.7 38.3 11.56 38.92" />,
  data: <path pathLength={1} d="M12 13v22M36 13v22M12 24a12 6.93 0 0 0 24 0M12 35a12 6.93 0 0 0 24 0M12 13a12 6.93 0 1 0 24 0a12 6.93 0 1 0-24 0" />,
  ai: <path pathLength={1} d="M19.5 13Q23.84 24.16 35 28.5Q23.84 32.84 19.5 44Q15.16 32.84 4 28.5Q15.16 24.16 19.5 13ZM35.5 4.5Q37.74 10.26 43.5 12.5Q37.74 14.74 35.5 20.5Q33.26 14.74 27.5 12.5Q33.26 10.26 35.5 4.5Z" />,
};

// rough width of the CTA row in em, so the CSS can shrink it to one line (CJK glyphs are 1em wide)
const ems = (text: string) => [...text].reduce((w, c) => w + (/[\u3000-\u9fff\uff00-\uffef]/.test(c) ? 1 : 0.47), 0);

const AREAS = ['product', 'ai', 'engineering', 'data'] as const;

export default function Hero({ t, bookCall }: { t: Dict['hero']; bookCall: string }) {
  return (
    <section id="top" tabIndex={-1} className="cover" aria-labelledby="hero-title" style={{ '--fit': t.titleFit, '--cta-em': (ems(t.ask) + ems(bookCall) + 6.9).toFixed(2) } as CSSProperties}>
      <div className="container">
        <div className="cover-grid">
          <h1 className="cover-title" id="hero-title">
            {t.title[0]}
            <br />
            {t.title[1]}
          </h1>
          <p className="cover-dek">
            {t.dek}
          </p>
          <div className="cover-actions">
            <a className="quiet" href={`mailto:${EMAIL}?subject=${encodeURIComponent(t.askSubject)}`}>
              <span>{t.ask}</span>
              <svg className="quiet-mail" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
                <path d="m4 7 8 6 8-6" />
              </svg>
            </a>
            <BookCall href={BOOK} size="md" external>{bookCall}</BookCall>
          </div>

          <div className="cover-photo-cell">
            <div className="cover-id">
              <div className="cover-photo">
                <Image
                  src={PHOTO}
                  alt={t.portraitAlt}
                  fill
                  sizes="(max-width: 699px) 40vw, 18vw"
                  draggable={false}
                  priority
                  unoptimized
                />
              </div>
              <div className="cover-id-body">
                <div className="cover-id-top">
                  <p className="cover-id-name">
                    Matt P. S.
                    <svg viewBox="0 0 24 24" role="img" aria-label={t.verified}>
                      <path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34z" />
                      <path className="check" d="M10.54 16.2 6.8 12.46l1.41-1.42 2.26 2.26 4.82-5.25 1.47 1.35z" />
                    </svg>
                  </p>
                  <p className="cover-id-role">{t.role[0]}<br />{t.role[1]}</p>
                  <p className="cover-id-loc">{t.location}</p>
                </div>
                <p className="cover-id-bio">
                  {t.bio}
                </p>
                <ul className="cover-id-links">
                  <li>
                    <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 4.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                      <span>LinkedIn</span>
                    </a>
                  </li>
                  <li>
                    <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
                      <span>GitHub</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <ul className="areas" aria-label={t.areasLabel}>
          {AREAS.map(id => (
            <li key={id} className="area">
              <svg className="area-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                {ICONS[id]}
              </svg>
              <div>
                <b>{t.areas[id].title}</b>
                <span>{t.areas[id].sub}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
