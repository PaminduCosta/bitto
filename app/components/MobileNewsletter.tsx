import { useState } from 'react'
import { useTranslation } from 'react-i18next'


export default function NewsLetter() {
  const { t } = useTranslation()
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const email = new FormData(form).get('email')

    setStatus('loading')
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        body: JSON.stringify({ email }),
        headers: { 'Content-Type': 'application/json' },
      })
      if (!res.ok) throw new Error('Failed')
      setStatus('success')
      setMessage('Thanks! Check your inbox to confirm.')
      form.reset()
      setTimeout(() => {
        setStatus('idle')
        setMessage('')
      }, 5000)
    } catch {
      setStatus('error')
      setMessage('Something went wrong. Please try again.')
    }
  }

  return (
    <div className="flex items-center justify-center py-8 px-3 ">
      <div className="relative w-full max-w-4xl">
        <div className="rounded-lg shadow-lg   flex-col  items-center justify-center bg-slate-200 px-4 py-4" >
          <div className='flex justify-center text-center pb-2'>
            <h2 className="text-lg font-bold text-gray-900">
              {t('newsletter.title')}
            </h2>
          </div>
          <div className=" relative flex justify-center">
            <img
              src="/mobileNewsletterImg-croped.png"
              alt="Newsletter subscription banner"
              className="w-full  object-cover  pb-2 "
              id='mobileNewsImg'
            />
          </div>
          <div className='flex justify-center pb-2'>
            <p className="text-gray-700 mb-3 text-sm text-center leading-relaxed">
              {t('newsletter.subtitle')}
            </p>
          </div>
          <div className="items-center">
            <form onSubmit={onSubmit} className="flex flex-row gap-3 w-full">
              <label htmlFor="email" className="sr-only text-xs">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                inputMode="email"
                placeholder={t('newsletter.emailPlaceholder')}
                className="flex-1 rounded-md w-fit border border-gray-300 bg-white px-4 py-2 text-xs
                          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent items-center"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="shrink-0 rounded-md w-fit bg-cyan-400 px-2 text-xs font-semibold text-blue-700
                          hover:bg-cyan-300 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2
                          disabled:opacity-60 disabled:cursor-not-allowed"

              >
                {status === 'loading' ? 'Submitting…' : t('newsletter.subscribe')}
              </button>
            </form>

            {message && (
              <p
                className={`mt-4 text-sm font-medium ${status === 'success' ? 'text-green-600' : 'text-red-600'
                  }`}
                aria-live="polite"
                role="status"
              >
                {message}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}



