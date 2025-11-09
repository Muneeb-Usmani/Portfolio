import React from 'react'
import Image from 'next/image'
import { Project } from '../data/projects'

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition">
      {project.image && (
        <div className="aspect-[16/9] bg-gray-100">
          <Image src={project.image} alt={project.title} width={800} height={450} className="object-cover w-full h-full" />
        </div>
      )}
      <div className="p-4">
        <h4 className="font-semibold">{project.title}</h4>
        <p className="mt-2 text-sm text-gray-500">{project.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <div className="text-xs text-gray-400">{project.tech}</div>
          <div className="flex gap-3">
            {project.live && <a href={project.live} className="text-indigo-600 text-sm">Live</a>}
            {project.repo && <a href={project.repo} className="text-gray-600 text-sm">GitHub</a>}
          </div>
        </div>
      </div>
    </article>
  )
}
