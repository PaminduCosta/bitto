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
    <div className="flex items-center justify-center md:py-8 sm:py-8 md:px-4 sm:px-3 ">
      <div className="relative w-full max-w-4xl">
        <div className="rounded-lg shadow-lg lg:px-8 md:py-6 flex  flex-row lg:gap-6 items-center bg-slate-200" id='news-container'>
          <div className="w-1/3 relative lg:-my-12 md:pl-5">
            <img
              src="/newsLetterImg.jpg"
              alt="Newsletter subscription banner"
              className="w-full rounded-xl object-cover shadow-lg "
              id='news-img'
            />
          </div>
          <div className="w-2/3 md:pl-10 sm:pl-6 sm:py-4">
            <h2 className="lg:text-3xl md:text-2xl sm:text-lg font-bold mb-4 text-gray-900 " id='news-topic'>
              {t('newsletter.title')}
            </h2>
            <p className="text-gray-700 md:mb-6 sm:mb-3 sm:text-sm md:text-base leading-relaxed" id='news-para'>
              {t('newsletter.subtitle')}
            </p>

            <form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-3 w-ful">
              <label htmlFor="email" className="sr-only md:text-sm">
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
                className="flex-1 rounded-full w-fit border border-gray-300 bg-white px-4 py-2 text-sm
                          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="shrink-0 rounded-full w-fit bg-cyan-400 md:px-6 lg:py-3 md:py-2 sm:px-1 text-xs font-semibold text-blue-700
                          hover:bg-cyan-300 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2
                          disabled:opacity-60 disabled:cursor-not-allowed"
                id='news-btn'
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



