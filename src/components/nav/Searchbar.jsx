'use client'

import { getHashtagsRank } from '@/services/eventos'
import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useAccessibilityContext } from '@/contexts/AccessibilityContext'
import normalizeString from '@/utils/normalizeString'

export default function Searchbar() {
  const { highContrastLight, highContrastDark } = useAccessibilityContext()
  const router = useRouter()
  const inputRef = useRef(null)
  const [showSearchModel, setShowSearchModel] = useState(false)
  const [search, setSearch] = useState('')
  const [hashtags, setHashtags] = useState([])

  // Busca top 5 hashtags no carregamento
  useEffect(() => {
    async function fetchHashtags() {
      try {
        const allHashtags = await getHashtagsRank()
        const top5 = allHashtags.slice(0, 5)
        console.log(top5)
        setHashtags(top5)
      } catch (err) {
        console.error("Erro ao buscar hashtags:", err)
      }
    }

    if (showSearchModel) {
      fetchHashtags()
    }
  }, [showSearchModel])

  useEffect(() => {
    if (showSearchModel) {
      inputRef.current?.focus()
    } else {
      inputRef.current?.blur()
    }
  }, [showSearchModel])

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      onSearch()
    }
  }


  const onSearch = () => {
    if (search) {
      const normalizedString = normalizeString(search)
      router.push(`/clientes/search/${normalizedString}`)
    }
  }


  return (
    <search className={`relative flex justify-between items-center ${highContrastLight || highContrastDark ? "border-none" : ""} border-borda-input border-1 rounded-lg w-3/4 h-12`}>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        ref={inputRef}
        onFocus={() => setShowSearchModel(true)}
        onBlur={() => setTimeout(() => setShowSearchModel(false), 200)} // delay para permitir clicar
        onKeyDown={handleKeyPress}
        placeholder="Pesquisar por shows, eventos, peças..."
        className={`bg-transparent outline-none text-[#71717E] w-full h-full pl-4 ${highContrastDark || highContrastLight ? "rounded-l-lg bg-black text-white!" : ""}`}
      />

      {showSearchModel && (
        <SearchModel hashtags={hashtags} router={router} />
      )}

      <button
        className={`flex justify-center items-center h-full w-12 ${highContrastDark || highContrastLight ? "rounded-r-lg" : ""}`}
        onClick={() => onSearch()} aria-hidden='true' tabIndex={-1}
      >
        <img src="/icons/search.svg" alt="Ícone de pesquisa" className='h-5' aria-hidden='true'/>
      </button>
    </search>
  )
}

// Componente separado
function SearchModel({ hashtags, router }) {
  const { highContrastLight, highContrastDark } = useAccessibilityContext()
  if (hashtags.length === 0) return null
  return (
    <div className={`absolute top-14 z-10 w-full ${highContrastDark ? 'bg-black text-white' : highContrastLight ? "text-azul-principal-950 bg-white" : 'bg-white text-gray-500 border-gray-300'}  border  rounded-lg shadow-lg`}>
      <ul className="p-2">
        {hashtags.length === 0 ? (
          <li>Carregando...</li>
        ) : (
          hashtags.map((hashtag) => (
            <li
              key={hashtag.id_hashtag}
              className={`py-2 px-2 ${highContrastDark ? 'hover:outline-[#ffff00] hover:outline-2' : highContrastLight?'hover:outline-azul-principal-950 hover:outline-2': 'hover:bg-gray-100'} cursor-pointer rounded-lg`}
              onClick={() => router.push(`/clientes/search/${hashtag.nome}`)}>
              #{hashtag.nome}
            </li>
          ))
        )}
      </ul>
    </div>
  )
}
