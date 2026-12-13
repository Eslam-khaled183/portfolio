import { portfolioData } from "../data/portfolioData";

export default function Skills() {
  return (
    <section id="skills" className="border-b border-slate-800/70 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-white">
            Technical Skills
          </h2>
          <p className="mt-2 text-slate-400">
            Technologies and tools I use to build scalable web applications.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {portfolioData.skills.map((category) => (
            <div
              key={category.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-slate-700"
            >
              <h3 className="mb-4 text-lg font-semibold text-emerald-400">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-slate-700/80 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}