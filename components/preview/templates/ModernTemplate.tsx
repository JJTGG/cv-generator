import type {
  CVDocument,
  CVSection,
  Education,
  Experience,
  Project,
  Certification,
} from "@/lib/document/types";
import {
  getBasics,
  getCertifications,
  getEducation,
  getExperience,
  getProjects,
  getSkills,
  getSummary,
} from "@/lib/document/operations";
import type { ReactNode } from "react";

type ModernTemplateProps = {
  document: CVDocument;
};

function hasText(value: string) {
  return value.trim().length > 0;
}

function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-6 break-inside-auto">
      <h2 className="mb-3 border-l-4 border-blue-700 pl-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-900">
        {title}
      </h2>
      {children}
    </section>
  );
}

function DateRange({
  startDate,
  endDate,
}: {
  startDate: string;
  endDate: string;
}) {
  const range = [startDate, endDate].filter(hasText).join(" — ");

  return range ? (
    <span className="shrink-0 text-xs text-slate-500">{range}</span>
  ) : null;
}

function ExperienceEntry({ item }: { item: Experience }) {
  const heading = item.role || item.company;

  return (
    <div className="mb-4 break-inside-avoid">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        {hasText(heading) ? (
          <h3 className="font-semibold text-slate-900">{heading}</h3>
        ) : null}
        <DateRange startDate={item.startDate} endDate={item.endDate} />
      </div>
      {[item.company, item.location].filter(hasText).length > 0 ? (
        <p className="text-sm text-slate-600">
          {[item.company, item.location].filter(hasText).join(" · ")}
        </p>
      ) : null}
      {hasText(item.description) ? (
        <p className="mt-1 whitespace-pre-line break-words text-sm leading-5 text-slate-700">
          {item.description}
        </p>
      ) : null}
    </div>
  );
}

function EducationEntry({ item }: { item: Education }) {
  return (
    <div className="mb-3 break-inside-avoid">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-semibold text-slate-900">
          {item.degree || item.school}
        </h3>
        <DateRange startDate={item.startDate} endDate={item.endDate} />
      </div>
      {[item.school, item.location].filter(hasText).length > 0 ? (
        <p className="text-sm text-slate-600">
          {[item.school, item.location].filter(hasText).join(" · ")}
        </p>
      ) : null}
    </div>
  );
}

function ProjectEntry({ item }: { item: Project }) {
  return (
    <div className="mb-3 break-inside-avoid">
      {hasText(item.name) ? (
        <h3 className="font-semibold text-slate-900">{item.name}</h3>
      ) : null}
      {hasText(item.description) ? (
        <p className="whitespace-pre-line break-words text-sm leading-5 text-slate-700">
          {item.description}
        </p>
      ) : null}
      {hasText(item.link) ? (
        <a
          href={item.link}
          target="_blank"
          rel="noreferrer"
          className="break-all text-xs text-blue-800 underline underline-offset-2"
        >
          {item.link}
        </a>
      ) : null}
    </div>
  );
}

function CertificationEntry({ item }: { item: Certification }) {
  return (
    <div className="mb-3 break-inside-avoid">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-semibold text-slate-900">{item.name}</h3>
        {hasText(item.date) ? (
          <span className="text-xs text-slate-500">{item.date}</span>
        ) : null}
      </div>
      {[item.issuer, item.link].filter(hasText).length > 0 ? (
        <p className="break-all text-sm text-slate-600">
          {[item.issuer, item.link].filter(hasText).join(" · ")}
        </p>
      ) : null}
    </div>
  );
}

function hasSectionContent(section: CVSection) {
  switch (section.type) {
    case "basics":
      return Object.values(section.data).some(hasText);
    case "summary":
      return hasText(section.data);
    case "skills":
      return section.data.some(hasText);
    case "experience":
      return section.data.some((item) =>
        [item.role, item.company, item.location, item.startDate, item.endDate, item.description].some(hasText),
      );
    case "education":
      return section.data.some((item) =>
        [item.degree, item.school, item.location, item.startDate, item.endDate].some(hasText),
      );
    case "projects":
      return section.data.some((item) =>
        [item.name, item.description, item.link].some(hasText),
      );
    case "certifications":
      return section.data.some((item) =>
        [item.name, item.issuer, item.date, item.link].some(hasText),
      );
    case "custom":
      return hasText(section.data.content);
    default:
      return false;
  }
}

