import { useState } from 'react'
import { useInView } from '../hooks/useInView'

const SOCIALS = [
  {
    label: 'Email',
    value: 'jay1004.patel@gmail.com',
    href: 'mailto:jay1004.patel@gmail.com',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    color: 'group-hover:border-emerald-500/50 group-hover:shadow-emerald-500/10',
    iconBg: 'bg-emerald-500/12 text-emerald-400 group-hover:bg-emerald-500/20',
  },
  {
    label: 'Phone',
    value: '+91 7229056491',
    href: 'tel:+917229056491',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    color: 'group-hover:border-cyan-500/50 group-hover:shadow-cyan-500/10',
    iconBg: 'bg-cyan-500/12 text-cyan-400 group-hover:bg-cyan-500/20',
  },
  {
    label: 'Location',
    value: 'Vadodara, Gujarat, India',
    href: null,
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    color: 'group-hover:border-teal-500/50 group-hover:shadow-teal-500/10',
    iconBg: 'bg-teal-500/12 text-teal-400 group-hover:bg-teal-500/20',
  },
]

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* clipboard not available */ }
  }

  return (
    <button
      onClick={copy}
      className="ml-auto p-1.5 rounded-md text-slate-600 hover:text-emerald-400 hover:bg-emerald-500/10 transition-all duration-200"
      title="Copy to clipboard"
      aria-label={copied ? 'Copied!' : 'Copy to clipboard'}
    >
      {copied ? (
        <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
        </svg>
      ) : (
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      )}
    </button>
  )
}

export default function Contact() {
  const [ref, inView] = useInView(0.15)

  return (
    <section id="contact" className="py-28 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_80%,rgba(16,185,129,0.06),transparent)] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-600/4 rounded-full blur-[150px] pointer-events-none animate-glow" />

      <div className="max-w-3xl mx-auto text-center" ref={ref}>

        {/* Header */}
        <div className={`mb-12 reveal ${inView ? 'in' : ''}`}>
          <p className="text-emerald-400 text-xs font-bold uppercase tracking-[0.25em] mb-4 font-mono">&gt;_ get_in_touch</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-5">
            Let's Build{' '}
            <span className="text-gradient">Together</span>
          </h2>
          <p className="text-slate-400 leading-relaxed max-w-xl mx-auto">
            I'm open to full-time roles, freelance projects, and interesting collaborations.
            Whether it's a quick question or a major project — my inbox is always open.
          </p>
        </div>

        {/* Contact cards */}
        <div className={`grid sm:grid-cols-3 gap-4 mb-10 reveal delay-200 ${inView ? 'in' : ''}`}>
          {SOCIALS.map((s) => {
            const card = (
              <div className={`group glass shimmer-card border border-emerald-500/8 ${s.color} hover:shadow-xl rounded-2xl p-5 text-center transition-all duration-300 hover:-translate-y-0.5 cursor-${s.href ? 'pointer' : 'default'}`}>
                <div className={`w-11 h-11 rounded-xl ${s.iconBg} flex items-center justify-center mx-auto mb-3 transition-all duration-200`}>
                  {s.icon}
                </div>
                <p className="text-xs text-slate-500 font-mono mb-1">{s.label}</p>
                <div className="flex items-center justify-center gap-1">
                  <p className="text-sm text-slate-200 font-medium truncate">{s.value}</p>
                  {s.label === 'Email' && <CopyButton text={s.value} />}
                </div>
              </div>
            )
            return s.href
              ? <a key={s.label} href={s.href}>{card}</a>
              : <div key={s.label}>{card}</div>
          })}
        </div>

        {/* Primary CTA */}
        <div className={`reveal delay-300 ${inView ? 'in' : ''}`}>
          <a
            href="mailto:jay1004.patel@gmail.com"
            className="btn-glow inline-flex items-center gap-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-10 py-4 rounded-2xl text-lg transition-all duration-200 hover:shadow-2xl hover:shadow-emerald-500/30 hover:-translate-y-1"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Send Me an Email
          </a>
          <p className="text-slate-600 text-sm mt-5 font-mono">
            avg response: <span className="text-emerald-700">within 24h</span>
          </p>
        </div>

        {/* Social links */}
        <div className={`mt-12 pt-8 border-t border-emerald-500/8 flex items-center justify-center gap-5 reveal delay-400 ${inView ? 'in' : ''}`}>
          {[
            { label: 'GitHub',   href: 'https://github.com/Jayp1004' },
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jay-patel-75a2a3269/' },
            { label: 'Email',    href: 'mailto:jay1004.patel@gmail.com' },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="text-sm text-slate-500 hover:text-emerald-400 font-medium transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
