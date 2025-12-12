import "./globals.css"
import VisualFilters from "@/components/accessibility/VisualFilters"
import CustomRootLayout from "@/components/CustomRootLayout"
import { Toaster } from "react-hot-toast"
import { UIProvider } from "@/contexts/UIContext"
import { AuthProvider } from "@/contexts/AuthContext"
import { ModalProvider } from "@/contexts/ModalContext"
import { getUserServer } from "@/lib/auth"
import { AccessibilityContextProvider } from "@/contexts/AccessibilityContext"

export const metadata = {
  title: "InkluaTicket",
  icons: {
    icon: "/favicon.ico",
    apple: "/favicon.ico",
  },
}

const toastOptions = {
  // Define o estilo padrão para todos os toasts
  style: {
    background: '#fff',      // fundo escuro
    color: '#051b44',           // texto branco
    fontWeight: 'bold',
    border: '1px solid #CDD1DB', // borda clara
    borderRadius: '10px',
    padding: '16px',
    fontSize: '16px',
  },
  error: {
    // estilo específico para erros
    iconTheme: {
      primary: 'red',
      secondary: '#fff',
    },
  },
  success: {
    // estilo específico para toasts de sucesso
    iconTheme: {
      primary: '#574cd5',
      secondary: '#fff',
    },
  },

}

export default async function RootLayout({ children }) {
  const user = await getUserServer()
  return (
    <html state="open" lang="pt-br" className="tracking-normal large-cursor transition-all duration-400 ease-in-out font-principal min-h-screen">
      <body>
        <UIProvider>
          <AuthProvider initialUser={user}>
            <ModalProvider>
              <AccessibilityContextProvider>
                <CustomRootLayout>
                  <VisualFilters />
                  {children}
                  <div role="status" aria-live="polite">
                    <Toaster
                      position="bottom-left"
                      toastOptions={toastOptions}
                    />
                  </div>
                </CustomRootLayout>
              </AccessibilityContextProvider>
            </ModalProvider>
          </AuthProvider>
        </UIProvider>
      </body>
    </html >
  )
}