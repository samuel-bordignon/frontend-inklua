'use client';

import React, { useState, useEffect } from 'react';
import { getLocalStorage } from "@/utils/storage";
import { getDataByIdMany, getDataByIdUnique } from "@/services/genericas";
import { getAcessibilidadesClientes } from '@/services/clientes';

export default function DefiAces({ editMode, deficSelecionadas, setDeficSelecionadas, acessSelecionadas,
    setAcessSelecionadas }) {
    const [mostrarAcessibilidades, setMostrarAcessibilidades] = useState(false);
    const [mostrarDeficiencias, setMostrarDeficiencias] = useState(false);
    const [busca, setBusca] = useState('');
    const [selecionados, setSelecionados] = useState([]);

    useEffect(() => {
        const buscaCliente = async () => {
            const id_cliente = getLocalStorage('id_cliente');
            const defData = await getDataByIdUnique('tipo_deficiencia', 'fk_id_cliente', id_cliente);
            const acessData = await getAcessibilidadesClientes(id_cliente)

            console.log("Acessibilidade retornada:", acessData);
            console.log("Deficiências retornadas:", defData);


            setDeficSelecionadas(defData || {});
            setAcessSelecionadas(acessData || [])
        };
        buscaCliente();
    }, []);

    const [profile, setProfile] = useState({});

    const opcoesD = [
        { fisica: false, label: "Física", icon: "/icons/cadastroP2/cadeirante.svg" },
        { auditiva: false, label: "Auditiva", icon: "/icons/cadastroP2/Auditiva.svg" },
        { visual: false, label: "Visual", icon: "/icons/cadastroP2/Visual.svg" },
        { mudez: false, label: "Mudez", icon: "/icons/cadastroP2/Mudez.svg" },
        { label: "Outra" },
        { label: "Prefiro não comentar" },
    ];

    const opcoes = [
        { nome: "Intérprete de Libras", categoria: "AUDITIVA", ativo: false },
        { nome: "Legenda em tempo real", categoria: "AUDITIVA", ativo: false },
        { nome: "Audiodescrição", categoria: "VISUAL", ativo: false },
        { nome: "Elevador de acesso", categoria: "MOTORA", ativo: false },
        { nome: "Rampas de acesso", categoria: "MOTORA", ativo: false },
        { nome: "Banheiro adaptado", categoria: "MOTORA", ativo: false },
        { nome: "Cão-guia permitido", categoria: "VISUAL", ativo: false },
        { nome: "Mapas táteis", categoria: "VISUAL", ativo: false },
        { nome: "Sinalização em Braille", categoria: "VISUAL", ativo: false },
        { nome: "Estacionamento reservado", categoria: "MOTORA", ativo: false },
        { nome: "Assento prioritário", categoria: "MOTORA", ativo: false },
        { nome: "Atendimento prioritário", categoria: "MOTORA", ativo: false },
        { nome: "Cardápio em Braille", categoria: "VISUAL", ativo: false },
        { nome: "Vídeo com Libras", categoria: "AUDITIVA", ativo: false },
        { nome: "Piso tátil", categoria: "VISUAL", ativo: false },
        { nome: "Entrada sem degraus", categoria: "MOTORA", ativo: false },
        { nome: "Guia para baixa visão", categoria: "VISUAL", ativo: false },
        { nome: "Sistema de indução magnética", categoria: "AUDITIVA", ativo: false },
        { nome: "Sinalização visual", categoria: "AUDITIVA", ativo: false },
        { nome: "Informações em áudio", categoria: "VISUAL", ativo: false },
        { nome: "Acesso para cadeiras motorizadas", categoria: "MOTORA", ativo: false },
        { nome: "Alarme visual de emergência", categoria: "AUDITIVA", ativo: false },
        { nome: "Totem de atendimento acessível", categoria: "MOTORA", ativo: false },
        { nome: "Manual em leitura simples", categoria: "VISUAL", ativo: false },
        { nome: "Espaço reservado para cadeirantes", categoria: "MOTORA", ativo: false },
        { nome: "Área silenciosa", categoria: "AUDITIVA", ativo: false },
        { nome: "Tradução simultânea de Libras", categoria: "AUDITIVA", ativo: false },
        { nome: "Conteúdo acessível digitalmente", categoria: "VISUAL", ativo: false },
        { nome: "Letreiro eletrônico informativo", categoria: "AUDITIVA", ativo: false },
        { nome: "Acesso com acompanhante", categoria: "MOTORA", ativo: false },
        { nome: "Redução de ruídos", categoria: "AUDITIVA", ativo: false },
        { nome: "Controle remoto de portas", categoria: "MOTORA", ativo: false },
        { nome: "Plataforma elevatória", categoria: "MOTORA", ativo: false },
        { nome: "Guichê rebaixado", categoria: "MOTORA", ativo: false },
        { nome: "Orientação por aplicativo", categoria: "VISUAL", ativo: false },
        { nome: "Sinal sonoro para orientação", categoria: "VISUAL", ativo: false },
        { nome: "Sistema de alerta vibratório", categoria: "AUDITIVA", ativo: false },
        { nome: "Corredores largos", categoria: "MOTORA", ativo: false },
        { nome: "Atendimento por vídeo chamada em Libras", categoria: "AUDITIVA", ativo: false },
        { nome: "Guia de orientação acessível", categoria: "VISUAL", ativo: false },
        { nome: "Treinamento da equipe em acessibilidade", categoria: "MUDEZ", ativo: false },
        { nome: "Aplicativo com acessibilidade", categoria: "VISUAL", ativo: false },
        { nome: "Espaço para cão-guia", categoria: "VISUAL", ativo: false },
        { nome: "Informação em linguagem simples", categoria: "MUDEZ", ativo: false },
        { nome: "Controle de iluminação", categoria: "VISUAL", ativo: false },
        { nome: "Assentos com apoio lateral", categoria: "MOTORA", ativo: false },
        { nome: "Capacitação em primeiros socorros", categoria: "MUDEZ", ativo: false },
        { nome: "Monitor com leitura labial", categoria: "AUDITIVA", ativo: false },
        { nome: "Material impresso ampliado", categoria: "VISUAL", ativo: false },
        { nome: "Acesso externo por rampa", categoria: "MOTORA", ativo: false }
    ];

    const toggleSelecao = (item) => {
        setSelecionados((prevSelecionados) =>
            prevSelecionados.includes(item)
                ? prevSelecionados.filter((i) => i !== item)
                : [...prevSelecionados, item]
        );
    };

    const salvarAcessibilidades = () => {
        const novoProfile = {
            ...profile,
            tipo_acessibilidade: selecionados,
        };
        setProfile(novoProfile);
        localStorage.setItem('id_cliente', JSON.stringify(novoProfile));

        setMostrarAcessibilidades(false);
        setSelecionados([]);
        setBusca('');
    };

    const limparAcessibilidades = () => {
        setSelecionados([]);
        setBusca('');
    };

    const salvarDeficiencias = () => {
        const novoProfile = {
            ...profile,
            tipo_deficiencia: selecionados,
        };
        setProfile(novoProfile);
        localStorage.setItem('id_cliente', JSON.stringify(novoProfile));

        setMostrarDeficiencias(false);
        setSelecionados([]);
        setBusca('');
    };

    const limparDeficiencias = () => {
        setSelecionados([]);
        setBusca('');
    };

    return (
        <div>
            <div className="flex gap-20">
                <div className="flex gap-4 items-center mb-8">
                    <div className="mt-4 min-h-60 min-w-80 border p-4 rounded-xl">
                        <h5 className="text-lg font-semibold mb-2 h-8 border-b-1">Acessibilidades que desejo encontrar:</h5>
                        <div className="flex gap-4">
                        </div>
                        {acessSelecionadas.length > 0 && (
                            <div className="grid grid-cols-5 gap-5">
                                {acessSelecionadas.map((acessibilidade, index) => (
                                    <p key={index}
                                        className="w-full flex justify-center items-center p-1 border text-center border-cinza-principal-300 rounded-2xl"
                                    >
                                        {acessibilidade.nome} / Categoria-{acessibilidade.categoria}
                                    </p>
                                ))}
                            </div>
                        )}
                    </div>
                    {editMode && (
                        <button
                            onClick={() => setMostrarAcessibilidades(!mostrarAcessibilidades)}
                            className="w-10 h-10 ml-3 flex items-center justify-center bg-roxo-principal-600 text-white rounded-full text-xl"
                        >
                            +
                        </button>
                    )}
                </div>

                <div className="flex gap-4 items-center mb-8">
                    <div className="mt-4 min-h-60 min-w-80 border p-4 rounded-xl">
                        <h5 className="text-lg font-semibold mb-2 border-b-1 h-8">Minha deficiência:</h5>
                        {deficSelecionadas && typeof deficSelecionadas === 'object' ? (
                            Object.entries(deficSelecionadas)
                                .filter(([_, value]) => value === true)
                                .length > 0 ? (
                                <ul className="list-disc list-inside text-gray-700">
                                    {Object.entries(deficSelecionadas)
                                        .filter(([_, value]) => value === true)
                                        .map(([key]) => (
                                            <p className="w-full p-1 border text-center border-cinza-principal-300 rounded-2xl" key={key}>
                                                {key.charAt(0).toUpperCase() + key.slice(1)}
                                            </p>
                                        ))}
                                </ul>
                            ) : (
                                <p className="w-full p-1 border text-center border-cinza-principal-300 rounded-2xl">
                                    Nenhuma deficiência marcada.
                                </p>
                            )
                        ) : (
                            <p className="w-full p-1 border text-center border-cinza-principal-300 rounded-2xl">
                                Nenhuma informação de deficiência encontrada.
                            </p>
                        )}

                    </div>

                    {editMode && (
                        <button
                            onClick={() => setMostrarDeficiencias(!mostrarDeficiencias)}
                            className="w-10 h-10 ml-3 flex items-center justify-center bg-roxo-principal-600 text-white rounded-full text-xl"
                        >
                            +
                        </button>
                    )}
                </div>
            </div>

            {mostrarAcessibilidades && (
                <div className="relative">
                    <div className="bg-gray-100 border p-6 rounded-xl shadow-lg">
                        <div className="mb-4">
                            <input
                                type="text"
                                placeholder="Pesquisar"
                                value={busca}
                                onChange={(e) => setBusca(e.target.value)}
                                className="w-full pl-4 pr-4 py-2 border rounded-md"
                            />
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            {opcoes
                                .filter((op) => op.nome.toLowerCase().includes(busca.toLowerCase()))
                                .map((op) => (
                                    <div
                                        key={op.label}
                                        className={`flex items-center p-2 border rounded-md cursor-pointer ${selecionados.includes(op.label) ? "bg-roxo-principal-100" : ""}`}
                                        onClick={() => toggleSelecao(op.label)}
                                    >
                                        <span>{op.nome}</span>
                                    </div>
                                ))}
                        </div>
                        {selecionados.includes("Outra") && (
                            <div className="mt-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Descreva a acessibilidade "Outra":
                                </label>
                                <input
                                    type="text"
                                    value={profile.descricaoOutra}
                                    onChange={(e) =>
                                        setProfile((prev) => ({ ...prev, descricaoOutra: e.target.value }))
                                    }
                                    className="w-full border rounded-md p-2"
                                />
                            </div>
                        )}
                        <div className="mt-6 flex gap-4">
                            <button onClick={salvarAcessibilidades} className="bg-green-600 text-white px-4 py-2 rounded">
                                Salvar
                            </button>
                            <button onClick={limparAcessibilidades} className="bg-red-500 text-white px-4 py-2 rounded">
                                Limpar
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {mostrarDeficiencias && (
                <div className="relative">
                    <div className="bg-gray-100 border p-6 rounded-xl shadow-lg">
                        <div className="mb-4">
                            <input
                                type="text"
                                placeholder="Pesquisar"
                                value={busca}
                                onChange={(e) => setBusca(e.target.value)}
                                className="w-full pl-4 pr-4 py-2 border rounded-md"
                            />
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            {opcoesD
                                .filter((op) => op.label.toLowerCase().includes(busca.toLowerCase()))
                                .map((op) => (
                                    <div
                                        key={op.label}
                                        className={`flex items-center p-2 border rounded-md cursor-pointer ${selecionados.includes(op.label) ? "bg-laranja-principal-100 text-laranja-principal-600 border-laranja-principal-500 border-2 transform" : ""}`}
                                        onClick={() => toggleSelecao(op.label)}
                                    >
                                        <img src={op.icon} alt={op.label} className="w-6 h-6 mr-2" />
                                        <span>{op.label}</span>
                                    </div>
                                ))}
                        </div>
                        {selecionados.includes("Outra") && (
                            <div className="mt-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Descreva a deficiência "Outra":
                                </label>
                                <input
                                    type="text"
                                    value={profile.descricaoOutra}
                                    onChange={(e) =>
                                        setProfile((prev) => ({ ...prev, descricaoOutra: e.target.value }))
                                    }
                                    className="w-full border rounded-md p-2"
                                />
                            </div>
                        )}
                        <div className="mt-6 flex gap-4">
                            <button onClick={salvarDeficiencias} className="bg-green-600 text-white px-4 py-2 rounded">
                                Salvar
                            </button>
                            <button onClick={limparDeficiencias} className="bg-red-500 text-white px-4 py-2 rounded">
                                Limpar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
