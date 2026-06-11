'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Save, Loader } from 'lucide-react'
import { supabase } from '@/lib/supabase'

export default function CourseForm() {
  const router = useRouter()
  const params = useParams()
  const courseId = params?.id as string
  const isEdit = courseId && courseId !== 'new'

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: '',
    price: 0,
    level: 'beginner',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isEdit) {
      fetchCourse()
    }
  }, [isEdit, courseId])

  const fetchCourse = async () => {
    try {
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .eq('id', courseId)
        .single()

      if (!error && data) {
        setFormData({
          title: data.title,
          description: data.description,
          image: data.image || '',
          price: data.price,
          level: data.level || 'beginner',
        })
      }
    } catch (err) {
      console.error('Error fetching course:', err)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const courseData = {
        title: formData.title,
        description: formData.description,
        image: formData.image,
        price: parseFloat(formData.price.toString()),
        level: formData.level,
      }

      if (isEdit) {
        await supabase.from('courses').update(courseData).eq('id', courseId)
      } else {
        await supabase.from('courses').insert([courseData])
      }

      router.push('/admin/dashboard')
    } catch (err: any) {
      setError(err.message || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 p-6">
      <div className="container-narrow">
        <Link
          href="/admin/dashboard"
          className="flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft size={20} /> Back to Dashboard
        </Link>

        <div className="card space-y-6">
          <h1 className="text-3xl font-bold text-white">
            {isEdit ? 'Edit Course' : 'New Course'}
          </h1>

          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-white font-medium text-sm mb-2">Course Title *</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Next.js Mastery Course"
              />
            </div>

            <div>
              <label className="block text-white font-medium text-sm mb-2">Description *</label>
              <textarea
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Course description..."
                className="h-24 resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-white font-medium text-sm mb-2">Price ($) *</label>
                <input
                  type="number"
                  required
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                  placeholder="99.99"
                />
              </div>

              <div>
                <label className="block text-white font-medium text-sm mb-2">Level *</label>
                <select
                  value={formData.level}
                  onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-white font-medium text-sm mb-2">Image URL</label>
              <input
                type="url"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                placeholder="https://example.com/image.jpg"
              />
              {formData.image && (
                <img
                  src={formData.image}
                  alt="Preview"
                  className="mt-4 max-w-xs rounded-lg max-h-48 object-cover"
                />
              )}
            </div>

            <div className="flex gap-4 pt-4 border-t border-slate-700">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-50 py-2.5"
              >
                {loading ? (
                  <>
                    <Loader size={20} className="animate-spin" /> Saving...
                  </>
                ) : (
                  <>
                    <Save size={20} /> Save Course
                  </>
                )}
              </button>
              <Link href="/admin/dashboard" className="btn-secondary flex-1 flex items-center justify-center py-2.5">
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </main>
  )
}
