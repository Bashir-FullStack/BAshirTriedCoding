'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Save, Loader } from 'lucide-react'
import { supabase } from '@/lib/supabase'

export default function TestimonialForm() {
  const router = useRouter()
  const params = useParams()
  const testimonialId = params?.id as string
  const isEdit = testimonialId && testimonialId !== 'new'

  const [formData, setFormData] = useState({
    name: '',
    role: '',
    content: '',
    avatar: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isEdit) {
      fetchTestimonial()
    }
  }, [isEdit, testimonialId])

  const fetchTestimonial = async () => {
    try {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .eq('id', testimonialId)
        .single()

      if (!error && data) {
        setFormData({
          name: data.name,
          role: data.role,
          content: data.content,
          avatar: data.avatar || '',
        })
      }
    } catch (err) {
      console.error('Error fetching testimonial:', err)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const testimonialData = {
        name: formData.name,
        role: formData.role,
        content: formData.content,
        avatar: formData.avatar,
      }

      if (isEdit) {
        await supabase.from('testimonials').update(testimonialData).eq('id', testimonialId)
      } else {
        await supabase.from('testimonials').insert([testimonialData])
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
            {isEdit ? 'Edit Testimonial' : 'New Testimonial'}
          </h1>

          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-white font-medium text-sm mb-2">Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-white font-medium text-sm mb-2">Role *</label>
                <input
                  type="text"
                  required
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  placeholder="Full Stack Developer"
                />
              </div>
            </div>

            <div>
              <label className="block text-white font-medium text-sm mb-2">Testimonial *</label>
              <textarea
                required
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="What the student has to say about the course..."
                className="h-24 resize-none"
              />
            </div>

            <div>
              <label className="block text-white font-medium text-sm mb-2">Avatar URL</label>
              <input
                type="url"
                value={formData.avatar}
                onChange={(e) => setFormData({ ...formData, avatar: e.target.value })}
                placeholder="https://example.com/avatar.jpg"
              />
              {formData.avatar && (
                <img
                  src={formData.avatar}
                  alt="Avatar"
                  className="mt-4 w-16 h-16 rounded-full object-cover"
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
                    <Save size={20} /> Save Testimonial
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
