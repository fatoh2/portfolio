import cv from "@/content/cv.json";
import { cvPdfPath, type Locale } from "@/content/portfolio";
import { getDictionary } from "@/content/ui";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { TrackedAnchor } from "./tracked-link";

/**
 * The CV as plain server-rendered text. The furniture follows the visitor's language; the CV itself
 * is English on every address, so it is marked lang="en" dir="ltr" to keep dates and full stops in
 * order on right-to-left pages. Every field of cv.json is shown except pdfFooter.
 */
export function CvPage({ locale }: { locale: Locale }) {
  const labels = getDictionary(locale).cv;
  return (
    <div className="site-shell" id="top">
      <SiteHeader locale={locale} currentPath="/cv" />
      <main className="cv-main">
        <div className="cv-actions">
          <TrackedAnchor
            className="cv-download"
            href={cvPdfPath}
            download
            eventName="resume_download"
            eventData={{ placement: "cv-page", locale }}
          >
            {labels.download}
          </TrackedAnchor>
          {labels.englishNote ? <p className="cv-note">{labels.englishNote}</p> : null}
        </div>
        <article className="cv-sheet" lang="en" dir="ltr">
          <header className="cv-head">
            <h1 translate="no">{cv.name}</h1>
            <p className="cv-tagline">{cv.tagline}</p>
            <ul className="cv-contacts">
              {cv.contacts.map((contact) => {
                const external = contact.href.startsWith("https://");
                return (
                  <li key={contact.href}>
                    <a
                      href={contact.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noreferrer" : undefined}
                    >
                      {contact.label}
                    </a>
                  </li>
                );
              })}
              <li>{cv.location}</li>
            </ul>
          </header>

          <section className="cv-section">
            <h2>{cv.headings.summary}</h2>
            <p>{cv.summary}</p>
          </section>

          <section className="cv-section">
            <h2>{cv.headings.experience}</h2>
            {cv.experience.map((role) => (
              <div className="cv-role" key={`${role.company}-${role.period}`}>
                <div className="cv-role-head">
                  <h3>
                    {role.title} - {role.company}
                  </h3>
                  <p className="cv-period">{role.period}</p>
                </div>
                <ul className="cv-bullets">
                  {role.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="cv-section">
            <h2>{cv.headings.skills}</h2>
            <dl className="cv-skills">
              {cv.skills.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.items}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="cv-section">
            <h2>{cv.headings.education}</h2>
            <p>{cv.education}</p>
            <ul className="cv-languages">
              {cv.languages.map((language) => (
                <li key={language}>{language}</li>
              ))}
            </ul>
          </section>
        </article>
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
