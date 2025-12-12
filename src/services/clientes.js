import axios from 'axios'
import { handleAxiosError } from './auth'

const API_BASE = `http://localhost:3000/cliente`

const api = axios.create({
    baseURL: "http://localhost:8000",
    withCredentials: true
})


export const loginClientes = async (data) => {
    try {
        const res = await api.post(`/auth/login/`, data)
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

export const createVisualConfig = async (data) => {
    try {
        const res = await api.post('/accessibility/registerConfig/', data)
        return res.data
    } catch (error) {
        console.log(error)
        throw error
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

export const getAcessibilidadesClientes = async (idCliene) => {
    try {
        const res = await axios.get(`${API_BASE}/acessibilidades/${idCliene}`)
        return res.data
    } catch (err) {
        return false
    }
}

export const getInfoCliente = async () => {
    try {
        const res = await api.get(`/clients/profile/`)
        console.log("=================RES DATA=============");
        console.log(res.data);
        return res.data
    } catch (error) {
        handleAxiosError(error)
    }
}

// export const getBilhetes = async (idCliente) => {

//     try {
//         const res = await axios.post(`${API_BASE}/getBilhetes/${idCliente}`,)
//         return res.data

//     } catch (error) {
//         handleAxiosError(error)
//     }

// }

export const getBilhetes = async (idCliente) => {

    try {
        const res = await api.post(`/clients/tickets/${idCliente}/`)
        return res.data

    } catch (error) {
        handleAxiosError(error)
    }

}

export const fetchSaleByAPI = async () => {
    try {
        
        return "pinto"
    } catch (error) {
        console.log(error)
    }
};

export const getDeficCliente = async (idCliente) => {
    try {
        const res = await axios.get(`${API_BASE}/deficiencias/${idCliente}`)
        return res.data
    } catch (error) {
        handleAxiosError(error)
    }
}
export const submitAvaliacaoEvento = async (data) => {
    try {
        await axios.post(`${API_BASE}/avaliacoes`, data)
    } catch (error) {
        handleAxiosError(error)
    }

}

export const deleteAcessibilidade = async (idRegistro) => {
    console.log(idRegistro)
    try {
        const res = await axios.delete(`${API_BASE}/acessibilidades/${idRegistro}`)
        return res.data
    } catch (error) {
        handleAxiosError(error)
    }
}