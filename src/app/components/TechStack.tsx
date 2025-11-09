import React from "react";
import {
  SiHtml5,
  SiCss3,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiGit,
  SiFramer,
  SiShadcnui,
  SiVercel,
  SiFigma,
} from "react-icons/si";

const tech = [
  { name: "HTML", icon: <SiHtml5 size={22} /> },
  { name: "CSS", icon: <SiCss3 size={22} /> },
  { name: "TypeScript", icon: <SiTypescript size={22} /> },
  { name: "React", icon: <SiReact size={22} /> },
  { name: "Next.js", icon: <SiNextdotjs size={22} /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss size={22} /> },
];

const tools = [
  { name: "Git", icon: <SiGit size={22} /> },
  { name: "Framer Motion", icon: <SiFramer size={22} /> },
  { name: "ShadCN/UI", icon: <SiShadcnui size={22} /> },
  { name: "Vercel", icon: <SiVercel size={22} /> },
  { name: "Figma", icon: <SiFigma size={22} /> },
];

export default function TechStack() {
  return (
    // <section className="py-16 bg-gradient-to-br from-white via-indigo-50 to-white">
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-10">
        <div>
          <h3 className="text-2xl font-semibold text-center">My Tech Stack</h3>

          <div className="mt-8 flex flex-wrap justify-center gap-6">
            {tech.map((t) => (
              <div
                key={t.name}
                className="flex items-center gap-2 px-5 py-2 rounded-lg border text-sm shadow-md border-indigo-300 hover:border-indigo-400 bg-slate-100 hover:scale-105 hover:shadow-lg  transition-transform"
              >
                {t.icon}
                <span>{t.name}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-2xl font-semibold text-center">Tools I Use</h3>
          <div className="mt-8 flex flex-wrap justify-center gap-6">
            {tools.map((t) => (
              <div
                key={t.name}
                className="flex items-center gap-2 px-5 py-2 rounded-lg border text-sm shadow-md border-indigo-300 hover:border-indigo-400 bg-slate-100 hover:scale-105 hover:shadow-lg transition-transform"
              >
                {t.icon}
                <span>{t.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
