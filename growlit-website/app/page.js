'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, useScroll, useTransform, useSpring, useInView, AnimatePresence } from 'framer-motion'
import { useLanguage } from './LanguageContext'

// Smooth scroll hook with Lenis
function useSmoothScroll() {
  useEffect(() => {
    let lenis
    const initLenis = async () => {
      const Lenis = (await import('lenis')).default
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      })

      function raf(time) {
        lenis.raf(time)
        requestAnimationFrame(raf)
      }
      requestAnimationFrame(raf)
    }
    initLenis()
    return () => lenis?.destroy()
  }, [])
}

// Magnetic button effect
function MagneticButton({ children, className, ...props }) {
  const ref = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouse = (e) => {
    const { clientX, clientY } = e
    const { left, top, width, height } = ref.current.getBoundingClientRect()
    const x = (clientX - left - width / 2) * 0.3
    const y = (clientY - top - height / 2) * 0.3
    setPosition({ x, y })
  }

  const reset = () => setPosition({ x: 0, y: 0 })

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 350, damping: 15 }}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  )
}

// Reveal animation wrapper
function Reveal({ children, delay = 0, direction = 'up' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  
  const variants = {
    hidden: {
      opacity: 0,
      y: direction === 'up' ? 80 : direction === 'down' ? -80 : 0,
      x: direction === 'left' ? 80 : direction === 'right' ? -80 : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
    },
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variants}
      transition={{ 
        duration: 0.8, 
        delay, 
        ease: [0.25, 0.4, 0.25, 1] 
      }}
    >
      {children}
    </motion.div>
  )
}

// Parallax wrapper
function Parallax({ children, speed = 0.5, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [0, speed * 100])
  const smoothY = useSpring(y, { stiffness: 100, damping: 30 })

  return (
    <motion.div ref={ref} style={{ y: smoothY }} className={className}>
      {children}
    </motion.div>
  )
}

// Text reveal character by character
function TextReveal({ text, className = '', delay = 0 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  
  return (
    <span ref={ref} className={className}>
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.5,
            delay: delay + i * 0.03,
            ease: [0.25, 0.4, 0.25, 1],
          }}
          style={{ display: 'inline-block' }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  )
}

// Floating particles
function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-grow/30 rounded-full"
          initial={{
            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
            y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
          }}
          animate={{
            y: [null, Math.random() * -500 - 100],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
        />
      ))}
    </div>
  )
}

