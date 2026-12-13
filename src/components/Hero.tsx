import {  Mail, MapPin, ArrowDownRight } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-800/70 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Available for Full-Stack & Frontend Opportunities
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              {portfolioData.name}
            </span>
          </h1>

          <h2 className="mt-3 text-xl font-semibold text-slate-300 sm:text-2xl">
            {portfolioData.title}
          </h2>

          <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">
            {portfolioData.summary}
          </p>

          <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
            <MapPin className="h-4 w-4 text-emerald-400" />
            <span>{portfolioData.location}</span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              View Projects
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={portfolioData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
            >
              {/* <Github className="h-4 w-4" /> */}
              GitHub Profile
            </a>

            <a
              href={`mailto:${portfolioData.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 px-5 py-3 text-sm font-medium text-slate-300 transition hover:border-emerald-500/50 hover:text-emerald-400"
            >
              <Mail className="h-4 w-4" />
              Email Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}