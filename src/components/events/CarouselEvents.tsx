'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

import CategoryCarouselEvents from './CategoryCarouselEvents'
import RootEventCard from './eventCard/RootEventCard'

export default function CarouselEvents({ data }) {
  const eventsDestaques = data.flatMap(categoria => categoria.eventos.filter(e => e.destaque === true))

  const [current, setCurrent] = useState(0)
  const intervalRef = useRef(null)

  // Função para iniciar (ou reiniciar) o intervalo do auto slide
  const startInterval = () => {
    // Limpa o intervalo atual, se existir
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
    intervalRef.current = setInterval(() => {
      setCurrent(prev => (prev + 1) % eventsDestaques.length)
    }, 5000000000000000) // 10 segundos == 10000 milisegundos
  }
  // Inicia o intervalo na montagem do componente
  useEffect(() => {
    startInterval()
    return () => clearInterval(intervalRef.current)
  }, [data])
  // Função chamada ao clicar nos indicadores (bolinhas)
  const handleIndicatorClick = (index) => {
    setCurrent(index)
    startInterval() // Reinicia o intervalo para "zerar" o tempo
  }
  // Pausa o intervalo ao passar o mouse
  const handleMouseEnter = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
  }
  // Reinicia o intervalo quando o mouse sai
  const handleMouseLeave = () => {
    startInterval()
  }

  return (
    <div className="w-full pt-6 h-fit">
      {/* Carrossel de Destaques */}
      {eventsDestaques.length > 0 && (
        <div
          className="relative w-full min-h-90 overflow-hidden"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <motion.div
            className="flex"
            animate={{ x: `-${current * 100}%` }}
            transition={{ duration: 1 }}
          >
            {eventsDestaques.map((event, index) => (
              <div key={index} className="flex-shrink-0 w-96/100 min-h-88 mx-[2%]">
                <RootEventCard data={event} />
              </div>
            ))}
          </motion.div>
          <div className="w-full h-14 flex justify-center items-center gap-1">
            {eventsDestaques.map((_, index) => (
              <button
                key={index}
                onClick={() => handleIndicatorClick(index)}
                className="bg-transparent h-5 w-5 flex justify-center items-center cursor-pointer"
                tabIndex={-1}
                aria-hidden='true'
              >
                <div className={`w-3 h-3 rounded-full transition-all duration-300 ${index === current
                  ? 'bg-roxo-principal-600 w-[14px] h-[14px]'
                  : 'bg-roxo-principal-300'
                  }`}></div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Lista de Não Destaques */}
      {data.length > 0 && (
        <div className="w-full overflow-hidden flex flex-col gap-10">
          {data.map((categoria, index) => (
            <CategoryCarouselEvents key={index} name={categoria.nome} events={categoria.eventos.filter(event => event.destaque === false)} />
          ))}
        </div>
      )}
    </div>
  )
}
