'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAccessibilityContext } from '@/contexts/AccessibilityContext'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import RootEventCard from './eventCard/RootEventCard'
import { EventItem } from '@/types/event.js'
interface CategoryCarouselEventsProps {
  events: EventItem[]
  name: string
}

export default function CategoryCarouselEvents({ events, name }: CategoryCarouselEventsProps) {
  const { highContrastDark } = useAccessibilityContext()
  const totalSlides = Math.ceil(events.length / 4)
  const [current, setCurrent] = useState(0)

  const handleNext = () => {
    if (current < totalSlides - 1) setCurrent(current + 1)
  }

  const handlePrev = () => {
    if (current > 0) setCurrent(current - 1)
  }

  return (
    <div className="flex flex-col gap-10">
      <div className="flex justify-between items-center">
        <h1 className='sr-only'>Categoria: {name}</h1>
        <h1 className={`text-xl font-semibold pl-6 ${highContrastDark ? 'text-white' : 'text-azul-principal-950'} `} aria-hidden='true'>{name}</h1>
        <div className='flex gap-3 pr-6' aria-hidden='true'>
          <button tabIndex={-1} className='flex items-center justify-center text-2xl text-roxo-principal-600 h-7 w-7 border-2 border-roxo-principal-600 rounded-full cursor-pointer' onClick={handlePrev}>
            <ChevronLeft />
          </button>
          <button tabIndex={-1} className='flex items-center justify-center text-2xl text-roxo-principal-600 h-7 w-7 border-2 border-roxo-principal-600 rounded-full cursor-pointer' onClick={handleNext}>
            <ChevronRight />
          </button>
        </div>
      </div>

      <div className="w-full min-h-70 overflow-hidden">
        <motion.div
          className="flex"
          animate={{ x: `-${current * 100}%` }}
          transition={{ duration: .8 }}
        >
          {[...Array(totalSlides)].map((_, slideIndex) => (
            <div key={slideIndex} className="grid grid-cols-4 gap-6 w-96/100 flex-shrink-0 items-start mx-[2%]">
              {events
                .slice(slideIndex * 4, slideIndex * 4 + 4)
                .map((event, idx) => (
                  <RootEventCard key={idx} data={event} />
                ))}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

