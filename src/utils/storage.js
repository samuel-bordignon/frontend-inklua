//funções bassicas do crud do sistema via localStorage
export const getLocalStorage = (key) => {
    if (typeof window === 'undefined') {
        return null;
    }

    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (e) {
        console.error(`Erro ao pegar localStorage: ${key}`, e);
        return null;
    }
};

export const setLocalStorage = (key, data) => {
    if (typeof window === 'undefined') {
        return;
    }

    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
        console.error(`Erro ao salvar no localStorage: ${key}`, e);
    }
};


export const setPropertyOfRoot = (key, data) => {
    document.documentElement.style.setProperty(key, data)
}
