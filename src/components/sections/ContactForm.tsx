'use client'
export default function ContactForm() {
  return (
    <form className="flex flex-col gap-7" onSubmit={(e) => e.preventDefault()}>
      {[
        { id: 'name',  label: 'Full Name',     type: 'text',  placeholder: 'Your name'        },
        { id: 'email', label: 'Email Address', type: 'email', placeholder: 'your@email.com'   },
        { id: 'phone', label: 'Phone',         type: 'tel',   placeholder: '+44 000 000 0000' },
      ].map((field) => (
        <div key={field.id} className="flex flex-col gap-2.5">
          <label
            htmlFor={field.id}
            className="font-mono text-[9px] text-titanium/35 uppercase tracking-[0.22em]"
          >
            {field.label}
          </label>
          <input
            id={field.id}
            type={field.type}
            placeholder={field.placeholder}
            className="bg-graphite border border-apex-border text-pearl placeholder-titanium/20 font-sans text-sm px-5 py-4 focus:outline-none focus:border-amber/50 transition-colors duration-200"
          />
        </div>
      ))}

      <div className="flex flex-col gap-2.5">
        <label
          htmlFor="message"
          className="font-mono text-[9px] text-titanium/35 uppercase tracking-[0.22em]"
        >
          Your Enquiry
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Tell us about your vision for the GT-R…"
          className="bg-graphite border border-apex-border text-pearl placeholder-titanium/20 font-sans text-sm px-5 py-4 focus:outline-none focus:border-amber/50 transition-colors duration-200 resize-none"
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-amber text-obsidian font-mono text-label uppercase tracking-[0.14em] transition-all duration-200 hover:bg-champagne hover:gap-4 active:scale-[0.98] mt-2"
      >
        Submit Enquiry
        <span aria-hidden>→</span>
      </button>

      <p className="font-mono text-[9px] text-titanium/25 uppercase tracking-[0.14em] leading-relaxed">
        We respond within 48 hours. All enquiries are handled in strict confidence.
      </p>
    </form>
  )
}