export function ModernTemplate({ document }: ModernTemplateProps) {
  const basics = getBasics(document);
  const basicsVisible = document.sections.some(
    (section) => section.type === "basics" && section.visible,
  );
  const summary = getSummary(document);
  const skills = getSkills(document).filter(hasText);
  const experience = getExperience(document).filter((item) =>
    [item.role, item.company, item.location, item.startDate, item.endDate, item.description].some(hasText),
  );
  const education = getEducation(document).filter((item) =>
    [item.degree, item.school, item.location, item.startDate, item.endDate].some(hasText),
  );
  const projects = getProjects(document).filter((item) =>
    [item.name, item.description, item.link].some(hasText),
  );
  const certifications = getCertifications(document).filter((item) =>
    [item.name, item.issuer, item.date, item.link].some(hasText),
  );
  const visibleSections = [...document.sections]
    .filter((section) => section.type !== "basics")
    .filter((section) => section.visible && hasSectionContent(section))
    .sort((a, b) => a.order - b.order);

  return (
    <article className="cv-paper cv-document mx-auto border-t-[7px] border-blue-700 bg-white text-[13px] leading-relaxed text-slate-800 shadow-sm print:mx-0 print:shadow-none">
      {basicsVisible ? (
        <header className="border-b border-slate-200 pb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-800">
            {basics.title || "Curriculum Vitae"}
          </p>
          <h1 className="mt-1 break-words text-3xl font-bold tracking-tight text-slate-950">
            {basics.name || "Your Name"}
          </h1>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
            {hasText(basics.email) ? (
              <a href={`mailto:${basics.email}`} className="break-all">
                {basics.email}
              </a>
            ) : null}
            {hasText(basics.phone) ? <span>{basics.phone}</span> : null}
            {hasText(basics.location) ? <span>{basics.location}</span> : null}
            {hasText(basics.website) ? (
              <a href={basics.website} target="_blank" rel="noreferrer" className="break-all underline underline-offset-2">
                {basics.website}
              </a>
            ) : null}
            {hasText(basics.linkedin) ? (
              <a href={basics.linkedin} target="_blank" rel="noreferrer" className="break-all underline underline-offset-2">
                {basics.linkedin}
              </a>
            ) : null}
          </div>
        </header>
      ) : null}

      {visibleSections.map((section) => {
        switch (section.type) {
          case "basics":
            return null;
          case "summary":
            return (
              <Section key={section.id} title={section.title || "Profile"}>
                <p className="whitespace-pre-line break-words text-sm leading-5 text-slate-700">{summary}</p>
              </Section>
            );
          case "experience":
            return (
              <Section key={section.id} title={section.title || "Experience"}>
                {experience.map((item) => <ExperienceEntry key={item.id} item={item} />)}
              </Section>
            );
          case "education":
            return (
              <Section key={section.id} title={section.title || "Education"}>
                {education.map((item) => <EducationEntry key={item.id} item={item} />)}
              </Section>
            );
          case "skills":
            return (
              <Section key={section.id} title={section.title || "Skills"}>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span key={skill} className="border border-slate-200 bg-slate-50 px-2 py-0.5 text-sm text-slate-700">{skill}</span>
                  ))}
                </div>
              </Section>
            );
          case "projects":
            return (
              <Section key={section.id} title={section.title || "Projects"}>
                {projects.map((item) => <ProjectEntry key={item.id} item={item} />)}
              </Section>
            );
          case "certifications":
            return (
              <Section key={section.id} title={section.title || "Certifications"}>
                {certifications.map((item) => <CertificationEntry key={item.id} item={item} />)}
              </Section>
            );
          case "custom":
            return (
              <Section key={section.id} title={section.title || "Additional information"}>
                <p className="whitespace-pre-line break-words text-sm leading-5 text-slate-700">{section.data.content}</p>
              </Section>
            );
          default:
            return null;
        }
      })}
    </article>
  );
}
