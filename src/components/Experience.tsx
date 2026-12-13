import { Briefcase, CheckCircle2 } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="border-b border-slate-800/70 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-white">
            Professional Experience
          </h2>
          <p className="mt-2 text-slate-400">
            Software engineering impact and technical leadership.
          </p>
        </div>

        <div className="space-y-8">
          {portfolioData.experience.map((exp) => (
            <div
              key={exp.organization}
              className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <h3 className="flex items-center gap-2 text-xl font-bold text-white">
                    <Briefcase className="h-5 w-5 text-emerald-400" />
                    {exp.role}
                  </h3>
                  <p className="mt-1 font-medium text-emerald-400">
                    {exp.organization}
                  </p>
                </div>
                <span className="w-fit rounded-full border border-slate-700 bg-slate-950 px-3.5 py-1 text-xs font-medium text-slate-300">
                  {exp.period}
                </span>
              </div>

              <ul className="mt-6 space-y-3">
                {exp.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-300 sm:text-base"
                  >
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}