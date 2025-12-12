import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'


export default function ModalWarning({ isOpen, onClose }) {
    const router = useRouter()
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    <motion.div
                        className="relative bg-white px-6 py-4 rounded-lg border-[#E4E6EC] flex flex-col items-end gap-5 w-[40%]"
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 100, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {/* Botão de fechar (X) */}
                        <button
                            onClick={onClose}
                            className="text-gray-500 hover:text-gray-700 transition bg-transparent cursor-pointer"
                            aria-label="Fechar modal"
                        >
                           <img src="/icons/x-cinza.svg" alt="" />
                        </button>
                        <div className="flex flex-col justify-center items-center text-center w-full gap-5">

                            <p className="text-xl font-medium text-azul-principal-950">
                                Você precisa acessar sua conta para prosseguir!
                            </p>
                            <button
                                onClick={() => router.push('/clientes/login')}
                                className="bg-roxo-principal-600 px-4 py-2  text-white rounded-lg hover:bg-blue-600 transition"
                            >
                                acessar conta
                            </button>
                            <button
                                onClick={() => router.push('/clientes/cadastro')}
                                className="bg-roxo-principal-600 px-4 py-2  text-white rounded-lg hover:bg-blue-600 transition"
                            >
                                criar uma nova
                            </button>
                        </div>

                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
