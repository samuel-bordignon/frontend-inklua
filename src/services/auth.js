import axios from 'axios'

const api = axios.create({
    baseURL: "http://localhost:8000",
    withCredentials: true
})

// Função utilitária para tratar todos os erros
export const handleAxiosError = (error) => {
    if (error.response) {
        const { status, data } = error.response

        if (status === 400) throw new Error('Tabela inválida')
        if (status === 401) return null
        if (status === 404) throw new Error('Dado não encontrado')
        if (status === 500) throw new Error('Erro interno no servidor')

        throw new Error(data?.error || `Erro desconhecido, status ${status}`)
    } else {
        throw new Error('Erro de rede ou servidor fora do ar')
    }
}

export const getUser = async () => {
    try {
        const response = await api.get('/auth/me')
        return response.data
    } catch (error) {
        return handleAxiosError(error)
    }
}