// Custom cursor
function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    const updatePosition = (e) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    const handleMouseOver = (e) => {
      if (e.target.closest('a, button, [data-hover]')) {
        setIsHovering(true)
      } else {
        setIsHovering(false)
      }
    }

    window.addEventListener('mousemove', updatePosition)
    window.addEventListener('mouseover', handleMouseOver)
    return () => {
      window.removeEventListener('mousemove', updatePosition)
      window.removeEventListener('mouseover', handleMouseOver)
    }
  }, [])

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-4 h-4 bg-grow rounded-full pointer-events-none z-[9999] mix-blend-difference hidden md:block"
        animate={{
          x: position.x - 8,
          y: position.y - 8,
          scale: isHovering ? 2.5 : 1,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 border border-grow/50 rounded-full pointer-events-none z-[9998] hidden md:block"
        animate={{
          x: position.x - 16,
          y: position.y - 16,
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      />
    </>
  )
}

// =====================
// NAVIGATION
// =====================
function Navigation() {
  const { lang, toggleLang, t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setScrolled(currentScrollY > 50)
      setHidden(currentScrollY > lastScrollY.current && currentScrollY > 400)
      lastScrollY.current = currentScrollY
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: hidden ? -100 : 0 }}
      transition={{ duration: 0.3 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3' : 'py-6'
      }`}
    >
      <div className={`mx-auto max-w-7xl px-6 ${scrolled ? 'glass-dark rounded-full mx-4 py-3' : ''}`}>
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group" data-hover>
            <motion.img 
              src="/images/logo.png" 
              alt="GrowLit" 
              className="h-10 w-auto"
              whileHover={{ rotate: 10, scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 400 }}
            />
            <span className="font-display text-xl font-bold tracking-tight">
              <span className="text-grow">Grow</span>
              <span className="text-lit">Lit</span>
            </span>
          </a>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {[
              { href: '#features', label: t.nav.features },
              { href: '#features', label: t.nav.strains },
              { href: '#features', label: t.nav.pricing },
            ].map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-5 py-2 text-sm text-dark-700 hover:text-white transition-colors group"
                data-hover
              >
                {link.label}
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-grow group-hover:w-1/2 transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={toggleLang}
              className="relative flex items-center gap-1 px-3 py-2 rounded-full text-sm overflow-hidden group"
              data-hover
            >
              <span className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-full" />
              <span className={`relative z-10 transition-colors ${lang === 'de' ? 'text-white' : 'text-dark-500'}`}>DE</span>
              <span className="relative z-10 text-dark-500">/</span>
              <span className={`relative z-10 transition-colors ${lang === 'en' ? 'text-white' : 'text-dark-500'}`}>EN</span>
            </button>

            {/* CTA Button */}
            <MagneticButton
              onClick={() => document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' })}
              className="hidden sm:flex items-center gap-2 px-6 py-2.5 bg-grow rounded-full font-medium text-black text-sm hover:bg-grow-light transition-all relative overflow-hidden group"
            >
              <span className="relative z-10">{t.nav.download}</span>
              <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </MagneticButton>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}

// =====================
// HERO SECTION
// =====================
function HeroSection() {
  const { t } = useLanguage()
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })
  
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95])
  const phoneY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const phoneRotate = useTransform(scrollYProgress, [0, 1], [0, -5])

  return (
    <section ref={containerRef} className="relative min-h-[120vh] overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(23,188,53,0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(43,159,232,0.1),transparent_50%)]" />
      
      {/* Animated Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(23,188,53,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(23,188,53,0.03)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      
      {/* Floating particles */}
      <FloatingParticles />

      {/* Content */}
      <motion.div 
        style={{ y, opacity, scale }}
        className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20"
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[calc(100vh-150px)]">
          {/* Left: Text Content */}
          <div className="space-y-8">
            {/* Badge */}
            <Reveal delay={0.1}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-grow/10 border border-grow/20">
                <motion.span 
                  className="relative flex h-2 w-2"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-grow opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-grow" />
                </motion.span>
                <span className="text-sm text-grow font-medium tracking-wide">{t.hero.badge}</span>
              </div>
            </Reveal>

            {/* Headline */}
            <div className="space-y-2">
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
                <Reveal delay={0.2}>
                  <span className="block text-dark-800">{t.hero.title}</span>
                </Reveal>
                <Reveal delay={0.3}>
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-grow via-grow-light to-lit">
                    {t.hero.titleHighlight}
                  </span>
                </Reveal>
              </h1>
            </div>

            {/* Subtitle */}
            <Reveal delay={0.4}>
              <p className="text-lg md:text-xl text-dark-600 max-w-lg leading-relaxed">
                {t.hero.subtitle}
              </p>
            </Reveal>

            {/* CTA Buttons */}
            <Reveal delay={0.5}>
              <div className="flex flex-wrap gap-4">
                <MagneticButton
                  onClick={() => document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' })}
                  className="group flex items-center gap-3 px-8 py-4 bg-grow rounded-2xl font-semibold text-black hover:bg-grow-light transition-all relative overflow-hidden"
                >
                  <span className="relative z-10">{t.hero.cta}</span>
                  <motion.svg 
                    className="w-5 h-5 relative z-10" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </motion.svg>
                  <div className="absolute inset-0 bg-gradient-to-r from-grow-light to-grow opacity-0 group-hover:opacity-100 transition-opacity" />
                </MagneticButton>
                
                <a
                  href="#features"
                  className="flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold border border-dark-200 hover:border-grow/50 hover:bg-grow/5 transition-all"
                  data-hover
                >
                  {t.hero.ctaSecondary}
                </a>
              </div>
            </Reveal>

            {/* App Store Badges */}
            <Reveal delay={0.6}>
              <div className="flex items-center gap-4 pt-4">
                <a href="#" className="opacity-70 hover:opacity-100 transition-opacity" data-hover>
                  <img 
                    src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" 
                    alt="App Store" 
                    className="h-11" 
                  />
                </a>
                <a href="#" className="opacity-70 hover:opacity-100 transition-opacity" data-hover>
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" 
                    alt="Google Play" 
                    className="h-11" 
                  />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right: Phone Mockup */}
          <motion.div
            style={{ y: phoneY, rotate: phoneRotate }}
            className="relative flex justify-center lg:justify-end"
          >
            <Reveal delay={0.4} direction="right">
              <div className="relative">
                {/* Glow effects */}
                <div className="absolute -inset-20 bg-gradient-radial from-grow/30 via-grow/5 to-transparent blur-3xl" />
                <div className="absolute -inset-10 bg-gradient-radial from-lit/20 to-transparent blur-2xl opacity-50" />
                
                {/* Phone Frame */}
                <motion.div 
                  className="relative"
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <div className="relative bg-gradient-to-b from-dark-100 to-dark-200 rounded-[3rem] p-3 shadow-2xl shadow-black/50">
                    {/* Notch */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-7 bg-black rounded-b-3xl z-10" />
                    
                    {/* Screen */}
                    <div className="relative rounded-[2.5rem] overflow-hidden bg-black">
                      <img
                        src="/images/screen-home.png"
                        alt="GrowLit App"
                        className="w-[280px] md:w-[320px] h-auto"
                      />
                    </div>
                  </div>

                  {/* Floating notification cards */}
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1, duration: 0.5 }}
                    className="absolute -left-24 top-1/4"
                  >
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="px-4 py-3 bg-dark-50/90 backdrop-blur-xl rounded-2xl border border-dark-100 shadow-xl"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">🔬</span>
                        <div>
                          <div className="text-xs text-dark-500">AI Doctor</div>
                          <div className="text-sm font-semibold text-grow">{t.hero.floatingDoctor}</div>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.3, duration: 0.5 }}
                    className="absolute -right-20 bottom-1/3"
                  >
                    <motion.div
                      animate={{ y: [0, 10, 0] }}
                      transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                      className="px-4 py-3 bg-dark-50/90 backdrop-blur-xl rounded-2xl border border-dark-100 shadow-xl"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">💰</span>
                        <div>
                          <div className="text-xs text-dark-500">Best Deal</div>
                          <div className="text-sm font-semibold text-grow">{t.hero.floatingDeal}</div>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </div>
            </Reveal>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <span className="text-xs text-dark-500 uppercase tracking-widest">{t.hero.scroll}</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-dark-300 flex justify-center pt-2"
          >
            <motion.div 
              className="w-1 h-2 rounded-full bg-grow"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

// =====================
// PROBLEM SECTION
// =====================
function ProblemSection() {
  const { t } = useLanguage()
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })
  
  const lineWidth = useTransform(scrollYProgress, [0.2, 0.5], ['0%', '100%'])

  return (
    <section ref={containerRef} className="relative py-32 overflow-hidden">
      {/* Divider line */}
      <motion.div 
        className="absolute top-0 left-0 h-px bg-gradient-to-r from-transparent via-grow/50 to-transparent"
        style={{ width: lineWidth }}
      />
      
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <Reveal>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 tracking-tight">
              {t.problem.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-xl text-dark-500">{t.problem.subtitle}</p>
          </Reveal>
        </div>

        {/* Problem Cards → Solution */}
        <div className="relative">
          {/* Problem Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {t.problem.cards.map((card, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="relative p-6 rounded-3xl bg-gradient-to-b from-dark-50 to-dark border border-dark-100 text-center group overflow-hidden"
                >
                  {/* Strikethrough effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-b from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <motion.span 
                    className="text-4xl mb-4 block"
                    whileHover={{ scale: 1.2, rotate: 10 }}
                  >
                    {card.icon}
                  </motion.span>
                  <h3 className="font-semibold mb-1 text-dark-600 group-hover:text-dark-400 transition-colors relative">
                    <span className="relative">
                      {card.title}
                      <span className="absolute left-0 top-1/2 w-0 h-0.5 bg-red-500/50 group-hover:w-full transition-all duration-300" />
                    </span>
                  </h3>
                  <p className="text-sm text-dark-500">{card.desc}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>

          {/* Arrow */}
          <Reveal>
            <div className="flex justify-center mb-16">
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-16 h-16 rounded-full bg-gradient-to-b from-grow/20 to-grow/5 flex items-center justify-center border border-grow/20"
              >
                <svg className="w-8 h-8 text-grow" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </motion.div>
            </div>
          </Reveal>

          {/* Solution Card */}
          <Reveal>
            <motion.div
              whileHover={{ scale: 1.01 }}
              className="relative p-10 md:p-16 rounded-[2rem] overflow-hidden"
            >
              {/* Animated gradient border */}
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-r from-grow via-lit to-grow bg-[length:200%_100%] animate-gradient-x p-[1px]">
                <div className="absolute inset-[1px] rounded-[2rem] bg-dark" />
              </div>
              
              {/* Glow */}
              <div className="absolute inset-0 bg-gradient-radial from-grow/10 to-transparent" />
              
              <div className="relative flex flex-col md:flex-row items-center justify-center gap-8">
                <motion.img 
                  src="/images/logo.png" 
                  alt="GrowLit" 
                  className="h-24 w-auto"
                  animate={{ rotate: [0, 5, 0, -5, 0] }}
                  transition={{ duration: 5, repeat: Infinity }}
                />
                <div className="text-center md:text-left">
                  <h3 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-grow to-lit">
                    {t.problem.solution}
                  </h3>
                </div>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// =====================
// FEATURES SECTION
// =====================
function FeaturesSection() {
  const { t } = useLanguage()
  const [activeTab, setActiveTab] = useState(0)
  const containerRef = useRef(null)
  
  const screenImages = [
    '/images/screen-diagnose.png',
    '/images/screen-strains-list.png',
    '/images/screen-shopping.png',
    '/images/screen-home.png',
  ]

  return (
    <section id="features" ref={containerRef} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark-50/50 to-dark" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <Reveal>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 tracking-tight">
              {t.features.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-xl text-dark-500">{t.features.subtitle}</p>
          </Reveal>
        </div>

        {/* Features Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Tab Buttons & Content */}
          <div className="space-y-8">
            {/* Tab Buttons */}
            <Reveal delay={0.2}>
              <div className="flex flex-wrap gap-3">
                {t.features.tabs.map((tab, i) => (
                  <motion.button
                    key={tab.id}
                    onClick={() => setActiveTab(i)}
                    className={`relative flex items-center gap-2 px-5 py-3 rounded-2xl font-medium text-sm transition-all overflow-hidden ${
                      activeTab === i
                        ? 'text-black'
                        : 'text-dark-600 hover:text-white bg-dark-50 hover:bg-dark-100'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {activeTab === i && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-grow"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10 text-lg">{tab.icon}</span>
                    <span className="relative z-10">{tab.title}</span>
                  </motion.button>
                ))}
              </div>
            </Reveal>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="p-8 rounded-3xl bg-gradient-to-b from-dark-50 to-dark border border-dark-100"
              >
                <h3 className="font-display text-2xl font-bold mb-4">
                  {t.features.tabs[activeTab].title}
                </h3>
                <p className="text-dark-600 mb-6 leading-relaxed">
                  {t.features.tabs[activeTab].desc}
                </p>
                <ul className="space-y-3">
                  {t.features.tabs[activeTab].highlights.map((item, i) => (
                    <motion.li 
                      key={i} 
                      className="flex items-center gap-3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <span className="w-6 h-6 rounded-full bg-grow/20 flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3 text-grow" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </span>
                      <span className="text-dark-700">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Phone Preview */}
          <Reveal direction="right">
            <div className="relative flex justify-center">
              {/* Glow */}
              <div className="absolute inset-0 bg-gradient-radial from-grow/20 to-transparent blur-3xl scale-110" />
              
              {/* Phone */}
              <motion.div 
                className="relative"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="relative bg-gradient-to-b from-dark-100 to-dark-200 rounded-[3rem] p-3 shadow-2xl shadow-black/50">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-7 bg-black rounded-b-3xl z-10" />
                  <div className="relative rounded-[2.5rem] overflow-hidden bg-black">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeTab}
                        src={screenImages[activeTab]}
                        alt={t.features.tabs[activeTab].title}
                        className="w-[280px] md:w-[300px] h-auto"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 0.4 }}
                      />
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// =====================
// STATS SECTION
// =====================
function StatsSection() {
  const { t } = useLanguage()
  const stats = [
    { value: 500, suffix: '+', label: t.stats.strains, icon: '🌿' },
    { value: 10, suffix: 'K+', label: t.stats.products, icon: '📦' },
    { value: 25, suffix: 'K+', label: t.stats.users, icon: '👥' },
    { value: 100, suffix: 'K+', label: t.stats.diagnoses, icon: '🔬' },
  ]

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative text-center p-8 rounded-3xl bg-gradient-to-b from-dark-50 to-dark border border-dark-100 overflow-hidden group"
              >
                {/* Hover glow */}
                <div className="absolute inset-0 bg-gradient-radial from-grow/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <motion.span 
                  className="text-4xl mb-4 block"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                >
                  {stat.icon}
                </motion.span>
                <CountUp value={stat.value} suffix={stat.suffix} />
                <div className="text-dark-500 text-sm">{stat.label}</div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// Count up animation
function CountUp({ value, suffix = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (isInView) {
      let start = 0
      const duration = 2000
      const increment = value / (duration / 16)
      
      const timer = setInterval(() => {
        start += increment
        if (start >= value) {
          setCount(value)
          clearInterval(timer)
        } else {
          setCount(Math.floor(start))
        }
      }, 16)
      
      return () => clearInterval(timer)
    }
  }, [isInView, value])

  return (
    <div ref={ref} className="font-display text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-grow to-lit mb-2">
      {count}{suffix}
    </div>
  )
}

// =====================
// VIDEO SECTION
// =====================
function VideoSection() {
  const { t } = useLanguage()
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })
  
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1])
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1])

  return (
    <section ref={containerRef} className="relative py-32 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <Reveal>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              {t.video.title}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-grow to-lit">
                {t.video.subtitle}
              </span>
            </h2>
          </Reveal>
        </div>

        {/* Video Container */}
        <motion.div style={{ scale, opacity }} className="relative">
          {/* Glow */}
          <div className="absolute -inset-20 bg-gradient-radial from-grow/20 to-transparent blur-3xl" />
          
          {/* Video Phone */}
          <div className="relative z-10 mx-auto max-w-sm">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="relative bg-gradient-to-b from-dark-100 to-dark-200 rounded-[3rem] p-3 shadow-2xl shadow-black/50">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-7 bg-black rounded-b-3xl z-10" />
                <div className="relative rounded-[2.5rem] overflow-hidden bg-black">
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-auto"
                  >
                    <source src="/videos/demo2.mp4" type="video/mp4" />
                  </video>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// =====================
// CTA SECTION
// =====================
function CTASection() {
  const { t } = useLanguage()

  return (
    <section id="download" className="relative py-32 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(23,188,53,0.15),transparent_70%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(23,188,53,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(23,188,53,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Badges */}
        <Reveal>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {t.cta.badges.map((badge, i) => (
              <motion.span
                key={i}
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 rounded-full bg-grow/10 border border-grow/20 text-sm text-grow"
              >
                {badge}
              </motion.span>
            ))}
          </div>
        </Reveal>

        {/* Headline */}
        <Reveal delay={0.1}>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
            {t.cta.title}
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-grow via-grow-light to-lit">
              {t.cta.titleHighlight}
            </span>
          </h2>
        </Reveal>

        {/* Subtitle */}
        <Reveal delay={0.2}>
          <p className="text-xl text-dark-500 mb-12">
            {t.cta.subtitle}
          </p>
        </Reveal>

        {/* App Store Buttons */}
        <Reveal delay={0.3}>
          <div className="flex flex-wrap justify-center gap-4">
            <MagneticButton className="flex items-center gap-3 px-8 py-4 bg-white text-black rounded-2xl hover:bg-dark-900 hover:text-white transition-all group">
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <div className="text-left">
                <div className="text-xs opacity-60">Download on the</div>
                <div className="text-lg font-semibold">App Store</div>
              </div>
            </MagneticButton>
            
            <MagneticButton className="flex items-center gap-3 px-8 py-4 bg-white text-black rounded-2xl hover:bg-dark-900 hover:text-white transition-all group">
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 20.5v-17c0-.59.34-1.11.84-1.35L13.69 12l-9.85 9.85c-.5-.24-.84-.76-.84-1.35m13.81-5.38L6.05 21.34l8.49-8.49 2.27 2.27m3.35-4.31c.34.27.59.69.59 1.19s-.22.9-.57 1.18l-2.29 1.32-2.5-2.5 2.5-2.5 2.27 1.31M6.05 2.66l10.76 6.22-2.27 2.27L6.05 2.66z"/>
              </svg>
              <div className="text-left">
                <div className="text-xs opacity-60">Get it on</div>
                <div className="text-lg font-semibold">Google Play</div>
              </div>
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// =====================
// FOOTER
// =====================
function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="relative py-16 border-t border-dark-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Logo & Tagline */}
          <div className="md:col-span-2">
            <a href="#" className="flex items-center gap-3 mb-4" data-hover>
              <img src="/images/logo.png" alt="GrowLit" className="h-12 w-auto" />
              <span className="font-display text-2xl font-bold">
                <span className="text-grow">Grow</span>
                <span className="text-lit">Lit</span>
              </span>
            </a>
            <p className="text-dark-500 max-w-sm">{t.footer.tagline}</p>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-semibold mb-4">{t.footer.legal}</h4>
            <ul className="space-y-3">
              <li>
                <a href="/privacy" className="text-dark-500 hover:text-grow transition-colors" data-hover>
                  {t.footer.privacy}
                </a>
              </li>
              <li>
                <a href="/terms" className="text-dark-500 hover:text-grow transition-colors" data-hover>
                  {t.footer.terms}
                </a>
              </li>
              <li>
                <a href="/impressum" className="text-dark-500 hover:text-grow transition-colors" data-hover>
                  {t.footer.imprint}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">{t.footer.contact}</h4>
            <a
              href="mailto:Growlit@outlook.com"
              className="text-dark-500 hover:text-grow transition-colors"
              data-hover
            >
              Growlit@outlook.com
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-dark-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-dark-500 text-sm">
            © {new Date().getFullYear()} GrowLit. {t.footer.rights}
          </p>
          <p className="text-dark-500 text-sm flex items-center gap-2">
            Made with <span className="text-grow">🌿</span> in Germany
          </p>
        </div>
      </div>
    </footer>
  )
}

// =====================
// MAIN PAGE
// =====================
export default function Home() {
  useSmoothScroll()

  return (
    <main className="relative">
      <CustomCursor />
      <Navigation />
      <HeroSection />
      <ProblemSection />
      <FeaturesSection />
      <StatsSection />
      <VideoSection />
      <CTASection />
      <Footer />
    </main>
  )
}
