import { useState, useEffect } from 'react'
import { MdDiamond, MdMenu, MdClose } from 'react-icons/md'
import logo from '../assets/logo.png'

const navLinks = [
  { label: 'Destinations', href: '#destinations' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Journal', href: '#' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'glass-panel shadow-2xl border-b border-white/[0.07]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop flex items-center justify-between h-20">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative">
            <img
              src={logo}
              alt="WanderVista Logo"
              className="h-10 w-10 rounded-full object-cover ring-1 ring-white/10 group-hover:ring-secondary/50 transition-all duration-300"
            />
          </div>
          <span className="text-headline-sm font-bold tracking-tight">
            <span className="text-gradient-silver">Wander</span>
            <span className="text-gradient-amber">Vista</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-label-md text-on-surface-variant hover:text-secondary transition-colors duration-300 relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-secondary group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a href="#membership" className="btn-primary text-xs">
            <MdDiamond className="text-base" />
            Request Invitation
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-on-surface-variant hover:text-on-surface transition-colors"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <MdClose size={24} /> : <MdMenu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden glass-panel border-t border-white/[0.07] transition-all duration-300 overflow-hidden ${mobileOpen ? 'max-h-screen py-6' : 'max-h-0'}`}>
        <div className="max-w-[1440px] mx-auto px-margin-mobile flex flex-col gap-5">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-body-md text-on-surface-variant hover:text-secondary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a href="#membership" className="btn-primary self-start text-xs mt-2">
            <MdDiamond className="text-base" />
            Request Invitation
          </a>
        </div>
      </div>
    </nav>
  )
}
