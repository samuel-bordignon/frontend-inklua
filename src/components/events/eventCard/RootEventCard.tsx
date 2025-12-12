'use client'
import { getDataByIdUnique } from '@/services/genericas'
import { useRouter } from 'next/navigation'
import { useRef, useState, useEffect } from 'react'
import { useAccessibilityContext } from '@/contexts/AccessibilityContext'
import Image from 'next/image'
import { useAuthContext } from '@/contexts/AuthContext'
import { EventCard } from ".";

export default function RootEventCard({ data }) {
  const { highContrastLight, highContrastDark } = useAccessibilityContext()
  const { user } = useAuthContext()
  const [isHovered, setIsHovered] = useState(false)
  const [slugEmpresa, setSlugEmpresa] = useState('')
  const cardRef = useRef(null)
  const router = useRouter()
  const rota = `/clientes/${slugEmpresa}/${data.slug}`

  useEffect(() => {
    const hostClient = true    
    const fetchData = async () => {
      const empresa = await getDataByIdUnique('companies_enterpriseprofile', 'id', data.fk_empresa_id_empresa_id, hostClient)      
      setSlugEmpresa(empresa.slug)
    }
    fetchData()
  }, [])

  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    const handleMouseEnter = () => setIsHovered(true)
    const handleMouseLeave = () => setIsHovered(false)

    card.addEventListener('mouseenter', handleMouseEnter)
    card.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      card.removeEventListener('mouseenter', handleMouseEnter)
      card.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  if (!data.destaque) {
    return (
      <article
        role="button"
        tabIndex={0}
        onClick={() => router.push(rota)}
        ref={cardRef}
        className={`cursor-pointer relative w-full min-h-65 rounded-lg hover:shadow-lg transition-all duration-300 ease-in-out overflow-hidden mb-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-roxo-principal-500 ${highContrastDark ? "border-2 border-[#ffff00]" : highContrastLight ? "border-2 border-azul-principal-950" : ""}`}
      >
        <div
          className={`relative w-full aspect-[4/2] bg-gray-800 transition-all duration-300 ease-in-out overflow-hidden ${isHovered ? 'rounded-b-none' : 'rounded-lg'}`}
        >
          {highContrastLight || highContrastDark ? (
            <div className={`w-full h-full ${highContrastDark ? 'bg-gray-900' : 'bg-gray-300'}`} />
          ) : (
            <Image
              src={`/eventImages/${data.imagem}`}
              alt={`Imagem ilustrativa do evento ${data.nome}`}
              className="object-cover scale-109"
              aria-hidden="true"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />

          )}
        </div>

        <div className="flex flex-col text-start gap-2 p-4 space-y-2">
          {user && (
            <EventCard.CounterAccessibility
              clientAccessibilitys={user.client_profile.access_registration}
              eventAccessibilitys={data.acessibilidades}
              eventName={data.nome}
              className="absolute top-2 right-2"
            />
          )}

          {/* Nome do evento */}
          <EventCard.Title
            highContrastDark={highContrastDark}
            title={data.nome}
            idEvent={data.id} />

          {/* Datas */}
          <EventCard.Date
            dataInicio={data.data_inicio}
            dataFim={data.data_fim}
            highContrastDark={highContrastDark} />

          {/* Local */}
          <EventCard.Address
            data={data}
            highContrastDark={highContrastDark} />

          {/* Acessibilidades */}
          <EventCard.Accessibilitys data={data} />
        </div>
      </article>

    )
  }
  // Versão horizontal (padrão)
  return (
    <article
      role="region"
      tabIndex={0}
      aria-label={`Evento destaque ${data.nome}`}
      className={`w-full h-full ${highContrastDark ? "bg-black border-white border-2" : highContrastLight ? 'border-azul-principal-950 border-2' : 'bg-white'} rounded-2xl overflow-hidden flex flex-row focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-500`}
      style={{ boxShadow: '1px 2px 8px rgba(0, 0, 0, 0.2)' }}
    >
      <div className="relative w-2/3">
        {highContrastLight || highContrastDark ? (
          <div className={`w-full h-full ${highContrastDark ? 'bg-gray-900' : 'bg-gray-300'}`} />
        ) : (
          <Image
            src={`/eventImages/${data.imagem}`}
            alt={`Imagem ilustrativa do evento ${data.nome}`}
            className="object-cover"
            fill
            aria-hidden='true'
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        )}
      </div>

      <div className="flex flex-col justify-between w-2/5 p-6">
        <header className={`flex items-center justify-between text-sm font-semibold ${highContrastDark ? "text-roxo-principal-300" : 'text-roxo-principal-600'} h-5`}>

          {/* Datas */}
          <EventCard.Date
            dataInicio={data.data_inicio}
            dataFim={data.data_fim}
            highContrastDark={highContrastDark} />
          {user && (
            <EventCard.CounterAccessibility
              clientAccessibilitys={user.client_profile.access_registration}
              eventAccessibilitys={data.acessibilidades}
              eventName={data.nome}
            />
          )}
        </header>

        <div className="flex flex-col gap-3 flex-grow pt-5">

          <EventCard.Title
            highContrastDark={highContrastDark}
            title={data.nome}
            idEvent={data.id} />
          {/* Local */}
          <EventCard.Address
            data={data}
            highContrastDark={highContrastDark} />

          {/* Acessibilidades */}
          <EventCard.Accessibilitys
            data={data} />
        </div>

        <button
          aria-label={`Mais detalhes sobre o evento destaque ${data.nome}`}
          onClick={() => router.push(rota)}
          className="w-full bg-laranja-principal-500 hover:bg-laranja-principal-600 transition-colors duration-400 text-white text-sm px-4 py-2 font-medium rounded-md cursor-pointer focus-visible:ring-2 focus-visible:ring-roxo-principal-500"
        >
          Mais Detalhes
        </button>
      </div>
    </article>

  );

}
