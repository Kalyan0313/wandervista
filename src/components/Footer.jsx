import { MdDiamond, MdLanguage, MdLink } from 'react-icons/md'
import { FaInstagram, FaXTwitter, FaLinkedinIn } from 'react-icons/fa6'
import logo from '../assets/logo.png'

const footerLinks = {
  'Journeys':    ['Destinations', 'Experiences', 'Private Charters', 'Wellness', 'Culinary'],
  'Membership':  ['Voyager', 'Luminary', 'Sovereign', 'Gift an Invitation', 'Corporate Access'],
  'Company':     ['Philosophy', 'Editorial Journal', 'Press & Media', 'Partnerships', 'Careers'],
  'Support':     ['Concierge Line', 'FAQ', 'Privacy Policy', 'Terms of Service', 'Accessibility'],
}

const socials = [
  { Icon: FaInstagram,  label: 'Instagram' },
  { Icon: FaXTwitter,   label: 'X / Twitter' },
  { Icon: FaLinkedinIn, label: 'LinkedIn' },
]

export default function Footer() {
  return (
    <footer className="relative" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, rgba(211,123,32,0.06), transparent)' }}
      />

      <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop pt-20 pb-12 relative z-10">
        {/* Top row */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <img src={logo} alt="WanderVista" className="h-9 w-9 rounded-full object-cover ring-1 ring-white/10" />
              <span className="text-headline-sm font-bold">
                <span className="text-gradient-silver">Wander</span>
                <span className="text-gradient-amber">Vista</span>
              </span>
            </div>
            <p className="text-label-md text-on-surface-variant leading-relaxed mb-6">
              Curating the world's most extraordinary journeys since 2011. By invitation only.
            </p>
            <div className="flex gap-3">
              {socials.map(({ Icon, label }) => (
                <button key={label} aria-label={label}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300"
                  style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(255,183,122,0.4)'; e.currentTarget.style.background = 'rgba(211,123,32,0.1)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)' }}>
                  <Icon className="text-on-surface-variant text-sm" />
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <p className="text-label-sm text-secondary tracking-widest uppercase mb-5">{category}</p>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-label-md text-on-surface-variant hover:text-on-surface transition-colors duration-200">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="divider-amber mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-label-sm text-on-surface-variant">
            © {new Date().getFullYear()} WanderVista Ltd. All rights reserved. Registered in England & Wales.
          </p>
          <div className="flex items-center gap-2">
            <MdDiamond className="text-secondary text-sm" />
            <span className="text-label-sm text-on-surface-variant italic">Excellence by Invitation Only</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
