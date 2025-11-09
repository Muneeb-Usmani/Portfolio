export type Project = {
  id: string
  title: string
  description: string
  tech: string
  live?: string
  repo?: string
  image?: string
}

export const projects: Project[] = [
  {
    id: 'ecom',
    title: 'E-Commerce Frontend',
    description: 'Responsive product grid, dynamic product pages and filters.',
    tech: 'Next.js • TypeScript • Tailwind',
    live: '#',
    repo: '#',
    image: '/images/ecom.png'
  },
  {
    id: 'notes',
    title: 'Notes App',
    description: 'CRUD UI with localStorage and form validation.',
    tech: 'React • TypeScript • Tailwind',
    live: '#',
    repo: '#',
    image: '/images/notes.png'
  },
  {
    id: 'github',
    title: 'Github Profile Finder',
    description: 'Search GitHub profiles using API with loading/error states.',
    tech: 'Next.js • Fetch API • Tailwind',
    live: '#',
    repo: '#',
    image: '/images/github.png'
  }
]
