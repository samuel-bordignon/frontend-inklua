import axios from 'axios'
import { handleAxiosError } from './auth'

// const API_BASE = 'http://localhost:3001/empresa' 
const API_BASE = `${process.env.NEXT_INTERNAL_API_BASE}/empresa`

const api = axios.create({
    baseURL: "http://localhost:8000",
    withCredentials: true
})


export const createConnectAccount = async () => {
    try {
        const res = await axios.post(`${API_BASE}/createConnectAccount`)
        return res.data
    } catch (error) {
        handleAxiosError(error)
    }
};

export const getEnterprise = async (idEmpresa) => {
    try {
        const res = await api.post(`/companies/profile/${idEmpresa}`)
        return res.data
    } catch (error) {
        console.log(error)
    }
}

export const loginEmpresa = async (data) => { 
    try {
        const res = await axios.post(`${API_BASE}/login`, {
            cnpj: data.cnpj,
            senha: data.senha
        });
        return {
            success: true,
            data: res.data
        }
    } catch (error) {
        return {
            success: false,
            error: error.response?.data?.message || error.message || "Erro desconhecido"
        }
    }
}

export const verifyCnpjExist = async (cnpj) => {
    try {
        const res = await axios.post(`${API_BASE}/check-cnpj`, { cnpj })
        return res.data.exists // true ou false
    } catch (err) {
        return false
    }
}

export const verifyEmailExist = async (email) => {
    try {
        const res = await axios.post(`${API_BASE}/check-email`, { email })
        return res.data.exists // true ou false
    } catch (err) {
        return false
    }
}