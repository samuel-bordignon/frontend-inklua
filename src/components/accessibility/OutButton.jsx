import { useAccessibilityContext } from '@/contexts/AccessibilityContext'

export default function OutButton() {
  const { sidebarActive, setSidebarActive, highContrastLight } = useAccessibilityContext()
  return (
    <button className='bg-roxo-principal-500 w-8 h-8 rounded-full flex justify-center items-center cursor-pointer'
      onClick={() => setSidebarActive(!sidebarActive)}
    >
      <img src={`${highContrastLight ? "/icons/x-azul.svg" : "/icons/x.svg"}`} alt="" className='h-3' />
    </button>
  )
}
