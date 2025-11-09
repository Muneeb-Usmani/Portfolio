import React from 'react'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'

export default function ProjectsList() {
  return (
    <section id="projects" className="py-8">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-xl font-semibold">Projects</h3>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
