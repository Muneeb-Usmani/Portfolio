import React from 'react'
import Hero from './components/Hero'
import About from './components/About'
import TechStack from './components/TechStack'
import ProjectsList from './components/ProjectsList'
import Contact from './components/Contact'

export default function Page() {
  return (
    <main className="bg-gradient-to-b from-purple-100 via-indigo-50 to-white">
        <Hero />
        <About />
        <TechStack />
        <ProjectsList />
        <Contact />
    </main>
  )
}
