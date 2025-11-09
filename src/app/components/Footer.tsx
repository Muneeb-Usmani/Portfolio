// components/Footer.tsx
import React from 'react'

export default function Footer(){
  return (
    <footer className="border-t bg-white">
      <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between text-sm text-gray-600">
        <div>© 2025 Muneeb</div>
        <div className="flex gap-4">
          <a href="#" className="hover:underline">GitHub</a>
          <a href="#" className="hover:underline">LinkedIn</a>
        </div>
      </div>
    </footer>
  )
}
