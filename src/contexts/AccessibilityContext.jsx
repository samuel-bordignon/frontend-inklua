'use client'

import { createContext, useState, useEffect, useCallback, useRef, useContext } from "react"
import { exclusives, staticSettings } from "@/data/statics"

import { getLocalStorage, setLocalStorage, setPropertyOfRoot } from "@/utils/storage"
import { useAuthContext } from "./AuthContext"
import { createData, getDataByIdMany, updateData } from "@/services/genericas"
import { createVisualConfig } from "@/services/clientes"
import { useUI } from "./UIContext"

export const AccessibilityContext = createContext()

export const AccessibilityContextProvider = ({ children }) => {
  // Estados principais
  const [sidebarActive, setSidebarActive] = useState(false)
  const [userSettings, setUserSettings] = useState([])
  const [highContrastDark, setHighContrastDark] = useState(false)
  const [highContrastLight, setHighContrastLight] = useState(false)
  const [largeCursorOn, setLargeCursorOn] = useState(false)
  const [activeFilters, setActiveFilters] = useState(null)
  const [focusReading, setFocusReading] = useState(false)
  const [readingGuide, setReadingGuide] = useState(false)
  const toggleRef = useRef(null)
  const { idCliente, extra_infos } = useAuthContext()
  const { setLoading } = useUI(true)

  // Função para criar as configurações do usuário
  const createUserSettings = useCallback((staticSettings, storedSettings = []) => {
    return staticSettings.map(staticItem => {
      const found = storedSettings.find(stored => stored.codigo_alteracao === staticItem.codigo_alteracao)
      const value = found?.value || 0

      return {
        ...staticItem,
        value,
        isActive: value > 0 && value <= staticItem.maxStage,
        nome_select: found?.nome_select || null,
      }
    })
  }, [])

  // Função para carregar as configurações do usuário
  const loadSettings = useCallback(async () => {
    setLoading('accessibility', false)

    try {
      let storedSettings = []

      if (idCliente) {
        // Carrega as configurações do banco de dados para o cliente logado
        storedSettings = await getDataByIdMany('clients_visualconfiguration', 'fk_id_cliente_id', extra_infos.user_profile, true)
      } else {
        // Carrega as configurações do localStorage para o usuário anônimo
        storedSettings = getLocalStorage('userSettings') || []
      }
      // Cria as configurações finais combinando as estáticas e as armazenadas
      const finalSettings = createUserSettings(staticSettings, storedSettings)
      setUserSettings(finalSettings)

      if (!idCliente) {
        setLocalStorage('userSettings', finalSettings)
      }

    } catch (error) {
      console.error("Erro ao carregar configurações:", error)
    } finally {
      setLoading('accessibility', false)
    }
  }, [idCliente])

  // Função para desativar configurações exclusivas
  const updateExclusives = useCallback(async (codigo_alteracao, configuracoesCliente) => {
    const exclusiveSettings = exclusives[codigo_alteracao]
    if (!exclusiveSettings) return

    for (const exclusiveSetting of exclusiveSettings) {
      const configExclusiva = configuracoesCliente.find(config => config.codigo_alteracao === exclusiveSetting)

      if (configExclusiva && (configExclusiva.value > 0 || configExclusiva.nome_select !== null)) {
        await updateData('clients_visualconfiguration', 'id', configExclusiva.id, {
          value: 0,
          nome_select: null,
        })
      }
    }
  }, [])

  // Atualiza configuração para usuário logado
  const updateSettingLogged = useCallback(async (setting, selectedOption) => {
    console.log('=======================SET==================');
    console.log(setting);

    console.log('=======================select==================');
    console.log(selectedOption);
    
    
    const codigo_alteracao = setting.codigo_alteracao
    const maxStageOption = setting.maxStage

    // Buscar configurações atuais do cliente
    const configuracoesCliente = await getDataByIdMany('clients_visualconfiguration', 'fk_id_cliente_id', idCliente)
    const configExistente = configuracoesCliente.find(config => config.codigo_alteracao === codigo_alteracao)

    // Calcular novo valor
    const novoValor = configExistente && configExistente.value >= maxStageOption
      ? 0
      : (configExistente ? configExistente.value + 1 : 1)

    try {
      if (configExistente) {
        // Atualizar configuração existente
        await updateData('clients_visualconfiguration', 'id', configExistente.id, {
          value: novoValor,
          nome_select: selectedOption,
        })
      } else {
        const configuration = {
          codigo_alteracao: codigo_alteracao,
          fk_id_cliente: idCliente,
          value: novoValor,
          nome_select: selectedOption,
        }

        // Criar nova configuração
        await createVisualConfig(configuration)
      }

      // Desativar configurações exclusivas
      await updateExclusives(codigo_alteracao, configuracoesCliente)

    } catch (error) {
      console.error('Erro ao atualizar configuração:', error)
      throw error
    }
  }, [idCliente, updateExclusives])

  // Atualiza o localstorage no caso de usuário não esteja logado
  const updateSettingAnon = useCallback((setting, selectedOption) => {
    const codigo_alteracao = setting.codigo_alteracao
    const maxStageOption = setting.maxStage

    const configuracoesCliente = getLocalStorage('userSettings') || []
    const configExistente = configuracoesCliente.find(config => config.codigo_alteracao === codigo_alteracao)

    // Calcular novo valor
    const novoValor = configExistente?.value >= maxStageOption ? 0 : (configExistente?.value || 0) + 1

    // Atualizar ou adicionar configuração atual
    if (configExistente) {
      configExistente.value = novoValor
      configExistente.nome_select = selectedOption
    } else {
      configuracoesCliente.push({
        codigo_alteracao,
        value: novoValor,
        nome_select: selectedOption
      })
    }

    // Desativar configurações exclusivas
    const exclusivas = exclusives[codigo_alteracao] || []
    exclusivas.forEach(exclusiveCode => {
      const config = configuracoesCliente.find(config => config.codigo_alteracao === exclusiveCode)
      if (config) {
        config.value = 0
        config.nome_select = null
      }
    })

    // Salvar no localStorage
    setLocalStorage('userSettings', configuracoesCliente)

    // Atualizar estado
    const finalSettings = createUserSettings(staticSettings, configuracoesCliente)
    setUserSettings(finalSettings)
  }, [createUserSettings])

  //Gerencia a atualização de configurações
  const updateSetting = useCallback(async (setting, selectedOption) => {
    try {
      if (idCliente) {
        await updateSettingLogged(setting, selectedOption)
        // Recarregar configurações após atualizar
        loadSettings()
      } else {
        updateSettingAnon(setting, selectedOption)
      }
    } catch (error) {
      console.error("Erro ao atualizar configurações:", error)
    }
  }, [idCliente, updateSettingLogged, updateSettingAnon, loadSettings])

  // Calcula os filtros ativos
  const calculateActiveFilters = useCallback(() => {
    if (userSettings.length === 0) return null

    const groupFiltersIds = ['invertColors', 'highSaturation', 'lowSaturation', 'monochrome', 'colorBlindness']

    const activeFilter = userSettings
      .filter(setting =>
        groupFiltersIds.includes(setting.codigo_alteracao) &&
        (setting.value !== 0 || setting.nome_select !== null)
      )
      .map(setting =>
        setting.codigo_alteracao === 'colorBlindness'
          ? setting.nome_select
          : setting.codigo_alteracao
      )

    return activeFilter.length > 0 ? activeFilter[0] : null
  }, [userSettings])

  // Carrega as configurações ao montar o componente
  useEffect(() => {
    loadSettings()
  }, [loadSettings])

  // Atualiza as configurações ativas sempre que userSettings mudar
  useEffect(() => {
    if (userSettings.length === 0) return

    // Criar um mapa das configurações
    const settingsMap = {}
    userSettings.forEach(setting => {
      settingsMap[setting.codigo_alteracao] = setting
    })

    // Função para calcular escala
    const getScale = (value, multiplier) => {
      if (value === 0) return 1
      return 1 + (multiplier * value)
    }

    // Aplicar escalas de leitura
    setPropertyOfRoot('--font-scale', getScale(settingsMap.textSize?.value || 0, 0.2))
    setPropertyOfRoot('--tracking-scale', getScale(settingsMap.letterSpacing?.value || 0, 3))
    setPropertyOfRoot('--leading-scale', getScale(settingsMap.lineHeight?.value || 0, 0.2))

    const html = document.documentElement

    // Aplicar atributos de acessibilidade
    if (settingsMap.highlightLinks?.value !== 0) {
      html.setAttribute('data-highlightLinks', 'on')
    } else {
      html.removeAttribute('data-highlightLinks')
    }

    // Aplicar atributos de acessibilidade
    if (settingsMap.largeCursor?.value !== 0) {
      html.setAttribute('data-large-cursor', 'on')
    } else {
      html.removeAttribute('data-large-cursor')
    }

    // Aplicar atributos de fonte para dislexia
    if (settingsMap.dyslexiaFont?.value !== 0) {
      html.setAttribute('data-font', 'open-dyslexic')
    } else {
      html.removeAttribute('data-font')
    }

    // Aplicar temas de contraste
    if (settingsMap.highContrastDark?.value !== 0) {
      html.setAttribute('data-theme', 'high-contrast-dark')
    } else if (settingsMap.highContrastLight?.value !== 0) {
      html.setAttribute('data-theme', 'high-contrast-light')  
    } else {
      html.removeAttribute('data-theme')
    }

    // Aplicar cursor grande
    if (settingsMap.largeCursor?.value !== 0) {
      html.classList.add('large-cursor')
    } else {
      html.classList.remove('large-cursor')
    }

    // Atualizar estados locais
    setFocusReading(settingsMap.focusReading?.value !== 0)
    setReadingGuide(settingsMap.readingGuide?.value !== 0)
    setHighContrastDark(settingsMap.highContrastDark?.value !== 0)
    setHighContrastLight(settingsMap.highContrastLight?.value !== 0)
    
    // Atualizar filtros ativos
    html.setAttribute('data-filter', calculateActiveFilters() ) 
    
  }, [userSettings, calculateActiveFilters])
  



  return (
    <AccessibilityContext.Provider value={{
      highContrastDark, highContrastLight,
      focusReading, readingGuide,
      largeCursorOn, setLargeCursorOn,
      updateSetting,
      activeFilters,
      userSettings,
      sidebarActive, setSidebarActive,
      toggleRef,
      idCliente,
    }}>
      {children}
    </AccessibilityContext.Provider>
  )
}

export const useAccessibilityContext = () => {
  const context = useContext(AccessibilityContext)
  if (!context) {
    throw new Error('useAccessibilityContext deve ser usado dentro do AccessibilityContextProvider')
  }
  return context
}