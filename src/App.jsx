import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import Lenis from 'lenis'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Camera,
  Check,
  ChevronDown,
  Flower2,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Sparkles,
  X,
} from 'lucide-react'
import './App.css'

const instagramUrl = 'https://www.instagram.com/vedanta_event?avpt=MW1kMGU4emd3OWtlMw=='
const whatsappUrl = 'https://wa.me/?text=Hello%20Vedanta%20Events%2C%20I%20would%20love%20to%20start%20a%20conversation%20about%20an%20event.'
const facebookUrl = 'https://www.facebook.com/search/top/?q=Vedanta%20Events'
const today = new Date().toISOString().slice(0, 10)
const currentYear = new Date().getFullYear()
const flowerSpots = [
  { left: '12%', top: '21%' },
  { left: '35%', top: '15%' },
  { left: '66%', top: '18%' },
  { left: '84%', top: '39%' },
  { left: '18%', top: '57%' },
  { left: '47%', top: '48%' },
  { left: '72%', top: '67%' },
  { left: '37%', top: '78%' },
  { left: '89%', top: '84%' },
]

const services = [
  {
    number: '01',
    icon: Flower2,
    title: 'Royal Weddings',
    description: 'Ceremonies of a lifetime, composed with reverence, beauty, and a touch of the unexpected.',
    detail: 'Weddings & mandap design',
  },
  {
    number: '02',
    icon: Sparkles,
    title: 'Corporate Gatherings',
    description: 'Considered environments for meaningful connections, brand moments, and grand ideas.',
    detail: 'Galas & summits',
  },
  {
    number: '03',
    icon: CalendarDays,
    title: 'Private Celebrations',
    description: 'Intimate milestones transformed into deeply personal, wonderfully memorable occasions.',
    detail: 'Milestones & soirées',
  },
  {
    number: '04',
    icon: Sparkles,
    title: 'Floral & Lighting',
    description: 'Sculptural florals and atmospheric light, brought together in perfect harmony.',
    detail: 'Bespoke production',
  },
]

const portfolio = [
  {
    title: 'A Garden in Gold',
    category: 'Weddings',
    description: 'An evening ceremony framed by candlelight, ivory blooms, and a canopy of green.',
    image: 'photo-1519741497674-611481863552',
    size: 'tall',
  },
  {
    title: 'The Grand Affair',
    category: 'Corporate',
    description: 'A polished celebration of people, purpose, and everything still to come.',
    image: 'photo-1511795409834-ef04bbd61622',
    size: 'short',
  },
  {
    title: 'Petals at Dusk',
    category: 'Decor & Lighting',
    description: 'An intimate floral installation, softened by warm light and quiet detail.',
    image: 'photo-1464366400600-7168b8af9bc3',
    size: 'medium',
  },
  {
    title: 'The Vow & The View',
    category: 'Weddings',
    description: 'A destination celebration where the setting was as unforgettable as the vows.',
    image: 'photo-1519225421980-715cb0215aed',
    size: 'medium',
  },
  {
    title: 'An Evening in Bloom',
    category: 'Private Events',
    description: 'A milestone dinner made personal with layered textures and thoughtful touches.',
    image: 'photo-1519167758481-83f550bb49b3',
    size: 'tall',
  },
  {
    title: 'Light, Gathered',
    category: 'Decor & Lighting',
    description: 'A luminous tablescape, designed to turn a shared meal into a lasting memory.',
    image: 'photo-1507504031003-b417219a0fde',
    size: 'short',
  },
  {
    title: 'The Celebration Edit',
    category: 'Private Events',
    description: 'An exuberant private gathering, brought together by colour, movement, and joy.',
    image: 'photo-1465495976277-4387d4b0e4a6',
    size: 'short',
  },
  {
    title: 'A Study in Ceremony',
    category: 'Weddings',
    description: 'A modern interpretation of tradition, centred around a richly layered mandap.',
    image: 'photo-1507504031003-b417219a0fde',
    size: 'medium',
  },
  {
    title: 'A Night to Remember',
    category: 'Corporate',
    description: 'An elegant room for big conversations, generous hospitality, and new beginnings.',
    image: 'photo-1505236858219-8359eb29e329',
    size: 'tall',
  },
]

const filters = ['All', 'Weddings', 'Corporate', 'Decor & Lighting', 'Private Events']

