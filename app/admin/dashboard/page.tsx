'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Plus, Trash2, Edit, LogOut, Menu, X } from 'lucide-react'
import { supabase } from '@/lib/supabase'

interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  featured: boolean
}

export default function AdminDashboard() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    checkAuth()
    fetchProjects()
  }, [])

  const checkAuth = () => {
    const token = localStorage.getItem('adminToken')
    if (!token) {
      router.push('/admin')
    }
  }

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

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    router.push('/admin')
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this project?')) return

    try {
      await supabase.from('projects').delete().eq('id', id)
      setProjects(projects.filter(p => p.id !== id))
    } catch (err) {
      console.error('Error deleting project:', err)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 fixed md:static w-64 h-screen bg-slate-800 border-r border-slate-700 transition-transform duration-300 z-40`}>
        <div className="p-6 border-b border-slate-700 flex justify-between items-center">
          <h2 className="text-xl font-bold gradient-text">Admin Panel</h2>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden text-slate-400">
            <X size={20} />
          </button>
        </div>

        <nav className="p-6 space-y-4">
          <Link href="/admin/dashboard" className="block text-white bg-blue-600 px-4 py-2 rounded-lg font-semibold">
            Dashboard
          </Link>
          <Link href="/admin/projects/new" className="block text-slate-300 hover:text-white px-4 py-2 rounded-lg transition-colors">
            Add Project
          </Link>
          <Link href="/" className="block text-slate-300 hover:text-white px-4 py-2 rounded-lg transition-colors">
            View Portfolio
          </Link>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-slate-700">
          <button
            onClick={handleLogout}
            className="w-full text-red-400 hover:text-red-300 px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Top Bar */}
        <div className="bg-slate-800/50 border-b border-slate-700 px-6 py-4 flex justify-between items-center">
          <button
            onClick={() => setSidebarOpen(true)}
            className="md:hidden text-white"
          >
            <Menu size={24} />
          </button>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <div></div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-white">Projects</h2>
              <p className="text-slate-400">Manage your portfolio projects</p>
            </div>
            <Link
              href="/admin/projects/new"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2"
            >
              <Plus size={20} /> New Project
            </Link>
          </div>

          {loading ? (
            <div className="text-center text-slate-400">Loading...</div>
          ) : projects.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-slate-400 mb-4">No projects yet</p>
              <Link
                href="/admin/projects/new"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg inline-flex items-center gap-2"
              >
                <Plus size={20} /> Create Your First Project
              </Link>
            </div>
          ) : (
            <div className="grid gap-4">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:border-blue-500/50 transition-colors"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-bold text-white">{project.title}</h3>
                        {project.featured && (
                          <span className="bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded text-xs font-semibold">
                            Featured
                          </span>
                        )}
                      </div>
                      <p className="text-slate-400 mb-3">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies?.map((tech) => (
                          <span key={tech} className="bg-blue-500/20 text-blue-300 px-2 py-1 rounded text-xs">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Link
                        href={`/admin/projects/${project.id}`}
                        className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors"
                      >
                        <Edit size={20} />
                      </Link>
                      <button
                        onClick={() => handleDelete(project.id)}
                        className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition-colors"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
