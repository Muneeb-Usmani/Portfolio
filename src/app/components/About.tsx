import React from "react";

export default function About() {
  return (
    // <section
    //   id="about"
    //   className="relative py-28 bg-gradient-to-br from-indigo-50 via-purple-50 to-violet-100 overflow-hidden"
    // >
    <section
      id="about"
      className="relative py-28 overflow-hidden"
    >
      <div className="max-w-3xl mx-auto px-6 sm:px-10">
        <div className="relative">
          <div className="absolute -top-16 left-26 w-32 h-32 bg-gradient-to-br from-indigo-300 via-indigo-400 to-indigo-600 rounded-full shadow-2xl opacity-90" />
          <div className="absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br from-purple-300 via-purple-400 to-purple-600 rounded-full shadow-xl opacity-90" />
          <div className="absolute -bottom-12 -left-10 w-24 h-24 bg-gradient-to-br from-cyan-300 via-cyan-400 to-cyan-600 rounded-full shadow-2xl opacity-90" />
          <div className="absolute -bottom-2 -right-10 z-10 w-18 h-18 bg-gradient-to-br from-blue-300 via-blue-400 to-blue-600 rounded-full shadow-2xl " />
          <div className="absolute top-1/2 -left-8 w-16 h-16 bg-gradient-to-br from-fuchsia-300 via-fuchsia-400 to-fuchsia-600 rounded-full shadow-xl opacity-90" />
          <div className="absolute top-1/3 -right-24 w-36 h-36 bg-gradient-to-br from-teal-300 via-teal-400 to-teal-600 rounded-full shadow-xl opacity-90" />

          <div className="relative p-8 sm:p-12 text-center bg-white/40 backdrop-blur-xl border border-white/60 shadow-2xl rounded-3xl">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              About Me
            </h2>
            <p className="text-base sm:text-lg text-gray-800 leading-relaxed">
              I'm a frontend developer building production-ready web applications
              using Next.js, TypeScript and Tailwind CSS. I enjoy turning designs
              into accessible, fast experiences.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}