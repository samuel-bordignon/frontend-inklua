
import axios from 'axios'
import { handleAxiosError } from './auth'

const API_BASE = process.env.NEXT_PUBLIC_API_BASE
// const API_PUBLIC_BASE = process.env.NEXT_PUBLIC_API_BASE

//fnções genéricas para o crud
export const getData = async (tabela) => {
    try {
        const res = await axios.get(`${API_BASE}/${tabela}`)
        return res.data
    } catch (error) {
        handleAxiosError(error)
    }
}

export const getDataByIdUnique = async (tabela, idName, idValue, hostClient=null) => {
    try {
        const res = await axios.get(`${API_BASE}/unique/${tabela}/${idName}/${idValue}`)
        return res.data
    } catch (error) {
        handleAxiosError(error)
    }
}

export const getDataByIdMany = async (tabela, idName, idValue, hostClient=null) => {
    try {
        const res = await axios.get(`${API_BASE}/many/${tabela}/${idName}/${idValue}`)
        return res.data
    } catch (error) {
        handleAxiosError(error)
    }
}

export const createData = async (tabela, data) => {
    try {
        const res = await axios.post(`${API_BASE}/${tabela}`, data)
        return res.data
    } catch (error) {
        handleAxiosError(error)
    }
}

export const updateData = async (tabela, idName, idValue, data, hostClient=null) => {
    try {
        const res = await axios.put(`${hostClient ? API_PUBLIC_BASE : API_BASE}/${tabela}/${idName}/${idValue}`, data)
        return res.data
    } catch (error) {
        handleAxiosError(error)
    }
}

export const deleteData = async (tabela, idName, idValue, hostClient=null) => {
    try {
        const res = await axios.delete(`${hostClient ? API_PUBLIC_BASE : API_BASE}/${tabela}/${idName}/${idValue}`)
        return res.data
    } catch (error) {
        handleAxiosError(error)
    }
}


