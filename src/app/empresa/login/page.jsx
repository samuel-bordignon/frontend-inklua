"use client"

import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"
import { setLocalStorage } from "@/utils/storage"
import { loginEmpresa } from "@/services/empresa"
import { useRouter } from 'next/navigation'
import { useAuthContext } from "@/contexts/AuthContext"

const schema = z.object({
    cnpj: z.string().min(18, "CNPJ muito curto"),
    senha: z.string().min(6, "A senha deve ter pelo menos 6 caracteres"),
})

function Page() {
    function formatarCnpj(value) {
        const numeros = value.replace(/\D/g, '').slice(0, 14);

        return numeros
            .replace(/^(\d{2})(\d)/, '$1.$2')
            .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
            .replace(/\.(\d{3})(\d)/, '.$1/$2')
            .replace(/(\d{4})(\d)/, '$1-$2');
    }

    const { setIdEmpresa } = useAuthContext()
    const router = useRouter()
    const {
        register,
        handleSubmit,
        setError,
        setValue,
        watch,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(schema),
    })

    const onSubmit = async (data) => {
        const res = await loginEmpresa(data)
        if (!res.success) {
            setError("cnpj", {
                type: "manual",
                message: res.error,
            });
            return;
        }
        console.log("Login realizado com sucesso:", res.data.empresa)
        setLocalStorage("empresa_token", res.data.token)
        setLocalStorage("id_empresa", res.data.empresa.id_empresa)
        setIdEmpresa(res.data.empresa.id_empresa)
        router.push("/empresa")
    }


    return (
        <div className="bg-laranja-principal-500 h-screen flex font-principal">
            <div className="bg-[#F9FAFC] w-1/2 flex flex-col items-center p-6">
                <Link href="/clientes" className="w-full flex justify-start items-center">
                    <img
                        src="/icons/out_icon.svg"
                        alt="Ícone de saída"
                        className="h-8 2xl:h-7 cursor-pointer"
                        width={30}
                        height={32} />
                </Link>

                <form onSubmit={handleSubmit(onSubmit)} className="w-6/10 flex flex-col gap-10 2xl:gap-24 my-auto">
                    <div>
                        <div className="flex justify-start items-center">
                            <h1 className='font-semibold text-roxo-principal-600 text-5xl 2xl:text-6xl font-principal flex-nowrap'>
                                É bom te ver Novamente
                            </h1>
                        </div>
                        <p className='font-principal font-medium text-[16px]'>
                            Seu lugar está reservado
                        </p>
                    </div>

                    <div className="flex flex-col gap-2">
                        <div className="container-input">
                            <label htmlFor="cnpj" className='label-crud'>CNPJ</label>
                            <input id="cnpj" type="text" className='input-crud'
                                placeholder="00.000.000/0001-00" {...register("cnpj")}
                                value={watch("cnpj") || ""}
                                onChange={(e) => {
                                    const somenteNumeros = e.target.value.replace(/\D/g, '').slice(0, 14);
                                    const formatado = formatarCnpj(somenteNumeros);
                                    setValue("cnpj", formatado);
                                }}
                            />
                        </div>

                        <div className="container-input">
                            <label htmlFor="senha" className='label-crud'>Senha</label>
                            <input id="senha" type="password" className='input-crud' placeholder="digite sua senha ( 6 caracteres )" {...register("senha")} />
                        </div>
                        {errors.cnpj && <span className="text-red-500 text-sm">{errors.cnpj.message}</span>}
                        {errors.senha && <span className="text-red-500 text-sm">{errors.senha.message}</span>}
                        <div className="flex flex-col justify-center items-center gap-3 mt-5">
                            <button type="submit" className='btn-crud'>
                                Continuar
                            </button>
                            <Link href="/empresa/cadastro" className="text-roxo-principal-600 font-semibold text-sm cursor-pointer">
                                Não possui uma conta?
                            </Link>
                        </div>
                    </div>
                </form>
            </div>

            <div className="flex flex-col justify-start items-center px-6 py-11 gap-16 w-1/2">
                <div className="w-full flex justify-end">
                    <img
                        src="/icons/logo-icon-roxo.svg"
                        alt="Logo"
                        className='h-6'
                        width={120}
                        height={0}
                    />
                </div>
                <div className="flex-grow">
                    <img
                        src="/mulher-vazado.svg"
                        alt="Imagem de mulher"
                        className='w-full'
                        width={400}
                        height={20}
                    />
                </div>
            </div>
        </div>
    )
}

export default Page
