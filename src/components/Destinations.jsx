import { useState } from 'react'
import {
  MdAcUnit, MdLandscape, MdPark, MdWater,
  MdFilterDrama, MdWaves, MdArrowForward, MdExplore,
} from 'react-icons/md'

import imgIceland  from '../assets/dest_iceland.jpg'
import imgSwiss    from '../assets/dest_swiss.jpg'
import imgKyoto    from '../assets/dest_kyoto.jpg'
import imgMaldives from '../assets/dest_maldives.jpg'
import imgWadiRum  from '../assets/dest_wadi_rum.jpg'
import imgNorway   from '../assets/dest_norway.jpg'

const destinations = [
  {
    id: 1,
    name: 'Obsidian Ridge, Iceland',
    tagline: 'Where fire meets eternal ice',
    region: 'North Atlantic',
    nights: 'From 5 nights',
    tags: ['Northern Lights', 'Geothermal Baths', 'Private Villa'],
    image: imgIceland,
    accentColor: 'rgba(99,150,255,0.55)',
    Icon: MdAcUnit,
  },
  {
    id: 2,
    name: 'Alpenglow Pavillon, Swiss Alps',
    tagline: 'Above the clouds, below the stars',
    region: 'Swiss Alps',
    nights: 'From 4 nights',
    tags: ['Peak Access', 'Ski Butler', 'Michelin Dining'],
    image: imgSwiss,
    accentColor: 'rgba(255,183,122,0.55)',
    Icon: MdLandscape,
  },
  {
    id: 3,
    name: 'Zenith Ryokan, Kyoto',
    tagline: 'Stillness in its most refined form',
    region: 'Japan',
    nights: 'From 3 nights',
    tags: ['Tea Ceremony', 'Private Garden', 'Zen Spa'],
    image: imgKyoto,
    accentColor: 'rgba(120,200,140,0.55)',
    Icon: MdPark,
  },
  {
    id: 4,
    name: 'Submersible Suite, Maldives',
    tagline: 'Sleep beneath the Indian Ocean',
    region: 'Maldives',
    nights: 'From 2 nights',
    tags: ['Underwater Villa', 'Private Atoll', 'Marine Concierge'],
    image: imgMaldives,
    accentColor: 'rgba(0,200,220,0.55)',
    Icon: MdWater,
  },
  {
    id: 5,
    name: 'Desert Monolith, Wadi Rum',
    tagline: 'Silence as vast as the cosmos',
    region: 'Jordan',
    nights: 'From 4 nights',
    tags: ['Stargazing Pod', 'Camel Expedition', 'Cliff Suite'],
    image: imgWadiRum,
    accentColor: 'rgba(220,150,80,0.55)',
    Icon: MdFilterDrama,
  },
  {
    id: 6,
    name: 'Fjord Manor, Norway',
    tagline: 'Ancient light, modern sanctuary',
    region: 'Scandinavia',
    nights: 'From 5 nights',
    tags: ['Midnight Sun', 'Private Fjord', 'Sámi Culture'],
    image: imgNorway,
    accentColor: 'rgba(150,200,255,0.55)',
    Icon: MdWaves,
  },
]

function DestinationCard({ dest }) {
  const [hovered, setHovered] = useState(false)
  const { Icon } = dest

  return (
    <div
      className="relative rounded-2xl overflow-hidden border cursor-pointer group transition-all duration-500"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        minHeight: '380px',
        boxShadow: hovered
          ? '0 0 40px rgba(211,123,32,0.25), 0 8px 40px rgba(0,0,0,0.6)'
          : '0 4px 24px rgba(0,0,0,0.5)',
        borderColor: hovered ? 'rgba(255,183,122,0.35)' : 'rgba(255,255,255,0.08)',
        transition: 'box-shadow 0.4s ease, border-color 0.4s ease',
      }}
    >
      {/* Background image */}
      <img
        src={dest.image}
        alt={dest.name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out"
        style={{ transform: hovered ? 'scale(1.08)' : 'scale(1.0)' }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(to top, rgba(5,5,10,0.97) 0%, rgba(5,5,10,0.65) 50%, rgba(5,5,10,0.25) 100%)',
      }} />

      {/* Accent tint */}
      <div className="absolute inset-0 transition-opacity duration-500" style={{
        background: `radial-gradient(ellipse at 60% 10%, ${dest.accentColor} 0%, transparent 60%)`,
        opacity: hovered ? 0.45 : 0.2,
      }} />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full p-7" style={{ minHeight: '380px' }}>
        {/* Top */}
        <div className="flex justify-between items-start">
          <span className="text-label-sm tracking-widest uppercase px-3 py-1 rounded-full"
            style={{
              background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.12)', color: '#ffb77a',
            }}>
            {dest.region}
          </span>
          <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-400"
            style={{
              background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.12)',
              boxShadow: hovered ? `0 0 18px ${dest.accentColor}` : 'none',
            }}>
            <Icon className="text-lg text-white/80" />
          </div>
        </div>

        <div className="flex-1" />

        {/* Bottom */}
        <div>
          <h3 className="text-headline-sm font-bold text-white mb-1 leading-snug drop-shadow-lg">{dest.name}</h3>
          <p className="text-label-md text-white/60 italic mb-4">{dest.tagline}</p>

          <div className="flex flex-wrap gap-2 mb-5">
            {dest.tags.map((tag) => (
              <span key={tag} className="text-label-sm px-2.5 py-1 rounded-full"
                style={{
                  background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(6px)',
                  border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)',
                }}>
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between pt-4"
            style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <span className="text-label-md text-white/50">{dest.nights}</span>
            <button className="flex items-center gap-1.5 text-label-sm font-semibold text-secondary transition-all duration-300"
              style={{ gap: hovered ? '10px' : '6px' }}>
              Explore
              <MdArrowForward className="text-base" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Destinations() {
  return (
    <section id="destinations" className="py-section-gap">
      <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="section-label">Our Collection</span>
            <h2 className="text-headline-lg md:text-display-lg-mobile font-bold text-gradient-silver leading-tight">
              The World's Most<br />
              <span className="text-on-surface">Extraordinary </span>
              <span className="text-gradient-amber">Retreats.</span>
            </h2>
          </div>
          <p className="text-body-md text-on-surface-variant max-w-xs md:text-right leading-relaxed">
            Fewer than 0.01% of the world's hospitality offerings earn a place in our portfolio.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((dest) => <DestinationCard key={dest.id} dest={dest} />)}
        </div>

        <div className="flex justify-center mt-12">
          <button className="btn-ghost">
            <MdExplore className="text-base" />
            View All Destinations
          </button>
        </div>
      </div>
    </section>
  )
}
