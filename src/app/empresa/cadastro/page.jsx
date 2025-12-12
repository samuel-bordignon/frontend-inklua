"use client"

import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from 'next/navigation'
import { getLocalStorage, setLocalStorage } from "@/utils/storage"
import Link from "next/link"
import { verifyEmailExist, verifyCnpjExist } from "@/services/empresa"
import { useAuthContext } from "@/contexts/AuthContext"
import toast from 'react-hot-toast'
import { createData, getDataByIdUnique } from '@/services/genericas'

function Page() {
  const router = useRouter()
  const { setIdEmpresa } = useAuthContext()

  function formatarCnpj(value) {
    const numeros = value.replace(/\D/g, '').slice(0, 14);
    return numeros
      .replace(/^(\d{2})(\d)/, '$1.$2')
      .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/\.(\d{3})(\d)/, '.$1/$2')
      .replace(/(\d{4})(\d)/, '$1-$2');
  }

  const storedEmpreLocal = getLocalStorage("empresasProvisor") || {}

  const schema = z.object({
    email: z.string().email("E-mail inválido"),
    nome: z.string().min(2, "Nome muito curto"),
    cnpj: z.string().min(18, "CNPJ muito curto"),
    senha: z.string().min(6, "A senha deve ter pelo menos 6 caracteres"),
    confirmarSenha: z.string(),
  }).refine((data) => data.senha === data.confirmarSenha, {
    path: ['confirmarSenha'],
    message: 'As senhas não coincidem',
  })

  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm({
    resolver: zodResolver(schema),
    defaultValues: storedEmpreLocal || {
      nome: "",
      cnpj: "",
      email: "",
      senha: "",
      confirmarSenha: "",
    },
  })

  const onSubmit = async (dadosDoFormulario) => {
    try {
      delete dadosDoFormulario.confirmarSenha;

      dadosDoFormulario.cnpj = dadosDoFormulario.cnpj.replace(/\D/g, '');

      const emailExists = await verifyEmailExist(dadosDoFormulario.email);
      const cnpjExists = await verifyCnpjExist(dadosDoFormulario.cnpj);
      if (emailExists && cnpjExists) {
        toast.error("E-mail é CNPJ já cadastrado");
        return;
      } else if (emailExists) {
        toast.error("E-mail já cadastrado");
        return;
      } else if (cnpjExists) {
        toast.error("CNPJ já cadastrado");
        return;
      }

      setLocalStorage("empresasProvisor", dadosDoFormulario);

      await createData('empresa', dadosDoFormulario);

      toast.success('Empresa criada com sucesso! Seja bem-vindo à Inklua');

      const empresaBack = await getDataByIdUnique('empresa', 'email', dadosDoFormulario.email);
      const idEmpresa = empresaBack.id_empresa;

      const res = await fetch("http://localhost:3001/empresa/gerar-token", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          id_empresa: idEmpresa,
          cnpj: dadosDoFormulario.cnpj
        })
      });

      const result = await res.json();
      const token = result.token;

      setLocalStorage('empresa_token', token);
      setLocalStorage('id_empresa', idEmpresa);
      setIdEmpresa(idEmpresa);
      localStorage.removeItem('empresasProvisor');
      router.push('/empresa');
    } catch (error) {
      toast.error('Erro ao criar empresa!');
      console.error(error);
    }
  };




  return (
    <div className="bg-laranja-principal-500 h-screen flex font-principal">
      <div className="bg-[#F9FAFC] w-1/2 flex flex-col items-center p-6">
        <div className="w-full flex justify-start items-center">
          <img src="/icons/out_icon.svg" alt="Ícone de saída" className="h-6 2xl:h-7 cursor-pointer" />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="w-6/10 flex flex-col gap-10 2xl:gap-12 my-auto">
          <div>
            <div className="flex justify-start items-center">
              <h1 className="font-semibold text-roxo-principal-600 text-4xl 2xl:text-6xl font-principal">Cadastre-se</h1>
              <img src="/icons/ticket-vazado.svg" alt="Ícone de ticket" className="h-16" />
            </div>
            <p className="font-principal font-medium text-[14px] 2xl:text-[16px]">
              Junte-se à Inklua e faça a diferença!
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <div className="container-input">
              <label htmlFor="email" className="label-crud">E-mail</label>
              <input id="email" type="email" className="input-crud" placeholder="seunome@exemplo.com" {...register("email")} />
              {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="container-input">
                <label htmlFor="nome" className="label-crud">Nome da empresa</label>
                <input id="nome" type="text" className="input-crud" {...register("nome")} placeholder="Digite nome da empresa" />
                {errors.nome && <p className="text-red-500 text-sm">{errors.nome.message}</p>}
              </div>
              <div className="container-input">
                <label htmlFor="cnpj" className="label-crud">CNPJ</label>
                <input
                  id="cnpj" type="text" className="input-crud"
                  placeholder="Digite seu CNPJ"
                  value={watch("cnpj") || ""}
                  onChange={(e) => {
                    const somenteNumeros = e.target.value.replace(/\D/g, '').slice(0, 14);
                    const formatado = formatarCnpj(somenteNumeros);
                    setValue("cnpj", formatado);
                  }}
                />
                {errors.cnpj && <p className="text-red-500 text-sm">{errors.cnpj.message}</p>}
              </div>
            </div>

            <div className="container-input">
              <label htmlFor="senha" className="label-crud">Senha</label>
              <input id="senha" type="password" className="input-crud" placeholder="Crie uma senha" {...register("senha")} />
              {errors.senha && <p className="text-red-500 text-sm">{errors.senha.message}</p>}
            </div>

            <div className="container-input">
              <label htmlFor="confirmarSenha" className="label-crud">Confirmar Senha</label>
              <input id="confirmarSenha" type="password" className="input-crud" placeholder="Repita a senha" {...register("confirmarSenha")} />
              {errors.confirmarSenha && <p className="text-red-500 text-sm">{errors.confirmarSenha.message}</p>}
            </div>

            <div className="flex flex-col justify-center items-center gap-3 mt-5">
              <button type="submit" className="btn-crud" aria-label="Continuar cadastro">
                Continuar
              </button>
              <Link href="/login" className="text-roxo-principal-600 font-semibold text-sm 2xl:text-base cursor-pointer">
                Já possui uma conta?
              </Link>
            </div>
          </div>
        </form>
      </div>

      <div className="flex flex-col justify-start items-center px-6 py-11 w-1/2">
        <div className="w-full h-1/16 flex justify-end">
          <img src="/icons/logo-icon-roxo.svg" alt="Logo" className="h-4 2xl:h-6" />
        </div>
        <div className="flex justify-center items-center w-4/5 h-15/16">
          <img src="/mulher-vazado.svg" alt="Imagem de mulher" className="w-full" />
        </div>
      </div>
    </div>
  )
}

export default Page
