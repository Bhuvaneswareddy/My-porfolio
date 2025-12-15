// app/page.tsx
"use client";

import Link from "next/link";

const projects = [
  {
    title: "Hotel Management System Integrating Salesforce",
    tech: [
      "Node.js",
      "Next.js",
      "MySQL",
      "Salesforce",
      "JWT",
      "Express.js",
      "Tailwind CSS",
    ],
    description:
      "Multi-branch hotel management with room booking, food ordering, service requests, sales tracking, and role-based access control.",
    live: "https://hmsfrontend-nine-lime.vercel.app/", // 👈 LIVE WEBSITE
    github:
      "https://github.com/Bhuvaneswareddy/hotel_management_system_integrating_salesforce",
  },
];


const skills = [
  "Java",
  "OOPs",
  "Spring Boot",
  "Salesforce (Admin/Dev)",
  "JavaScript",
  "TypeScript",
  "Next.js",
  "REST APIs",
  "Angular",
  "HTML & CSS",
  "MySQL",
  "Git & GitHub",
];

const internships = [
  {
    company: "Infosys",
    role: "Software Development Intern",
    duration: "July 2025 – July 2026(On-Going)",
    location: "Chennai, India",
    tech: ["Java", "Spring Boot", "Angular","REST APIs","JWT"],
    description:
      "Gained hands‑on experience in building enterprise applications using Java, Spring Boot, RESTful APIs, MySQL, and Angular for full stack integration.",
    // 👇 this must match the file name in public/certificates
    //certificate: "/certificates/ibm-cic.pdf",
  },
  {
    company: "Smart Internz",
    role: "Salesforce Developer Virtual Internship",
    duration: "Aug 2023 – Oct 2023",
    location: "Virtual",
    tech: ["Salesforce", "Apex", "LWC", "REST APIs","Triggers","Workflows"],
    description:
      "Gained hands‑on experience in customizing Salesforce applications, building Apex triggers, and developing Lightning components.",
    certificate: "/certificates/salesforce-dev.pdf",
  },
  {
    company: "Smart Interz",
    role: "Salesforce Administrator Internship",
    duration: "May 2024 – Jun 2024",
    location: "Virtual",
    tech: ["Service Cloud & Process Automation", "Flow & Chatter Security", "Reports & Dashboards"],
    description:
      "Acquired practical skills in managing Salesforce environments, configuring workflows, and implementing role‑based security.",
    certificate: "/certificates/salesforce-admin.pdf",
  },
];

