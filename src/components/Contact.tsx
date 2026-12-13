import { GraduationCap, Mail, Phone, Copy } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function Contact() {
  const { education } = portfolioData;

  return (
    <>
      {/* Education Section */}
      <section id="education" className="border-b border-slate-800/70 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mb-10 text-3xl font-bold tracking-tight text-white">
            Education
          </h2>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h3 className="flex items-center gap-2 text-xl font-bold text-white">
                  <GraduationCap className="h-6 w-6 text-emerald-400" />
                  {education.degree}
                </h3>
                <p className="mt-1 text-slate-300">
                  {education.institution} • Grade:{" "}
                  <span className="font-semibold text-emerald-400">
                    {education.grade}
                  </span>
                </p>
              </div>
              <span className="w-fit rounded-full border border-slate-700 bg-slate-950 px-3.5 py-1 text-xs font-medium text-slate-300">
                {education.period}
              </span>
            </div>

            <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950/70 p-4">
              <p className="text-sm font-semibold text-white">
                Graduation Project: {education.graduationProject.title}{" "}
                <span className="text-emerald-400">
                  ({education.graduationProject.grade})
                </span>
              </p>
              <ul className="mt-2 space-y-1 text-sm text-slate-400">
                {education.graduationProject.details.map((d, idx) => (
                  <li key={idx}>• {d}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <footer id="contact" className="py-20">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-white">
            Let&apos;s Work Together
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-400">
            Looking for a Full-Stack or Frontend Developer? Feel free to reach
            out directly via email, phone, or GitHub.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${portfolioData.email}`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-emerald-500/50 hover:text-emerald-400"
            >
              <Mail className="h-4 w-4 text-emerald-400" />
              {portfolioData.email}
            </a>

            <a
              href={`tel:${portfolioData.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-emerald-500/50 hover:text-emerald-400"
            >
              <Phone className="h-4 w-4 text-emerald-400" />
              {portfolioData.phone}
            </a>

            <a
              href={portfolioData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-emerald-500/50 hover:text-emerald-400"
            >
              {/* <Github className="h-4 w-4 text-emerald-400" /> */}
              GitHub
            </a>
          </div>

          <p className="mt-12 text-xs text-slate-500">
            © {new Date().getFullYear()} {portfolioData.name}. Built with Next.js,
            TypeScript & Tailwind CSS.
          </p>
        </div>
      </footer>
    </>
  );
}