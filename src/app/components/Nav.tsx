'use client'
import React, { useState } from 'react'
import Link from 'next/link'

export default function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-60">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-2xl  font-bold">MuneebDev</Link>
          <nav className="hidden md:flex gap-8 text-base font-medium">
            <a href="#about" className="hover:text-indigo-600 transition-colors duration-200 hover:shadow-sm">About</a>
            <a href="#projects" className="hover:text-indigo-600 transition-colors duration-200 hover:shadow-sm">Projects</a>
            <a href="#contact" className="hover:text-indigo-600 transition-colors duration-200 hover:shadow-sm">Contact Me</a>
          </nav>

          <div className="md:hidden">
            <button onClick={() => setOpen(!open)} aria-label="menu" className="p-2">
              <span className="sr-only">Open menu</span>
              ☰
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="md:hidden shadow-sm ">
          <div className="px-6 py-4 space-y-2 flex flex-col text-base font-medium justify-center items-center">
            <a href="#about" className=" hover:text-indigo-600 hover:shadow-sm">About</a>
            <a href="#projects" className=" hover:text-indigo-600 hover:shadow-sm">Projects</a>
            <a href="#contact" className=" hover:text-indigo-600 hover:shadow-sm">Contact</a>
          </div>
        </div>
      )}
    </header>
  )
}