const imageUrl = (image, width = 1400) =>
  `https://images.unsplash.com/${image}?auto=format&fit=crop&w=${width}&q=85`

function SafeImage({ image, alt, className = '', width }) {
  const [failed, setFailed] = useState(false)

  return (
    <div className={`safe-image ${className}`} aria-label={alt} role="img">
      {!failed && (
        <img
          src={imageUrl(image, width)}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
      {failed && (
        <div className="image-fallback" aria-hidden="true">
          <span>V</span>
          <i />
        </div>
      )}
    </div>
  )
}

function SectionHeading({ eyebrow, title, copy, light = false }) {
  return (
    <div className={`section-heading ${light ? 'section-heading-light' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  )
}

const experiences = [
  {
    eyebrow: '01 / THE ART OF ARRIVING',
    title: <>Royal<br /><em>Weddings.</em></>,
    copy: 'A once-in-a-lifetime celebration, made unmistakably yours.',
    image: 'photo-1519741497674-611481863552',
    alt: 'Candlelit wedding celebration beneath a canopy of flowers',
  },
  {
    eyebrow: '02 / GATHER WITH PURPOSE',
    title: <>Corporate<br /><em>Galas.</em></>,
    copy: 'A remarkable setting for the people and ideas moving you forward.',
    image: 'photo-1511795409834-ef04bbd61622',
    alt: 'Elegant corporate gala reception',
  },
  {
    eyebrow: '03 / DETAILS THAT STAY',
    title: <>Floral &<br /><em>Lighting.</em></>,
    copy: 'Sculptural blooms and atmospheric light, composed in harmony.',
    image: 'photo-1464366400600-7168b8af9bc3',
    alt: 'Floral tablescape with warm ambient lighting',
  },
]

const heroSlides = [
  {
    eyebrow: 'YOUR MOMENT, BEAUTIFULLY IMAGINED',
    heading: 'Make room for',
    accent: 'wonder.',
    copy: 'Thoughtful celebrations with all the little details that make them feel like you.',
    image: 'photo-1519741497674-611481863552',
    alt: 'A beautifully styled wedding celebration surrounded by flowers',
    caption: 'A celebration made entirely yours',
  },
  {
    eyebrow: 'THE GOOD THINGS ARE WORTH GATHERING FOR',
    heading: 'Here for the',
    accent: 'big yes.',
    copy: 'From the first idea to the last dance, we bring your most meaningful days to life.',
    image: 'photo-1519225421980-715cb0215aed',
    alt: 'A romantic outdoor wedding reception at golden hour',
    caption: 'A day to hold on to',
  },
  {
    eyebrow: 'LITTLE DETAILS. BIG FEELING.',
    heading: 'Let joy take',
    accent: 'the lead.',
    copy: 'Personal, polished, and made for the people you love most. That is a Vedanta gathering.',
    image: 'photo-1464366400600-7168b8af9bc3',
    alt: 'An intimate candlelit dinner table with beautiful floral details',
    caption: 'The art of being together',
  },
]

function ExperienceBackground({ experience, index, progress }) {
  const start = index / experiences.length
  const end = (index + 1) / experiences.length
  const opacity = useTransform(
    progress,
    [Math.max(0, start - 0.06), Math.min(1, start + 0.06), Math.max(0, end - 0.06), Math.min(1, end + 0.06)],
    [index === 0 ? 1 : 0, 1, index === experiences.length - 1 ? 1 : 0, index === experiences.length - 1 ? 1 : 0],
  )
  const scale = useTransform(progress, [start, end], [1.08, 1])
  return (
    <motion.div className="experience-background" style={{ opacity, scale }}>
      <SafeImage image={experience.image} alt={experience.alt} width={2200} />
    </motion.div>
  )
}

function ExperienceSlide({ experience, index, progress }) {
  const start = index / experiences.length
  const end = (index + 1) / experiences.length
  const opacity = useTransform(
    progress,
    [Math.max(0, start - 0.06), Math.min(1, start + 0.06), Math.max(0, end - 0.06), Math.min(1, end + 0.06)],
    [index === 0 ? 1 : 0, 1, index === experiences.length - 1 ? 1 : 0, index === experiences.length - 1 ? 1 : 0],
  )
  const y = useTransform(opacity, [0, 1], [34, 0])
  return (
    <motion.div className="experience-slide" style={{ opacity, y }}>
      <span className="eyebrow">{experience.eyebrow}</span>
      <h2>{experience.title}</h2>
      <p>{experience.copy}</p>
      <a className="button button-outline" href="#inquiry">Imagine yours <ArrowUpRight size={15} /></a>
    </motion.div>
  )
}

function ExperienceProgress({ index, progress }) {
  const scaleX = useTransform(progress, [index / experiences.length, (index + 1) / experiences.length], [0, 1])
  return <span><motion.i style={{ scaleX, transformOrigin: 'left' }} /></span>
}

function ExperienceShowcase() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })
  return (
    <section className="experience-scroll" id="experiences" ref={sectionRef} aria-label="Signature experiences">
      <div className="experience-sticky">
        <div className="experience-backgrounds" aria-hidden="true">
          {experiences.map((experience, index) => (
            <ExperienceBackground key={experience.eyebrow} experience={experience} index={index} progress={scrollYProgress} />
          ))}
        </div>
        <div className="experience-shade" />
        <div className="experience-topline"><span>THE VEDANTA SIGNATURE</span><span>SCROLL TO EXPLORE <ArrowDown size={13} /></span></div>
        <div className="experience-copy">
          {experiences.map((experience, index) => <ExperienceSlide key={experience.eyebrow} experience={experience} index={index} progress={scrollYProgress} />)}
        </div>
        <div className="experience-progress" aria-hidden="true">
          {experiences.map((experience, index) => <ExperienceProgress key={experience.eyebrow} index={index} progress={scrollYProgress} />)}
        </div>
      </div>
    </section>
  )
}

function OfflineGame({ onContinue }) {
  const [seconds, setSeconds] = useState(25)
  const [score, setScore] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [collected, setCollected] = useState([])

  useEffect(() => {
    if (!playing || seconds === 0) return undefined

    const timer = window.setInterval(() => {
      setSeconds((remaining) => Math.max(remaining - 1, 0))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [playing, seconds])

  const startGame = () => {
    setSeconds(25)
    setScore(0)
    setCollected([])
    setPlaying(true)
  }

  const collectFlower = (index) => {
    if (collected.includes(index)) return
    setCollected((current) => [...current, index])
    setScore((current) => current + 1)
  }

  return (
    <motion.div
      className="offline-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="offline-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="offline-grain" />
      <div className="offline-card">
        <div className="offline-topline">
          <a className="wordmark" href="#home" onClick={onContinue}>
            <span className="wordmark-mark">V</span>
            <span className="wordmark-type">VEDANTA <b>EVENTS</b></span>
          </a>
          <span className="offline-indicator"><i /> OFFLINE MODE</span>
        </div>
        <div className="offline-copy">
          <span className="eyebrow"><Sparkles size={13} /> A little pause in the plans</span>
          <h1 id="offline-title">While the world reconnects,<br /><em>gather a little joy.</em></h1>
          <p>No internet? No problem. Collect the little blooms before the time runs out.</p>
        </div>
        <div className={`flower-game-board ${playing && seconds > 0 ? 'flower-game-active' : ''}`}>
          {playing && seconds > 0 ? (
            flowerSpots.map((spot, index) => (
              !collected.includes(index) && (
                <motion.button
                  type="button"
                  className="flower-target"
                  key={index}
                  style={spot}
                  aria-label={`Collect flower ${index + 1}`}
                  onClick={() => collectFlower(index)}
                  whileHover={{ scale: 1.18, rotate: 12 }}
                  whileTap={{ scale: 0.8 }}
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.035, duration: 0.25 }}
                >
                  <Flower2 size={26} strokeWidth={1.4} />
                </motion.button>
              )
            ))
          ) : (
            <div className="flower-game-message">
              <span className="game-flower-mark"><Flower2 size={37} strokeWidth={1.2} /></span>
              <strong>{seconds === 0 ? 'A lovely little harvest.' : 'A moment to stop and smell the roses.'}</strong>
              <span>{seconds === 0 ? `You gathered ${score} ${score === 1 ? 'bloom' : 'blooms'}.` : 'Tap the flowers as they appear. You have 25 seconds.'}</span>
            </div>
          )}
          <span className="game-board-caption">THE OFFLINE GARDEN</span>
        </div>
        <div className="offline-game-footer">
          <div className="game-stat"><span>TIME</span><b>{String(seconds).padStart(2, '0')}<small>s</small></b></div>
          <div className="game-stat"><span>BLOOMS GATHERED</span><b>{String(score).padStart(2, '0')}</b></div>
          <button type="button" className="button button-gold" onClick={startGame}>
            {playing && seconds > 0 ? 'Start again' : seconds === 0 ? 'Play again' : 'Begin the garden'} <ArrowRight size={15} />
          </button>
        </div>
        <button type="button" className="offline-return" onClick={onContinue}>Return to the cached website <ArrowUpRight size={14} /></button>
      </div>
    </motion.div>
  )
}

function App() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [activeHero, setActiveHero] = useState(0)
  const [selectedImage, setSelectedImage] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [headerCompact, setHeaderCompact] = useState(false)
  const [inquiry, setInquiry] = useState(null)
  const [isOnline, setIsOnline] = useState(() => typeof navigator === 'undefined' || navigator.onLine)
  const [showOfflineGame, setShowOfflineGame] = useState(() => typeof navigator !== 'undefined' && !navigator.onLine)
  const heroRef = useRef(null)
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  })
  const heroImageScale = useTransform(heroProgress, [0, 1], [1.1, 1])
  const heroTextY = useTransform(heroProgress, [0, 1], [0, -58])
  const heroTextOpacity = useTransform(heroProgress, [0, 0.72, 1], [1, 0.72, 0])
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (current) => {
    setHeaderCompact(current > 36)
  })

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return undefined

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9, anchors: true })
    let frameId
    const animate = (time) => {
      lenis.raf(time)
      frameId = window.requestAnimationFrame(animate)
    }

    frameId = window.requestAnimationFrame(animate)
    return () => {
      window.cancelAnimationFrame(frameId)
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveHero((current) => (current + 1) % heroSlides.length)
    }, 6500)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    let connectivityCheck
    const verifyConnectivity = () => {
      connectivityCheck?.abort()
      const controller = new AbortController()
      let timedOut = false
      connectivityCheck = controller
      const timeout = window.setTimeout(() => {
        timedOut = true
        controller.abort()
      }, 3500)

      fetch(`/favicon.svg?connectivity-check=${Date.now()}`, {
        cache: 'no-store',
        signal: controller.signal,
      })
        .then((response) => {
          if (!response.ok) throw new Error('Connectivity check failed')
          setIsOnline(true)
          setShowOfflineGame(false)
        })
        .catch(() => {
          if (!controller.signal.aborted || timedOut) {
            setIsOnline(false)
            setShowOfflineGame(true)
          }
        })
        .finally(() => window.clearTimeout(timeout))
    }

    const handleOnline = () => {
      verifyConnectivity()
    }
    const handleOffline = () => {
      connectivityCheck?.abort()
      setIsOnline(false)
      setShowOfflineGame(true)
    }

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    verifyConnectivity()

    return () => {
      connectivityCheck?.abort()
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  const filteredPortfolio = useMemo(
    () => portfolio.filter((item) => activeFilter === 'All' || item.category === activeFilter),
    [activeFilter],
  )

  useEffect(() => {
    if (!selectedImage) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedImage(null)
      if (event.key === 'ArrowRight') {
        setSelectedImage((current) => portfolio[(portfolio.indexOf(current) + 1) % portfolio.length])
      }
      if (event.key === 'ArrowLeft') {
        setSelectedImage((current) => portfolio[(portfolio.indexOf(current) - 1 + portfolio.length) % portfolio.length])
      }
    }

    document.addEventListener('keydown', onKeyDown)
    document.body.classList.add('lightbox-open')
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.classList.remove('lightbox-open')
    }
  }, [selectedImage])

  const navigateImage = (direction) => {
    const index = portfolio.indexOf(selectedImage)
    setSelectedImage(portfolio[(index + direction + portfolio.length) % portfolio.length])
  }

  const navigateHero = (direction) => {
    setActiveHero((current) => (current + direction + heroSlides.length) % heroSlides.length)
  }

  const handleInquiry = (event) => {
    event.preventDefault()
    const phoneInput = event.currentTarget.elements.namedItem('phone')
    if (!/^[-+()\d. ]{7,20}$/.test(phoneInput.value)) {
      phoneInput.setCustomValidity('Enter a valid phone number.')
      phoneInput.reportValidity()
      return
    }

    const formData = new FormData(event.currentTarget)
    const details = Object.fromEntries(formData.entries())
    setInquiry(details)
    event.currentTarget.reset()
  }

  const whatsappMessage = inquiry
    ? `Hello Vedanta Events, I would love to discuss my event.\n\nName: ${inquiry.name}\nPhone: ${inquiry.phone}\nEmail: ${inquiry.email}\nEvent: ${inquiry.eventType}\nDate: ${inquiry.date || 'To be confirmed'}\nGuests: ${inquiry.guests}\nVenue / City: ${inquiry.venue}\nVision: ${inquiry.vision || 'I would love to share more.'}`
    : ''

  return (
    <div className="site-shell">
      <header className={`site-header ${headerCompact ? 'site-header-compact' : ''}`}>
        <a className="wordmark" href="#home" aria-label="Vedanta Events home" onClick={() => setMenuOpen(false)}>
          <span className="wordmark-mark">V</span>
          <span className="wordmark-type">VEDANTA <b>EVENTS</b></span>
        </a>
        <button
          className="mobile-menu-button"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`main-nav ${menuOpen ? 'main-nav-open' : ''}`} aria-label="Main navigation">
          {[
            ['Services', '#services'],
            ['Portfolio', '#portfolio'],
            ['Our story', '#about'],
            ['Contact', '#contact'],
          ].map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-instagram" href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Follow Vedanta Events on Instagram">
            <Camera size={17} />
          </a>
          <a className="button button-gold nav-cta" href="#inquiry" onClick={() => setMenuOpen(false)}>
            Book now <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>
      {!isOnline && !showOfflineGame && (
        <div className="offline-banner" role="status">
          <span><i /> Offline — this site is available from your device.</span>
          <button type="button" onClick={() => setShowOfflineGame(true)}>Open the offline garden <Flower2 size={14} /></button>
        </div>
      )}

      <main>
        <div className="hero-scroll" ref={heroRef}>
        <section className="hero" id="home" aria-roledescription="carousel" aria-label="Vedanta event highlights">
          <div className="hero-image-wrap">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={heroSlides[activeHero].image}
                className="hero-slide-image"
                style={{ scale: heroImageScale }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65 }}
              >
                <SafeImage image={heroSlides[activeHero].image} alt={heroSlides[activeHero].alt} className="hero-image" width={2200} />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="hero-shade" />
          <div className="hero-content">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeHero}
                style={{ y: heroTextY, opacity: heroTextOpacity }}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45 }}
              >
              <span className="eyebrow hero-eyebrow"><i /> {heroSlides[activeHero].eyebrow}</span>
              <h1>
                <span className="headline-line"><span>{heroSlides[activeHero].heading}</span></span>
                <span className="headline-line"><span><em>{heroSlides[activeHero].accent}</em></span></span>
              </h1>
              <p>{heroSlides[activeHero].copy}</p>
              <div className="hero-actions">
                <a className="button button-gold" href="#portfolio">Explore our work <ArrowUpRight size={16} /></a>
                <a className="button button-outline" href="#inquiry">Plan your event <ArrowRight size={16} /></a>
              </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="hero-carousel-controls" aria-label="Choose a featured celebration">
            <button type="button" onClick={() => navigateHero(-1)} aria-label="Previous featured celebration"><ArrowLeft size={16} /></button>
            <div className="hero-carousel-dots">
              {heroSlides.map((slide, index) => (
                <button
                  type="button"
                  key={slide.image}
                  className={index === activeHero ? 'active' : ''}
                  aria-label={`Show featured celebration ${index + 1}`}
                  aria-current={index === activeHero ? 'true' : undefined}
                  onClick={() => setActiveHero(index)}
                />
              ))}
            </div>
            <button type="button" onClick={() => navigateHero(1)} aria-label="Next featured celebration"><ArrowRight size={16} /></button>
          </div>
          <div className="hero-caption"><span>0{activeHero + 1} — 0{heroSlides.length}</span><i /> {heroSlides[activeHero].caption}</div>
          <a className="scroll-cue" href="#services" aria-label="Scroll to explore"><span>Scroll to discover</span><ArrowDown size={15} /></a>
          <span className="hero-side-note">MADE WITH MEANING · VEDANTA EVENTS</span>
        </section>
        </div>

        <section className="intro-section" id="about">
          <div className="intro-index">01 <span>/</span> 04</div>
          <div className="intro-copy">
            <span className="eyebrow">A feeling, first</span>
            <h2>Some moments deserve<br />to feel like <em>everything.</em></h2>
          </div>
          <p>At Vedanta, we believe the best celebrations do more than look beautiful. They make you feel something. From the first conversation to the final farewell, we bring care, craft, and quiet intention to every detail.</p>
          <span className="intro-ornament" aria-hidden="true">✳</span>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="section-topline"><span>02 <i>/</i> WHAT WE DO</span><span>THE ART OF A WELL-HELD MOMENT</span></div>
          <SectionHeading
            eyebrow="A world of possibility"
            title={<>Gather beautifully.<br /><em>Celebrate meaningfully.</em></>}
            copy="One considered detail at a time, we turn your most important occasions into something extraordinary."
          />
          <div className="service-grid">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.article
                  className={`service-card bento-card bento-card-${index + 1}`}
                  key={service.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.6, delay: index * 0.09 }}
                  onPointerMove={(event) => {
                    const bounds = event.currentTarget.getBoundingClientRect()
                    event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`)
                    event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`)
                  }}
                >
                  <SafeImage image={['photo-1519741497674-611481863552', 'photo-1511795409834-ef04bbd61622', 'photo-1519167758481-83f550bb49b3', 'photo-1464366400600-7168b8af9bc3'][index]} alt="" />
                  <span className="bento-shade" />
                  <div className="service-card-top"><span>{service.number}</span><Icon size={20} strokeWidth={1.3} /></div>
                  <div>
                    <span className="service-detail">{service.detail}</span>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                  <a href="#inquiry" aria-label={`Enquire about ${service.title}`}><ArrowUpRight size={18} /></a>
                </motion.article>
              )
            })}
          </div>
        </section>

        <ExperienceShowcase />

        <section className="portfolio-section section-pad" id="portfolio">
          <div className="section-topline"><span>03 <i>/</i> SELECTED MOMENTS</span><span>A FEW STORIES WE'VE TOLD</span></div>
          <SectionHeading
            eyebrow="The portfolio"
            title={<>A little glimpse<br />of <em>the feeling.</em></>}
            copy="Every celebration is its own story. Here are a few pages from ours."
            light
          />
          <div className="portfolio-toolbar">
            <div className="filter-list" role="group" aria-label="Filter portfolio">
              {filters.map((filter) => (
                <button
                  type="button"
                  key={filter}
                  className={activeFilter === filter ? 'filter-button active' : 'filter-button'}
                  aria-pressed={activeFilter === filter}
                  onClick={() => setActiveFilter(filter)}
                >
                  {activeFilter === filter && <motion.span className="filter-indicator" layoutId="portfolio-filter" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                  {filter}
                </button>
              ))}
            </div>
            <span className="portfolio-count">{String(filteredPortfolio.length).padStart(2, '0')} MOMENTS</span>
          </div>
          <motion.div layout className="portfolio-grid">
            <AnimatePresence mode="popLayout">
              {filteredPortfolio.map((item, index) => (
                <motion.button
                  layout
                  key={item.title}
                  className={`portfolio-card ${item.size}`}
                  type="button"
                  onClick={() => setSelectedImage(item)}
                  aria-label={`View ${item.title}: ${item.description}`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: index * 0.035 }}
                >
                  <SafeImage image={item.image} alt={item.title} />
                  <span className="portfolio-image-shade" />
                  <span className="portfolio-meta"><span>{item.category}</span><ArrowUpRight size={17} /></span>
                  <span className="portfolio-title">{item.title}</span>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
          <div className="portfolio-foot"><span>THE BEST STORIES ARE STILL AHEAD.</span><a href="#inquiry">Let's make yours <ArrowUpRight size={15} /></a></div>
        </section>

        <section className="approach-section">
          <div className="approach-photo">
            <SafeImage image="photo-1464366400600-7168b8af9bc3" alt="Beautifully styled reception table with flowers and candlelight" width={1400} />
            <span className="photo-caption">DETAIL IS NEVER AN AFTERTHOUGHT.</span>
          </div>
          <div className="approach-content">
            <span className="eyebrow">A thoughtful approach</span>
            <h2>Every detail.<br /><em>In its right place.</em></h2>
            <p>We listen before we imagine. Then we bring together the people, places, and small, meaningful details that make a gathering feel wholly your own.</p>
            <div className="approach-points">
              <div><span>01</span><p><b>We listen closely.</b> Your story is where every beautiful idea begins.</p></div>
              <div><span>02</span><p><b>We imagine freely.</b> A thoughtful plan, shaped around what matters to you.</p></div>
              <div><span>03</span><p><b>We hold every detail.</b> So you can be right where you belong: in the moment.</p></div>
            </div>
            <a className="text-link" href="#inquiry">Get to know us <ArrowUpRight size={15} /></a>
          </div>
        </section>

        <section className="inquiry-section section-pad" id="inquiry">
          <div className="section-topline"><span>04 <i>/</i> YOUR STORY STARTS HERE</span><span>WE'D LOVE TO HEAR ABOUT IT</span></div>
          <div className="inquiry-layout">
            <div className="inquiry-intro">
              <span className="eyebrow">A note to begin</span>
              <h2>Tell us what<br />you're <em>dreaming of.</em></h2>
              <p>Whether you have every detail mapped out or just a feeling you want to follow, we're here for the conversation.</p>
              <div className="inquiry-aside"><span className="gold-rule" /><span>Every extraordinary gathering<br />begins with a hello.</span></div>
            </div>
            <div className="form-wrap">
              {inquiry ? (
                <motion.div
                  className="confirmation-card"
                  role="status"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <span className="confirmation-icon"><Check size={22} /></span>
                  <span className="eyebrow">A lovely beginning</span>
                  <h3>Thank you, {inquiry.name.split(' ')[0]}.</h3>
                  <p>Your note is ready. Send it through WhatsApp to share these details with the Vedanta Events team.</p>
                  <a
                    className="button button-gold"
                    href={`https://wa.me/?text=${encodeURIComponent(whatsappMessage)}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={17} /> Send via WhatsApp <ArrowUpRight size={15} />
                  </a>
                  <button className="start-again" type="button" onClick={() => setInquiry(null)}>Send another inquiry</button>
                </motion.div>
              ) : (
                <form className="inquiry-form" onSubmit={handleInquiry}>
                  <div className="form-row">
                    <label>Full name <span>*</span><input name="name" autoComplete="name" placeholder="How should we address you?" required maxLength={100} /></label>
                    <label>Phone / WhatsApp <span>*</span><input name="phone" type="tel" autoComplete="tel" placeholder="+91 00000 00000" required onInput={(event) => event.currentTarget.setCustomValidity('')} /></label>
                  </div>
                  <div className="form-row">
                    <label>Email address <span>*</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={160} /></label>
                    <label>What are we celebrating? <span>*</span>
                      <span className="select-wrap"><select name="eventType" defaultValue="" required>
                        <option value="" disabled>Select an occasion</option>
                        <option>Wedding</option>
                        <option>Corporate event</option>
                        <option>Private celebration</option>
                        <option>Floral & lighting</option>
                        <option>Something else</option>
                      </select><ChevronDown size={15} /></span>
                    </label>
                  </div>
                  <div className="form-row form-row-three">
                    <label>Event date<input name="date" type="date" min={today} /></label>
                    <label>Estimated guests <span>*</span><input name="guests" type="number" min="1" max="100000" placeholder="e.g. 150" required /></label>
                    <label>Venue / city <span>*</span><input name="venue" placeholder="Where will it be?" required maxLength={120} /></label>
                  </div>
                  <label>Your vision<textarea name="vision" rows="3" maxLength="1500" placeholder="A few words about what you're imagining..." /></label>
                  <div className="form-submit-row">
                    <button className="button button-gold" type="submit">Share your inquiry <ArrowUpRight size={16} /></button>
                    <span>Your details stay here until you choose to send them.</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>

        <section className="social-section" id="contact">
          <div className="social-glow" />
          <div className="social-content">
            <span className="eyebrow">A little more of us</span>
            <h2>Come find us<br /><em>in the in-between.</em></h2>
            <p>Peeks behind the scenes, inspiration worth saving, and moments we can't help but share.</p>
            <div className="social-actions">
              <a className="button button-outline" href={instagramUrl} target="_blank" rel="noreferrer"><Camera size={16} /> Instagram <ArrowUpRight size={14} /></a>
              <a className="button button-outline" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp <ArrowUpRight size={14} /></a>
              <a className="button button-outline" href={facebookUrl} target="_blank" rel="noreferrer"><span className="facebook-mark">f</span> Facebook <ArrowUpRight size={14} /></a>
            </div>
          </div>
          <a className="social-tile" href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Visit Vedanta Events on Instagram">
            <SafeImage image="photo-1519225421980-715cb0215aed" alt="An elegant wedding table detail" />
            <span><Camera size={17} /> @vedanta_event <ArrowUpRight size={15} /></span>
          </a>
          <span className="social-side-note">A LITTLE INSPIRATION, EVERY DAY</span>
        </section>

        <section className="contact-strip" aria-label="Contact Vedanta Events">
          <a href="#inquiry"><Phone size={18} /><span><small>LET'S TALK</small>Request a call back</span><ArrowUpRight size={15} /></a>
          <a href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={18} /><span><small>WHATSAPP</small>Start a conversation</span><ArrowUpRight size={15} /></a>
          <a href="mailto:?subject=An%20event%20inquiry%20for%20Vedanta%20Events"><Mail size={18} /><span><small>EMAIL</small>Send us a note</span><ArrowUpRight size={15} /></a>
          <a href="#inquiry"><MapPin size={18} /><span><small>WHERE WE WORK</small>India & destination events</span><ArrowUpRight size={15} /></a>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div>
            <a className="wordmark footer-wordmark" href="#home"><span className="wordmark-mark">V</span><span className="wordmark-type">VEDANTA <b>EVENTS</b></span></a>
            <p>Gather with intention.<br />Remember it forever.</p>
          </div>
          <div className="footer-links"><span>EXPLORE</span><a href="#services">What we do</a><a href="#portfolio">Our work</a><a href="#about">Our approach</a></div>
          <div className="footer-links"><span>LET'S CONNECT</span><a href="#inquiry">Start a conversation</a><a href={instagramUrl} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={12} /></a><a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={12} /></a><a href={facebookUrl} target="_blank" rel="noreferrer">Facebook <ArrowUpRight size={12} /></a><a href="mailto:?subject=An%20event%20inquiry%20for%20Vedanta%20Events">Email us <ArrowUpRight size={12} /></a></div>
          <a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={14} /></a>
        </div>
        <div className="footer-bottom"><span>© {currentYear} VEDANTA EVENTS. MADE WITH MEANING.</span><span>GATHER BEAUTIFULLY. REMEMBER FOREVER.</span><a href={instagramUrl} target="_blank" rel="noreferrer"><Camera size={14} /> @vedanta_event</a></div>
      </footer>

      <AnimatePresence>
        {selectedImage && (
          <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label={`${selectedImage.title} photograph`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedImage(null)}>
            <button type="button" className="lightbox-close" onClick={() => setSelectedImage(null)} aria-label="Close image"><X size={22} /></button>
            <button type="button" className="lightbox-arrow lightbox-prev" onClick={(event) => { event.stopPropagation(); navigateImage(-1) }} aria-label="Previous image"><ArrowLeft size={20} /></button>
            <motion.div className="lightbox-content" initial={{ scale: 0.96, y: 12 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.97 }} onClick={(event) => event.stopPropagation()}>
              <SafeImage image={selectedImage.image} alt={selectedImage.title} width={1800} />
              <div className="lightbox-caption"><span className="eyebrow">{selectedImage.category}</span><h2>{selectedImage.title}</h2><p>{selectedImage.description}</p></div>
            </motion.div>
            <button type="button" className="lightbox-arrow lightbox-next" onClick={(event) => { event.stopPropagation(); navigateImage(1) }} aria-label="Next image"><ArrowRight size={20} /></button>
            <span className="lightbox-count">{String(portfolio.indexOf(selectedImage) + 1).padStart(2, '0')} / {String(portfolio.length).padStart(2, '0')}</span>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showOfflineGame && <OfflineGame onContinue={() => setShowOfflineGame(false)} />}
      </AnimatePresence>
    </div>
  )
}

export default App
