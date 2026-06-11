'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Github, Linkedin, Mail, ExternalLink } from 'lucide-react'
import { supabase } from '@/lib/supabase'

interface Project {
  id: string
  title: string
  description: string
  image: string
  technologies: string[]
  link: string
  featured: boolean
}

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .order('created_at', { ascending: false })

        if (!error && data) {
          setProjects(data)
        }
      } catch (err) {
        console.error('Error fetching projects:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md border-b border-slate-700/50 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold gradient-text">Portfolio</h1>
          <div className="flex gap-4">
            <Link href="#projects" className="text-slate-300 hover:text-white">Projects</Link>
            <Link href="#contact" className="text-slate-300 hover:text-white">Contact</Link>
            <Link href="/admin" className="text-slate-300 hover:text-white text-sm bg-blue-600 px-3 py-1 rounded">Admin</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-20"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-20"></div>
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center space-y-6">
            <h2 className="text-5xl sm:text-7xl font-bold text-white leading-tight">
              Hi, I'm a<br />
              <span className="gradient-text">Full Stack Developer</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Building beautiful, functional web applications with modern technologies. Specializing in Next.js, React, and full-stack development.
            </p>
            <div className="flex gap-4 justify-center pt-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold flex items-center gap-2 glow">
                View My Work <ArrowRight size={20} />
              </button>
              <button className="border border-blue-500 text-blue-400 hover:bg-blue-500/10 px-8 py-3 rounded-lg font-semibold">
                Get In Touch
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold text-white mb-12">Featured Projects</h3>

          {loading ? (
            <div className="text-center text-slate-400">Loading projects...</div>
          ) : projects.length === 0 ? (
            <div className="text-center text-slate-400">
              <p>No projects yet. <Link href="/admin" className="text-blue-400 hover:text-blue-300">Add one in admin panel</Link></p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="group bg-slate-800/50 border border-slate-700 rounded-lg overflow-hidden hover:border-blue-500/50 transition-all duration-300 hover:glow"
                >
                  <div className="relative h-48 bg-slate-700 overflow-hidden">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                        <span className="text-slate-400">No image</span>
                      </div>
                    )}
                  </div>
                  <div className="p-6 space-y-4">
                    <h4 className="text-xl font-bold text-white">{project.title}</h4>
                    <p className="text-slate-300">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies?.map((tech) => (
                        <span key={tech} className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm">
                          {tech}
                        </span>
                      ))}
                    </div>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-semibold"
                      >
                        View Project <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-slate-800/50">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h3 className="text-4xl font-bold text-white">Let's Work Together</h3>
          <p className="text-xl text-slate-300">Have a project in mind? Let's create something amazing together.</p>
          <div className="flex justify-center gap-6">
            <a href="#" className="text-slate-300 hover:text-white transition-colors">
              <Github size={32} />
            </a>
            <a href="#" className="text-slate-300 hover:text-white transition-colors">
              <Linkedin size={32} />
            </a>
            <a href="mailto:contact@example.com" className="text-slate-300 hover:text-white transition-colors">
              <Mail size={32} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-700 py-8 px-4">
        <div className="max-w-6xl mx-auto text-center text-slate-400">
          <p>&copy; 2024 Your Portfolio. Built with Next.js & Tailwind CSS.</p>
        </div>
      </footer>
    </main>
  )
}
