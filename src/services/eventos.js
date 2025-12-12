import axios from 'axios'
import { handleAxiosError } from './auth'
import { Server } from 'lucide-react'

// const API_BASE = 'http://localhost:3001/eventos'
const API_BASE = `${process.env.NEXT_PUBLIC_API_BASE}/eventos`
// const API_PUBLIC_BASE = `${process.env.NEXT_PUBLIC_API_BASE}`
const api = axios.create({
    baseURL: "http://localhost:8000",
    withCredentials: true
})

export const getCategorias = async () => {
    try {
        const res = await axios.get(`${API_BASE}/categorias`)
        return res.data
    } catch (error) {
        handleAxiosError(error)
    }
}
export const getHashtagsRank = async () => {
    try {
        const res = await axios.get(`${API_BASE}/hashtags-rank`)
        return res.data
    } catch (error) {
        handleAxiosError(error)
    }
}
export const searchEvents = async (query) => {
    try {
        const res = await axios.get(`${API_BASE}/pesquisar?query=${query}`)
        return res.data
    } catch (error) {
        handleAxiosError(error)
    }
}

export const getAcessibilidadesEventos = async (idEvento, host) => {
    try {
        const res = await axios.get(`http://localhost:3001/acessibilidades/${idEvento}`)
        return res.data
    } catch (error) {
        handleAxiosError(error)
    }
}

export const getAcessibilityEvents = async (idEvento) => {
    try {
        const res = await axios.get(`/events/accessibility/${idEvento}`)
        return res.data
    } catch (error) {
        handleAxiosError(error)
    }
}

export const getEvent = async (slug) => {
    try {
        const res = await axios.get(`http://localhost:8000/events/event/${slug}/`)        
        return res.data
    } catch (error) {
        handleAxiosError(error)
    }
}

export const registerEvent = async () => {
    try {
        const res = await axios.post(`${API_BASE}/registerEvent`)
        return res.data
    } catch (error) {
        handleAxiosError(error)
    }
}

export const buyTickets = async (pricesAndQuantity, id_empresa, id_cliente, PORT_FRONT, PATHNAME) => {
    try {
        const res = await axios.post(`${API_BASE}/buyTickets`, {pricesAndQuantity, id_empresa, id_cliente, PORT_FRONT, PATHNAME})
        return res.data
    } catch (error) {
        handleAxiosError(error)
    }
}

export const getEventByAvaliacao = async (idEvento) => {
    try {
        const res = await axios.get(`${API_BASE}/avaliacao/${idEvento}`)
        return res.data
    } catch (error) {
        handleAxiosError(error)
    }
}