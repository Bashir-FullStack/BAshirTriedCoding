'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Save, Loader } from 'lucide-react'
import { supabase } from '@/lib/supabase'

export default function FAQForm() {
  const router = useRouter()
  const params = useParams()
  const faqId = params?.id as string
  const isEdit = faqId && faqId !== 'new'

  const [formData, setFormData] = useState({
    question: '',
    answer: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isEdit) {
      fetchFAQ()
    }
  }, [isEdit, faqId])

  const fetchFAQ = async () => {
    try {
      const { data, error } = await supabase
        .from('faqs')
        .select('*')
        .eq('id', faqId)
        .single()

      if (!error && data) {
        setFormData({
          question: data.question,
          answer: data.answer,
        })
      }
    } catch (err) {
      console.error('Error fetching FAQ:', err)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const faqData = {
        question: formData.question,
        answer: formData.answer,
      }

      if (isEdit) {
        await supabase.from('faqs').update(faqData).eq('id', faqId)
      } else {
        await supabase.from('faqs').insert([faqData])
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
            {isEdit ? 'Edit FAQ' : 'New FAQ'}
          </h1>

          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-white font-medium text-sm mb-2">Question *</label>
              <input
                type="text"
                required
                value={formData.question}
                onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                placeholder="What is your most common question?"
              />
            </div>

            <div>
              <label className="block text-white font-medium text-sm mb-2">Answer *</label>
              <textarea
                required
                value={formData.answer}
                onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
                placeholder="Provide a detailed answer..."
                className="h-32 resize-none"
              />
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
                    <Save size={20} /> Save FAQ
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
