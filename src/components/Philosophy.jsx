import { MdLandscape, MdPsychology, MdMilitaryTech, MdGroups, MdArrowForward } from 'react-icons/md'

const pillars = [
  {
    icon: MdLandscape,
    title: 'Singular Landscapes',
    body: "We seek the world's most astonishing natural canvases — places few have stood, where silence is the loudest luxury.",
  },
  {
    icon: MdPsychology,
    title: 'Personal Alchemy',
    body: 'Every journey is a blank canvas. Your preferences, rhythms, and desires are the brushstrokes that define the experience.',
  },
  {
    icon: MdMilitaryTech,
    title: 'Uncompromising Standards',
    body: 'Each property, charter, and partner undergoes our seven-pillar verification — a standard that fewer than 3% of applicants pass.',
  },
  {
    icon: MdGroups,
    title: 'Private Access',
    body: 'Our network grants entry to closed archaeological sites, private island archipelagos, and estates ordinarily shuttered to the public.',
  },
]

export default function Philosophy() {
  return (
    <section id="philosophy" className="py-section-gap max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop">
      <div className="divider-amber mb-20" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left — copy block */}
        <div>
          <span className="section-label">Our Philosophy</span>
          <h2 className="text-headline-lg md:text-display-lg-mobile font-bold text-gradient-silver mb-6 leading-tight">
            The World Is Infinite.<br />
            <span className="text-on-surface">So Is Your Potential</span><br />
            <span className="text-gradient-amber">To Experience It.</span>
          </h2>
          <p className="text-body-lg text-on-surface-variant mb-8 leading-relaxed">
            WanderVista was founded on a singular conviction: that the finest travel experiences are never found in brochures. They are discovered through deep human connection, obsessive curation, and a refusal to compromise.
          </p>
          <p className="text-body-md text-on-surface-variant leading-relaxed mb-10">
            We limit our global membership to ensure every client receives the complete attention of their dedicated journey architect — a seasoned expert available around the clock, fluent in the language of extraordinary.
          </p>
          <a href="#membership" className="btn-primary">
            <MdArrowForward className="text-base" />
            Request Membership
          </a>
        </div>

        {/* Right — pillar cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {pillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <div key={pillar.title} className="stat-card amber-glow-hover cursor-default">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: 'linear-gradient(135deg, rgba(211,123,32,0.2), rgba(255,183,122,0.1))' }}>
                  <Icon className="text-secondary text-xl" />
                </div>
                <h3 className="text-headline-sm font-semibold text-on-surface mb-2">{pillar.title}</h3>
                <p className="text-label-md text-on-surface-variant leading-relaxed">{pillar.body}</p>
              </div>
            )
          })}
        </div>
      </div>

      <div className="divider-amber mt-20" />
    </section>
  )
}
