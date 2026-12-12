import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { getProject, locales, t } from "@/content/portfolio";
import { ProjectPage } from "./project-page";

vi.mock("./contact-form", () => ({ ContactForm: () => null }));

describe("ElsewhereCo logo film", () => {
  it.each(locales)("plays in the %s gallery only when pressed, over its poster", (locale) => {
    const project = getProject("elsewhereco");
    if (!project) throw new Error("Missing ElsewhereCo project");
    const film = project.media.find((media) => media.video);
    if (!film) throw new Error("Missing the logo film");
    const document = new DOMParser().parseFromString(
      renderToStaticMarkup(<ProjectPage project={project} locale={locale} />),
      "text/html",
    );
    const video = document.querySelector(".project-gallery video");
    expect(video?.getAttribute("src")).toBe("/work/elsewhereco/logo-film.mp4");
    expect(video?.getAttribute("poster")).toBe(film.src);
    expect(video?.getAttribute("aria-label")).toBe(t(film.alt, locale));
    expect(video?.hasAttribute("controls")).toBe(true);
    expect(video?.hasAttribute("autoplay")).toBe(false);
    expect(project.media[0].video).toBeUndefined();
  });
});
