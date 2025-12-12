//DADOS ESTÁTICOS - NÃO VÃO PARA O BANCO
import { Eye, Ear, Accessibility, MessageSquare, Brain } from "lucide-react"

export const staticSettings = [
    {
        title: 'Tamanho do Texto',
        codigo_alteracao: 'textSize',
        icon: 'TamanhoTexto.svg',
        iconInvert: 'TamanhoTextoBranco.svg',
        maxStage: 3,
        options: null,
        categoria: 'readSettings'
    },
    {
        title: 'Altura da Linha',
        codigo_alteracao: 'lineHeight',
        icon: 'AlturaLetra.svg',
        iconInvert: 'AlturaLetraBranco.svg',
        maxStage: 3,
        options: null,
        categoria: 'readSettings'
    },
    {
        title: 'Espaço entre Letras',
        codigo_alteracao: 'letterSpacing',
        icon: 'EspacamentoLetra.svg',
        iconInvert: 'EspacamentoLetraBranco.svg',
        maxStage: 3,
        options: null,
        categoria: 'readSettings'
    },
    {
        title: 'Fonte para Dislexia',
        codigo_alteracao: 'dyslexiaFont',
        icon: 'FonteDislexa.svg',
        iconInvert: 'FonteDislexaBranco.svg',
        maxStage: 1,
        options: null,
        categoria: 'readSettings'
    },
    {
        title: 'Inverter Cores',
        codigo_alteracao: 'invertColors',
        icon: 'InverteCores.svg',
        iconInvert: 'InverteCoresBranco.svg',
        maxStage: 1,
        options: null,
        categoria: 'colorsSettings'
    },
    {
        title: 'Alta Saturação',
        codigo_alteracao: 'highSaturation',
        icon: 'AltaSaturacao.svg',
        iconInvert: 'AltaSaturacaoBranco.svg',
        maxStage: 1,
        options: null,
        categoria: 'colorsSettings'
    },
    {
        title: 'Baixa Saturação',
        codigo_alteracao: 'lowSaturation',
        icon: 'BaixaSaturacao.svg',
        iconInvert: 'BaixaSaturacaoBranco.svg',
        maxStage: 1,
        options: null,
        categoria: 'colorsSettings'
    },
    {
        title: 'Alto Contraste Escuro',
        codigo_alteracao: 'highContrastDark',
        icon: 'ContrasteEscuro.svg',
        iconInvert: 'ContrasteEscuroBranco.svg',
        maxStage: 1,
        options: null,
        categoria: 'colorsSettings'
    },
    {
        title: 'Alto Contraste Claro',
        codigo_alteracao: 'highContrastLight',
        icon: 'ContrasteClaro.svg',
        iconInvert: 'ContrasteClaroBranco.svg',
        maxStage: 1,
        options: null,
        categoria: 'colorsSettings'
    },
    {
        title: 'Monocromático',
        codigo_alteracao: 'monochrome',
        icon: 'Monocromatico.svg',
        iconInvert: 'MonocromaticoBranco.svg',
        maxStage: 1,
        options: null,
        categoria: 'colorsSettings'
    },
    {
        title: "Filtros para Daltonismo",
        codigo_alteracao: "colorBlindness",
        icon: null,
        iconInvert: null,
        maxStage: null,
        categoria: 'colorsSettings',
        options: [
            { label: "Nenhum", value: null },
            { label: "Protanopia", value: "protanopia" },
            { label: "Deuteranopia", value: "deuteranopia" },
            { label: "Tritanopia", value: "tritanopia" }
        ]
    },
    {
        title: 'Cursor Grande',
        codigo_alteracao: 'largeCursor',
        icon: 'CursorGrande.svg',
        iconInvert: 'CursorGrandeBranco.svg',
        maxStage: 1,
        options: null,
        categoria: 'navSettings'

    },
    {
        title: 'Links Destacados',
        codigo_alteracao: 'highlightLinks',
        icon: 'LinksDestaque.svg',
        iconInvert: 'LinksDestaqueBranco.svg',
        maxStage: 1,
        options: null,
        categoria: 'navSettings'

    },
    {
        title: 'Leitura em Foco',
        codigo_alteracao: 'focusReading',
        icon: 'LeituraFoco.svg',
        iconInvert: 'LeituraFocoBranco.svg',
        maxStage: 1,
        options: null,
        categoria: 'readSettings'

    },
    {
        title: 'Guia de Leitura',
        codigo_alteracao: 'readingGuide',
        icon: 'GuiaLeitura.svg',
        iconInvert: 'GuiaLeituraBranco.svg',
        maxStage: 1,
        options: null,
        categoria: 'readSettings'

    },

]

// Definição das configurações opostas
export const exclusives = {
    lowSaturation: ['highSaturation', 'invertColors', 'highContrastDark', 'highContrastLight', 'monochrome','colorBlindness'],
    highSaturation: ['invertColors', 'highContrastDark', 'lowSaturation', 'highContrastLight', 'monochrome','colorBlindness'],
    highContrastLight: ['invertColors', 'highSaturation', 'highContrastDark', 'lowSaturation', 'monochrome','colorBlindness'],
    highContrastDark: ['invertColors', 'highSaturation', 'lowSaturation', 'highContrastLight', 'monochrome','colorBlindness'],
    monochrome: ['invertColors', 'highSaturation', 'highContrastDark', 'lowSaturation', 'highContrastLight','colorBlindness'],
    invertColors: ['highSaturation', 'highContrastDark', 'lowSaturation', 'highContrastLight', 'monochrome','colorBlindness'],
    colorBlindness: ['highSaturation', 'highContrastDark', 'lowSaturation', 'highContrastLight', 'monochrome', 'invertColors'],
}

export const modalOptions = [
    { title: 'Minha conta', icon: '/icons/userModal.svg', path: '/clientes/perfil', invertIcon: '/icons/userModalBranco.svg', alt: "Tela de perfil", },
    { title: 'Meus ingressos', icon: '/icons/ticketModal.svg', path: '/clientes/perfil/ingressos', invertIcon: '/icons/ticketModalBranco.svg', alt: "Tela de ingressos", },
    { title: 'Sair da conta', icon: '/icons/outModal.svg', path: '/clientes', invertIcon: '/icons/outModalBranco.svg', alt: "Sair da conta", }
]

const assetsAcess = {
    AUDITIVA: {
      icon: Ear,
      label: "Auditiva",
      class: "bg-blue-50 border-blue-200 text-blue-800 text-blue-600",
      corIcon: "text-blue-600",
    },
    VISUAL: {
      icon: Eye,
      label: "Visual",
      class: "bg-green-50 border-green-200 text-green-800 text-green-600",
      corIcon: "text-green-600",
    },
    FISICA: {
      icon: Accessibility,
      label: "Física",
      class: "bg-red-50 border-red-200 text-red-800 text-red-600",
      corIcon: "text-red-700",
    },
    COMUNICATIVA: {
      class: "bg-purple-50  text-purple-700 border-purple-200!",
      label: "Comunicativa",
      icon: MessageSquare,
      corIcon: "text-purple-500",
    },
    COGNITIVA: {
      icon: Brain,
      label: "Cognitiva",
      class: "bg-orange-50 border-orange-200 text-orange-500",
      corIcon: "text-orange-400",
    },
  }