const education = [
  {
    degree: "B.Tech – Computer Science and Business Systems",
    institution: "Sree Vidyanikethan Engineering Collage",
    duration: "2021 – 2025",
    location: "Tirupati, India",
    score: "CGPA: 7.7 / 10 ", // or "Percentage: 82%"
  },
  {
    degree: "Intermediate (MPC)",
    institution: "Abhyas Junior Collage",
    duration: "2019 – 2021",
    location: "Proddatur, India",
    score: "Percentage: 94.3%",
  },
   {
    degree: "Class X",
    institution: "Aditya High School",
    duration: "2018 – 2019",
    location: "Proddatur, India",
    score: "CGPA: 9.5 / 10",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      {/* Navbar */}
      <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <span className="text-lg font-semibold tracking-tight">
            bhuvan<span className="text-sky-400">.dev</span>
          </span>

          <div className="flex gap-4 text-sm">
            <a href="#projects" className="hover:text-sky-400">
              Projects
            </a>
            <a href="#skills" className="hover:text-sky-400">
              Skills
            </a>
             <a href="#internships" className="hover:text-sky-400">
             Internships
             </a>
             <a href="#education" className="hover:text-sky-400">
              Education
              </a>
            <a href="#contact" className="hover:text-sky-400">
              Contact
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-16 md:flex-row md:items-center">
        <div className="flex-1 space-y-4">
          <p className="text-sm uppercase tracking-[0.2em] text-sky-400">
            Hello, I'm
          </p>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            Bhuvaneswar Reddy
          </h1>
          <h2 className="text-xl text-slate-300 md:text-2xl">
            2025 B.Tech • Computer Science And Business Systems
          </h2>
          <p className="max-w-xl text-sm text-slate-400 md:text-base">
            I am currently working as a Java Full Stack Developer Intern at Infosys,
             where I contribute to building enterprise applications using 
             Java, Spring Boot, RESTful APIs, and MySQL. My role involves 
             developing and integrating backend services with front‑end components 
             while gaining practical exposure to system design and debugging in a professional environment.

          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#projects"
              className="rounded-full border border-sky-500 bg-sky-500 px-4 py-2 text-sm font-medium text-slate-950 shadow-sm hover:bg-sky-400"
            >
              View my projects
            </a>
            <a
              href="https://github.com/Bhuvaneswareddy" // change this
              target="_blank"
              className="rounded-full border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 hover:border-sky-500 hover:text-sky-400"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/bhuvaneswar-reddy-0ba72126b/" // change this
              target="_blank"
              className="rounded-full border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 hover:border-sky-500 hover:text-sky-400"
            >
              LinkedIn
            </a>
            <a
              href="/resume/Bhuvan-Resume.pdf"
              target="_blank"
              className="rounded-full border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 hover:border-sky-500 hover:text-sky-400"
            >
              Download Resume
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="border-y border-slate-800 bg-slate-900/20"
      >
        <div className="mx-auto max-w-5xl px-4 py-10">
          <h3 className="mb-3 text-lg font-semibold text-slate-100">
            About me
          </h3>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-300 md:text-base">
            I&apos;m a Computer Science and Business Systems graduate (2025) with
            a strong interest in backend development, Salesforce ecosystem, and
            full-stack web development. I enjoy designing systems, working on
            real-world projects, and continuously learning new technologies.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="mx-auto max-w-5xl px-4 py-10">
        <h3 className="mb-4 text-lg font-semibold text-slate-100">
          Skills & Technologies
        </h3>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-200 md:text-sm"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="border-y border-slate-800 bg-slate-900/20"
      >
        <div className="mx-auto max-w-5xl px-4 py-10">
          <h3 className="mb-4 text-lg font-semibold text-slate-100">
            Projects
          </h3>
          <p className="mb-6 text-sm text-slate-400">
            A selection of the projects I&apos;ve worked on recently.
          </p>

          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/40 p-4 shadow-sm"
              >
                <div>
                  <h4 className="text-base font-semibold text-slate-100 md:text-lg">
                    {project.title}
                  </h4>
                  <p className="mt-2 text-sm text-slate-300">
                    {project.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-slate-800 px-2.5 py-1 text-[11px] text-slate-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-4 flex gap-4">
                {/* Live Website */}
                <a
                  href={project.live}
                  target="_blank"
                  className="text-sm font-medium text-emerald-400 hover:underline"
                >
                  Live Demo →
                </a>

                {/* GitHub */}
                <a
                  href={project.github}
                  target="_blank"
                  className="text-sm font-medium text-sky-400 hover:underline"
                >
                  View Code →
                </a>
              </div>

              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Internships */}
<section
  id="internships"
  className="border-y border-slate-800 bg-slate-900/20"
>
  <div className="mx-auto max-w-5xl px-4 py-10">
    <h3 className="mb-4 text-lg font-semibold text-slate-100">
      Internships
    </h3>
    <p className="mb-6 text-sm text-slate-400">
      Hands-on experience I gained during my internships.
    </p>

    <div className="space-y-4">
      {internships.map((item) => (
        <article
          key={item.company + item.role}
          className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4 shadow-sm"
        >
          <div className="flex flex-col justify-between gap-2 md:flex-row md:items-center">
            <div>
              <h4 className="text-base font-semibold text-slate-100 md:text-lg">
                {item.role}
              </h4>
              <p className="text-sm text-slate-300">{item.company}</p>
            </div>
            <div className="text-xs text-slate-400 md:text-sm md:text-right">
              <p>{item.duration}</p>
              <p>{item.location}</p>
            </div>
          </div>

          <p className="mt-3 text-sm text-slate-300">
            {item.description}
          </p>

          <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2">
              {item.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-slate-800 px-2.5 py-1 text-[11px] text-slate-200"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* 👇 View Certificate button */}
            {item.certificate && (
              <a
                href={item.certificate}
                target="_blank"
                className="text-sm font-medium text-sky-400 hover:underline"
              >
                View Certificate →
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  </div>
</section>
{/* Education */}
<section
  id="education"
  className="border-y border-slate-800 bg-slate-900/20"
>
  <div className="mx-auto max-w-5xl px-4 py-10">
    <h3 className="mb-4 text-lg font-semibold text-slate-100">
      Education
    </h3>
    <p className="mb-6 text-sm text-slate-400">
      My academic background and qualifications.
    </p>

    <div className="space-y-4">
      {education.map((item) => (
        <article
          key={item.degree + item.institution}
          className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4 shadow-sm"
        >
          <div className="flex flex-col justify-between gap-2 md:flex-row md:items-center">
            <div>
              <h4 className="text-base font-semibold text-slate-100 md:text-lg">
                {item.degree}
              </h4>
              <p className="text-sm text-slate-300">{item.institution}</p>
            </div>
            <div className="text-xs text-slate-400 md:text-sm md:text-right">
              <p>{item.duration}</p>
              <p>{item.location}</p>
            </div>
          </div>

          {item.score && (
            <p className="mt-3 text-sm text-slate-300">
              {item.score}
            </p>
          )}
        </article>
      ))}
    </div>
  </div>
</section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-5xl px-4 py-10">
        <h3 className="mb-4 text-lg font-semibold text-slate-100">
          Contact
        </h3>
        <p className="mb-4 max-w-xl text-sm text-slate-300 md:text-base">
          Want to reach out for an opportunity, collaboration, or just to say
          hi? I&apos;m always open to interesting conversations.
        </p>

        <div className="space-y-2 text-sm text-slate-300 md:text-base">
          <p>
            Email:{" "}
            <a
              href="mailto:youremail@example.com"
              className="text-sky-400 hover:underline"
            >
              bhuvi85000@gmail.com
            </a>
          </p>
          <p>
            Location: <span className="text-slate-200">Andhra Pradesh,India.</span>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} Bhuvaneswar Reddy</span>
          <span>Built with Next.js</span>
        </div>
      </footer>
    </main>
  );
}
