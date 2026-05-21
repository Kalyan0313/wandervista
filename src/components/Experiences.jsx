import { useState } from 'react'
import {
  MdFlight, MdRestaurant, MdSpa, MdSailing,
  MdCheckCircle, MdPublic, MdStar, MdSchedule,
  MdLock, MdArrowForward,
} from 'react-icons/md'

const services = [
  {
    id: 1,
    Icon: MdFlight,
    title: 'Private Aviation',
    description: "Seamless door-to-runway transfers aboard ultra-long-range jets, configured to your precise preferences. Our aviation partners operate the world's newest fleet.",
    details: [
      'Heavy jet to VVIP configuration',
      'Global positioning with 4-hour notice',
      'Catering by 3-star Michelin kitchens',
      'On-demand medevac capability',
    ],
  },
  {
    id: 2,
    Icon: MdRestaurant,
    title: 'Culinary Odysseys',
    description: "Exclusive private dinners with the world's most celebrated chefs — in locations of extraordinary natural beauty, accessible only to WanderVista members.",
    details: [
      'Access to 46 Michelin-starred partners',
      'Private market tours with executive chefs',
      'Underground supper clubs on every continent',
      'Custom beverage pairings with master sommeliers',
    ],
  },
  {
    id: 3,
    Icon: MdSpa,
    title: 'Wellness Sanctuaries',
    description: "Holistic immersion programmes designed by the world's leading practitioners of longevity, movement, and integrative medicine.",
    details: [
      'DNA-based nutrition planning',
      'Masters in ancient healing traditions',
      'Biometric performance tracking',
      'Private thermal mineral retreats',
    ],
  },
  {
    id: 4,
    Icon: MdSailing,
    title: 'Superyacht Charters',
    description: "Navigate the planet's most secluded coastlines aboard a curated fleet of expedition and motor yachts crewed by world-class mariners.",
    details: [
      'Fleet from 32m to 90m',
      'Scientific research vessels with marine biologists',
      'Remote archipelago permits',
      'Integrated drone & submarine exploration',
    ],
  },
]

const stats = [
  { Icon: MdPublic,   value: '68',   label: 'Countries' },
  { Icon: MdStar,     value: '312',  label: 'Curated Partners' },
  { Icon: MdSchedule, value: '4h',   label: 'Avg. Response Time' },
  { Icon: MdLock,     value: '100%', label: 'Member Privacy' },
]

export default function Experiences() {
  const [active, setActive] = useState(0)
  const service = services[active]
  const ActiveIcon = service.Icon

  return (
    <section id="experiences" className="py-section-gap"
      style={{ background: 'linear-gradient(to bottom, #13131a 0%, #0d0e15 50%, #13131a 100%)' }}>
      <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop">

        <div className="text-center mb-16">
          <span className="section-label">Bespoke Curation</span>
          <h2 className="text-headline-lg md:text-display-lg-mobile font-bold leading-tight">
            <span className="text-gradient-silver">Experiences Crafted</span><br />
            <span className="text-gradient-amber">Beyond Convention.</span>
          </h2>
        </div>

        {/* Tab selector */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {services.map((s, i) => {
            const TabIcon = s.Icon
            return (
              <button key={s.id} onClick={() => setActive(i)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-label-md font-semibold transition-all duration-300 ${active === i ? 'btn-primary' : 'btn-ghost'}`}>
                <TabIcon className="text-base" />
                {s.title}
              </button>
            )
          })}
        </div>

        {/* Active Panel */}
        <div key={active} className="glass-panel rounded-2xl p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center animate-fade-in">
          <div>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
              style={{ background: 'linear-gradient(135deg, rgba(211,123,32,0.25), rgba(255,183,122,0.1))' }}>
              <ActiveIcon className="text-3xl text-secondary" />
            </div>
            <h3 className="text-headline-lg font-bold text-on-surface mb-4">{service.title}</h3>
            <p className="text-body-lg text-on-surface-variant leading-relaxed mb-8">{service.description}</p>
            <button className="btn-primary">
              <MdArrowForward className="text-base" />
              Enquire Now
            </button>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-label-sm text-secondary tracking-widest uppercase mb-2">Includes</p>
            {service.details.map((detail, i) => (
              <div key={i} className="flex items-start gap-4 p-4 rounded-xl transition-all duration-300"
                style={{ border: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.02)' }}>
                <MdCheckCircle className="text-secondary text-lg mt-0.5 flex-shrink-0" />
                <span className="text-body-md text-on-surface-variant">{detail}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stat strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
          {stats.map(({ Icon: StatIcon, value, label }) => (
            <div key={label} className="stat-card text-center items-center amber-glow-hover">
              <StatIcon className="text-2xl text-secondary mb-2" />
              <span className="text-headline-sm font-bold text-gradient-amber">{value}</span>
              <span className="text-label-sm text-on-surface-variant mt-1">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
