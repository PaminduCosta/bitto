'use client'
import { heroBanner } from '@/public'
import Image, { StaticImageData } from 'next/image'
import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from "framer-motion"
import { useTranslation } from 'react-i18next'

interface HeroSlide {
  id: number
  banner: StaticImageData
  titleKey: string
  subtitleKey: string
}

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const { t } = useTranslation()

  const heroSlides: HeroSlide[] = [
    {
      id: 1,
      banner: heroBanner,
      titleKey: 'hero.slide1.title',
      subtitleKey: 'hero.slide1.subtitle'
    },
    {
      id: 2,
      banner: heroBanner,
      titleKey: 'hero.slide2.title',
      subtitleKey: 'hero.slide2.subtitle'
    },
    {
      id: 3,
      banner: heroBanner,
      titleKey: 'hero.slide3.title',
      subtitleKey: 'hero.slide3.subtitle'
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [heroSlides.length])

  const handleDotClick = (index: number) => {
    setCurrentSlide(index)
  }

  return (
    <div className='relative w-full overflow-hidden' style={{ height: '400px' }}>
      {/* Background Image Carousel */}
      <div className='absolute inset-0 w-full h-full'>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className='absolute inset-0 w-full h-full'
          >
            <Image
              src={heroSlides[currentSlide].banner}
              alt="hero background"
              fill
              className='object-cover'
              priority
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Overlay for better text readability */}
      <div className='absolute inset-0 bg-black/40 sm:bg-black/30 lg:bg-black/25'></div>

      {/* Content Container - Centered CTA Section */}
      <div className='absolute inset-0 z-10 flex items-center justify-center px-4 sm:px-6 lg:px-8'>
        <div className='text-center max-w-4xl lg:max-w-5xl'>
          <motion.div
            key={`content-${currentSlide}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className='space-y-3 sm:space-y-4 lg:space-y-6'
          >
            <h1 className='text-3xl sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-white leading-tight drop-shadow-2xl'>
              {t(heroSlides[currentSlide].titleKey)}
            </h1>
            <p className='text-sm sm:text-base lg:text-lg xl:text-xl 2xl:text-2xl text-white/95 max-w-2xl sm:max-w-3xl lg:max-w-4xl mx-auto leading-relaxed drop-shadow-lg px-2 sm:px-0'>
              {t(heroSlides[currentSlide].subtitleKey)}
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className='mt-4 sm:mt-6 lg:mt-8 bg-cyan-400 hover:bg-cyan-300 active:bg-cyan-500 text-black font-bold text-sm sm:text-base lg:text-lg px-6 sm:px-8 lg:px-12 py-2.5 sm:py-3 lg:py-4 rounded-full transition-all duration-300 shadow-xl touch-manipulation'
            >
              {t('hero.shopNow')}
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Simple Dot Navigation */}
      <div className='absolute bottom-4 sm:bottom-6 lg:bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-2 sm:gap-3'>
        {heroSlides.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => handleDotClick(index)}
            className={`transition-all duration-300 rounded-full touch-manipulation ${index === currentSlide
              ? 'bg-cyan-400 w-3 h-3 sm:w-4 sm:h-4 shadow-lg'
              : 'bg-white/60 hover:bg-white/80 w-2.5 h-2.5 sm:w-3 sm:h-3 active:scale-90'
              }`}
            aria-label={`Go to slide ${index + 1}`}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </div>
    </div>
  )
}

export default Hero