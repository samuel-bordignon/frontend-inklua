'use client'

export default function SearchShortly() {

    return (
        <div className="w-full h-screen flex flex-col items-center justify-center space-y-[6vh]">
            <div className="relative w-[10vw] h-[10vw] rounded-full bg-roxo-principal-600/30 flex items-center justify-center">
                <img className="w-[50%] h-[50%]" src="/icons/search.svg" alt="Buscar" />
            </div>
            <div className="text-center space-y-[1.5vh]">
                <h1 className="font-semibold text-[1.5vw] text-azul-principal-950">Novidades em breve!</h1>
                <p className="w-[40vw] text-[1vw]">
                    Tenha calma! Nossa página de pesquisa está sendo desenvolvida.
                </p>
            </div>
        </div>

    )

}