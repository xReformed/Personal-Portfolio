import type { IconType } from "react-icons";
import {
  SiCss,
  SiDocker,
  SiDotnet,
  SiExpress,
  SiGit,
  SiMongodb,
  SiNodedotjs,
  SiPrisma,
  SiReact,
  SiTypescript,
} from "react-icons/si";
import { VscAzure } from "react-icons/vsc";
import PageHeader from "../components/PageHeader";
import CtaBand from "../components/CtaBand";
import { experience } from "../data/experience";

const strengths = [
  {
    title: "Backend Development",
    description: "Building robust APIs and server infrastructure",
  },
  {
    title: "UI/UX Design",
    description: "Keen eye for detail, layout, and user experience",
  },
  {
    title: "Problem Solving",
    description: "Can debug for hours without losing focus",
  },
  {
    title: "Communication",
    description: "Translating tech concepts for any audience",
  },
  {
    title: "Frontend Development",
    description: "React, TypeScript, modern web technologies",
  },
  {
    title: "Adaptability",
    description: "Quick to learn new frameworks and languages",
  },
  {
    title: "Creativity",
    description: "Finding elegant solutions to complex problems",
  },
];

const toolkit: { name: string; Icon: IconType }[] = [
  { name: "React", Icon: SiReact },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "Express", Icon: SiExpress },
  { name: "MongoDB", Icon: SiMongodb },
  { name: "Prisma", Icon: SiPrisma },
  { name: "TypeScript", Icon: SiTypescript },
  { name: ".NET", Icon: SiDotnet },
  { name: "Docker", Icon: SiDocker },
  { name: "Azure", Icon: VscAzure },
  { name: "Git", Icon: SiGit },
  { name: "CSS", Icon: SiCss },
];

const About = () => (
  <>
    <PageHeader
      eyebrow="About"
      title={["Building", "things that", "matter"]}
      lead="Full-stack developer working across the MERN stack — MongoDB, Express, React and Node.js — with Prisma as my ORM of choice."
    />

    <section className="page-section" aria-labelledby="about-profile">
      <h2 id="about-profile" className="section-label">
        <span>01</span>Profile
      </h2>
      <div className="space-y-6">
        <p className="profile-statement">
          I'm a full-stack developer with a passion for building things that
          matter, crafting applications that are both functional and visually
          compelling.
        </p>
        <p className="max-w-2xl leading-relaxed text-muted">
          When I'm not coding, you'll find me exploring new technologies,
          contributing to open source, and keeping up with the ever-changing
          JavaScript ecosystem.
        </p>
      </div>
    </section>

    <section className="page-section" aria-labelledby="about-experience">
      <h2 id="about-experience" className="section-label">
        <span>02</span>Experience
      </h2>
      <ol>
        {experience.map((job) => (
          <li key={`${job.company}-${job.start}`} className="job">
            <p className="job-period">
              {job.start} —{" "}
              {job.end ?? <span className="job-present">Present</span>}
            </p>
            <div className="flex flex-col items-start gap-3">
              <div>
                <h3 className="job-role">{job.role}</h3>
                <p className="job-company">
                  {job.company}
                  <span> · {job.location}</span>
                </p>
              </div>
              <ul className="job-highlights">
                {job.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
                {job.tech.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>

    <section className="page-section" aria-labelledby="about-strengths">
      <h2 id="about-strengths" className="section-label">
        <span>03</span>Strengths
      </h2>
      <ul className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
        {strengths.map((s) => (
          <li key={s.title} className="strength">
            <h3 className="strength-title">{s.title}</h3>
            <p className="strength-description">{s.description}</p>
          </li>
        ))}
      </ul>
    </section>

    <section className="page-section" aria-labelledby="about-toolkit">
      <h2 id="about-toolkit" className="section-label">
        <span>04</span>Toolkit
      </h2>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {toolkit.map(({ name, Icon }) => (
          <li key={name} className="tool">
            <Icon className="tool-icon" aria-hidden="true" />
            <span className="tool-name">{name}</span>
          </li>
        ))}
      </ul>
    </section>

    <CtaBand />
  </>
);

export default About;
