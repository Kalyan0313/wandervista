import { useState } from 'react'
import { MdSearch } from 'react-icons/md'
import heroBg from '../assets/hero-bg.jpg'

const destinations = [
  'Iceland Obsidian Resort',
  'Swiss Alpenglow Pavilions',
  'Kyoto Bamboo Zenith',
  'Maldives Submersible Suite',
]

const experienceTypes = [
  'Wilderness Expedition',
  'Culinary Odyssey',
  'Aerial Charter',
  'Wellness Sanctuary',
]

export default function Hero() {
  const [destination, setDestination] = useState('')
  const [dates, setDates] = useState('')
  const [experience, setExperience] = useState('')

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-end overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="WanderVista – Iceland Luxury Resort at night"
          className="w-full h-full object-cover object-center scale-105"
          style={{ filter: 'brightness(0.75)' }}
        />
        <div className="hero-overlay absolute inset-0" />
        <div
          className="absolute bottom-1/4 left-1/3 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(211,123,32,0.12) 0%, transparent 70%)' }}
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop w-full pb-16 md:pb-24">
        <div className="flex items-center gap-2 mb-6 animate-fade-in">
          <div className="w-8 h-px bg-secondary" />
          <span className="section-label mb-0">By Invitation Only</span>
        </div>

        <h1 className="text-display-lg-mobile md:text-display-lg font-bold leading-[1.05] tracking-tight mb-6 max-w-3xl animate-fade-up">
          <span className="text-gradient-silver">Travel Elevated</span>
          <br />
          <span className="text-on-surface">to </span>
          <span className="text-gradient-amber">Artistry.</span>
        </h1>

        <p className="text-body-lg text-on-surface-variant max-w-xl mb-12 leading-relaxed animate-fade-up"
          style={{ animationDelay: '0.15s', opacity: 0, animationFillMode: 'forwards' }}>
          We do not sell trips. We architect transformative journeys — meticulously tailored to a select few who seek the world's most extraordinary places.
        </p>

        {/* Booking Bar */}
        <div className="glass-panel rounded-2xl p-1 max-w-4xl amber-glow animate-fade-up"
          style={{ animationDelay: '0.3s', opacity: 0, animationFillMode: 'forwards' }}>
          <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="flex flex-col px-5 py-4">
              <label className="text-label-sm text-secondary mb-1 tracking-widest uppercase">Destination</label>
              <select value={destination} onChange={(e) => setDestination(e.target.value)}
                className="bg-transparent text-on-surface text-body-md outline-none cursor-pointer appearance-none">
                <option value="" className="bg-surface">Explore all</option>
                {destinations.map((d) => <option key={d} value={d} className="bg-surface">{d}</option>)}
              </select>
            </div>

            <div className="flex flex-col px-5 py-4">
              <label className="text-label-sm text-secondary mb-1 tracking-widest uppercase">Travel Dates</label>
              <input type="text" placeholder="Select arrival" value={dates}
                onFocus={(e) => { e.target.type = 'date' }}
                onBlur={(e) => { if (!e.target.value) e.target.type = 'text' }}
                onChange={(e) => setDates(e.target.value)}
                className="bg-transparent text-on-surface text-body-md outline-none placeholder-on-surface-variant/40"
                style={{ colorScheme: 'dark' }} />
            </div>

            <div className="flex flex-col px-5 py-4">
              <label className="text-label-sm text-secondary mb-1 tracking-widest uppercase">Experience</label>
              <select value={experience} onChange={(e) => setExperience(e.target.value)}
                className="bg-transparent text-on-surface text-body-md outline-none cursor-pointer appearance-none">
                <option value="" className="bg-surface">Any curation</option>
                {experienceTypes.map((e) => <option key={e} value={e} className="bg-surface">{e}</option>)}
              </select>
            </div>

            <div className="flex items-center justify-center px-4 py-3">
              <button className="btn-primary w-full justify-center text-xs">
                <MdSearch className="text-lg" />
                Discover
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-8 mt-10 animate-fade-up"
          style={{ animationDelay: '0.45s', opacity: 0, animationFillMode: 'forwards' }}>
          {[
            { value: '142', label: 'Curated Destinations' },
            { value: '98%', label: 'Member Satisfaction' },
            { value: '24/7', label: 'Dedicated Concierge' },
          ].map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-2">
              <span className="text-headline-lg font-bold text-gradient-amber">{stat.value}</span>
              <span className="text-label-md text-on-surface-variant">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 right-margin-desktop hidden md:flex flex-col items-center gap-2 z-10">
        <span className="text-label-sm text-on-surface-variant tracking-widest" style={{ writingMode: 'vertical-rl' }}>Scroll to explore</span>
        <div className="w-px h-16 bg-gradient-to-b from-on-surface-variant/40 to-transparent" />
      </div>
    </section>
  )
}
