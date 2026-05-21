import { useState } from 'react'
import { MdDiamond, MdArrowForward, MdCheck, MdMarkEmailRead, MdSend } from 'react-icons/md'

const tiers = [
  {
    id: 'voyager',
    name: 'Voyager',
    tagline: 'An introduction to extraordinary',
    price: 'From $12,000 / yr',
    features: [
      'Access to 80+ curated properties',
      'Dedicated journey consultant',
      'Priority booking windows',
      '24/7 concierge support',
      'Annual travel credit of $2,500',
    ],
    accent: 'rgba(194,199,207,0.2)',
    accentText: 'text-primary',
    recommended: false,
  },
  {
    id: 'luminary',
    name: 'Luminary',
    tagline: 'The complete WanderVista experience',
    price: 'From $35,000 / yr',
    features: [
      'Access to our full portfolio of 142+ properties',
      'Senior journey architect (exclusive)',
      'Private aviation booking service',
      'Unlimited itinerary revisions',
      'Annual travel credit of $8,500',
      'Invitation to two private events annually',
    ],
    accent: 'rgba(211,123,32,0.25)',
    accentText: 'text-gradient-amber',
    recommended: true,
  },
  {
    id: 'sovereign',
    name: 'Sovereign',
    tagline: 'For those who accept no limitations',
    price: 'By negotiation only',
    features: [
      'Unrestricted access to all WanderVista assets',
      'Dedicated personal travel director',
      'Full private aviation management',
      'Bespoke property design & booking',
      'Global diplomatic facilitation support',
      'Unlimited complimentary transfers',
    ],
    accent: 'rgba(255,183,122,0.2)',
    accentText: 'text-secondary',
    recommended: false,
  },
]

export default function MembershipCTA() {
  const [selectedTier, setSelectedTier] = useState('luminary')
  const [form, setForm] = useState({ name: '', email: '', country: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.name && form.email) setSubmitted(true)
  }

  return (
    <section id="membership" className="py-section-gap relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(211,123,32,0.07) 0%, transparent 65%)' }}
      />

      <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
        <div className="text-center mb-16">
          <span className="section-label">Membership</span>
          <h2 className="text-headline-lg md:text-display-lg-mobile font-bold leading-tight mb-4">
            <span className="text-gradient-silver">Your Invitation</span><br />
            <span className="text-gradient-amber">Awaits.</span>
          </h2>
          <p className="text-body-lg text-on-surface-variant max-w-lg mx-auto leading-relaxed">
            WanderVista membership is extended by referral or application review. We accept fewer than 200 new members annually.
          </p>
        </div>

        {/* Tier Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {tiers.map((tier) => (
            <div key={tier.id} onClick={() => setSelectedTier(tier.id)}
              className="relative rounded-2xl p-7 cursor-pointer transition-all duration-400"
              style={{
                border: selectedTier === tier.id ? '1px solid rgba(255,183,122,0.4)' : '1px solid rgba(255,255,255,0.07)',
                background: selectedTier === tier.id
                  ? `linear-gradient(135deg, ${tier.accent}, rgba(26,26,34,0.7))`
                  : 'rgba(26,26,34,0.3)',
                boxShadow: selectedTier === tier.id ? '0 0 30px rgba(211,123,32,0.2)' : 'none',
                transform: selectedTier === tier.id ? 'scale(1.02)' : 'scale(1)',
              }}>
              {tier.recommended && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="btn-primary text-[10px] py-1 px-4">Most Popular</span>
                </div>
              )}
              <h3 className={`text-headline-sm font-bold mb-1 ${tier.accentText}`}>{tier.name}</h3>
              <p className="text-label-md text-on-surface-variant italic mb-5">{tier.tagline}</p>
              <p className="text-body-lg font-bold text-on-surface mb-6">{tier.price}</p>
              <ul className="flex flex-col gap-3">
                {tier.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-3">
                    <MdCheck className="text-secondary text-lg mt-0.5 flex-shrink-0" />
                    <span className="text-label-md text-on-surface-variant">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Application Form */}
        <div className="glass-panel rounded-2xl p-8 md:p-12 max-w-2xl mx-auto">
          {submitted ? (
            <div className="text-center py-8 animate-fade-in">
              <MdMarkEmailRead className="text-5xl text-secondary mb-6 mx-auto" />
              <h3 className="text-headline-sm font-bold text-on-surface mb-3">Application Received</h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                Thank you, <span className="text-secondary font-semibold">{form.name}</span>. Our membership committee will review your application and reach out within 72 hours via {form.email}.
              </p>
              <button className="btn-ghost mt-8"
                onClick={() => { setSubmitted(false); setForm({ name: '', email: '', country: '', message: '' }) }}>
                Submit Another Application
              </button>
            </div>
          ) : (
            <>
              <p className="text-label-sm text-secondary tracking-widest uppercase mb-2">
                Applying for:{' '}
                <span className="text-on-surface normal-case tracking-normal ml-1 font-semibold">
                  {tiers.find(t => t.id === selectedTier)?.name} Membership
                </span>
              </p>
              <h3 className="text-headline-sm font-bold text-on-surface mb-8">Request Your Invitation</h3>

              <form onSubmit={handleSubmit} className="flex flex-col gap-7">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                  <div>
                    <label className="text-label-sm text-secondary tracking-widest uppercase block mb-3">Full Name</label>
                    <input name="name" value={form.name} onChange={handleChange}
                      placeholder="Your legal name" required className="input-luxury" />
                  </div>
                  <div>
                    <label className="text-label-sm text-secondary tracking-widest uppercase block mb-3">Email Address</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange}
                      placeholder="your@email.com" required className="input-luxury" />
                  </div>
                </div>

                <div>
                  <label className="text-label-sm text-secondary tracking-widest uppercase block mb-3">Country of Residence</label>
                  <input name="country" value={form.country} onChange={handleChange}
                    placeholder="e.g. United Kingdom" className="input-luxury" />
                </div>

                <div>
                  <label className="text-label-sm text-secondary tracking-widest uppercase block mb-3">Tell Us About Your Ideal Journey</label>
                  <textarea name="message" value={form.message} onChange={handleChange}
                    rows={4} placeholder="Share your vision, preferred destinations, or expectations..."
                    className="input-luxury resize-none" />
                </div>

                <button type="submit" className="btn-primary self-start">
                  <MdSend className="text-base" />
                  Submit Application
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
