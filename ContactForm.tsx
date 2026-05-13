// src/components/ContactForm.tsx

'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Send, Loader } from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'

interface FormData {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

export default function ContactForm() {
  const { t } = useLanguage()
  const { register, handleSubmit, reset, formState: { isSubmitting }, } = useForm<FormData>()
  const [message, setMessage] = useState('')

  const onSubmit = async (data: FormData) => {
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setMessage(t('contact.success'))
        reset()
        setTimeout(() => setMessage(''), 5000)
      } else {
        setMessage(t('contact.error'))
      }
    } catch (error) {
      setMessage(t('contact.error'))
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {t('contact.name')}
        </label>
        <input
          type="text"
          {...register('name', { required: true })}
          placeholder="John Doe"
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent-gold focus:border-transparent transition-all"
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {t('contact.email')}
        </label>
        <input
          type="email"
          {...register('email', { required: true })}
          placeholder="john@example.com"
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent-gold focus:border-transparent transition-all"
        />
      </div>

      {/* Phone */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {t('contact.phone')}
        </label>
        <input
          type="tel"
          {...register('phone', { required: true })}
          placeholder="+1 (555) 000-0000"
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent-gold focus:border-transparent transition-all"
        />
      </div>

      {/* Subject */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {t('contact.subject')}
        </label>
        <input
          type="text"
          {...register('subject', { required: true })}
          placeholder="How can we help?"
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent-gold focus:border-transparent transition-all"
        />
      </div>

      {/* Message */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {t('contact.message')}
        </label>
        <textarea
          {...register('message', { required: true })}
          placeholder="Your message..."
          rows={5}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent-gold focus:border-transparent transition-all resize-none"
        />
      </div>

      {/* Status Message */}
      {message && (
        <div
          className={`p-4 rounded-lg text-sm font-medium ${
            message.includes('successfully')
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}
        >
          {message}
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full btn btn-secondary flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <Loader size={20} className="animate-spin" />
            {t('contact.sending')}
          </>
        ) : (
          <>
            <Send size={20} />
            {t('contact.send')}
          </>
        )}
      </button>
    </form>
  )
}
