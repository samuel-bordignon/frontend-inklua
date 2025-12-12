"use server"

import { cookies } from "next/headers"

const BACKEND = "http://localhost:8000"

async function fetchProfileWithAccess(accessToken: string) {
    try {
        const res = await fetch(`${BACKEND}/clients/profile/`, {
            headers: { Cookie: `access_token=${accessToken}` },
            cache: "no-store",
        })

        if (res.ok) return await res.json()
    } catch (err) {
        console.error("Erro ao validar access:", err)
        return false
    }
}
export async function deleteCookiesUser() {
    const userCookies = await cookies()
    userCookies.delete("access_token")
    userCookies.delete("refresh_token")
}
async function refreshTokenValid(refreshToken: string) {
    try {
        const res = await fetch("http://localhost:8000/auth/refresh/", {
            method: "POST",
            headers: { Cookie: `refresh_token=${refreshToken}` },
            cache: "no-store",
        })
        return res.ok
    } catch (err) {
        console.error("Erro ao validar refresh:", err)
        return false
    }
}

export async function getUserServer() {
    try {
        const userCookies = await cookies()
        const access = userCookies.get("access_token")?.value
        const refresh = userCookies.get("refresh_token")?.value

        // 1) Sem access_token e refresh_token → visitante anônimo
        if (!access && !refresh) return null
        // 2) Tenta buscar profile com access atual
        const profileResult = await fetchProfileWithAccess(access)
        // Se deu certo, retorna profile
        if (profileResult) return profileResult
        // 3) Se chegou aqui, access foi 401/403 (ou outro problema). Tenta o chamar o endpoint de refresh no backend
        const refreshResult = await refreshTokenValid(refresh)
        if (refreshResult) return await fetchProfileWithAccess(access)
        return null
    } catch (err) {
        console.error("getUserServer error:", err)
        // não quebra a renderização — visitante anônimo
        return null
    }
}
