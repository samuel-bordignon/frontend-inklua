'use client';

import React, { useState, useEffect } from 'react';

export default function DefiAcesEmpresa({ editMode }) {
    const [mostrarAcessibilidades, setMostrarAcessibilidades] = useState(false);
    const [busca, setBusca] = useState('');
    const [selecionados, setSelecionados] = useState([]);

    useEffect(() => {
        const dadosSalvos = localStorage.getItem('clientesProvisor');
        if (dadosSalvos) {
            setProfile(JSON.parse(dadosSalvos));
        }
    }, []);

    const [profile, setProfile] = useState({
        acessibilidades: [],
        deficiencias: [],
        descricaoOutra: '',
    });

    const opcoes = [
        { label: "Intérprete de Libras", icon: "/icons/cadastroP3/libras.svg" },
        { label: "Vaga para cadeirante", icon: "/icons/cadastroP3/vagaCadeirante.svg" },
        { label: "Banheiro acessível", icon: "/icons/cadastroP3/banheiroAcessivel.svg" },
        { label: "Rampa de acesso", icon: "/icons/cadastroP3/rampaAcesso.svg" },
        { label: "Audiodescrição", icon: "/icons/cadastroP3/audiodescricao.svg" },
        { label: "Legenda em tempo real", icon: "/icons/cadastroP3/legendaTempoReal.svg" },
        { label: "Assento reservado", icon: "/icons/cadastroP3/assentoReservado.svg" },
        { label: "Material em braille", icon: "/icons/cadastroP3/materialBraille.svg" },
        { label: "Ambiente sensorial adaptado", icon: "/icons/cadastroP3/ambienteSensorial.svg" },
        { label: "Acompanhante permitido", icon: "/icons/cadastroP3/acompanhantePermitido.svg" },
        { label: "Outra", icon: "/icons/cadastroP3/outra.svg" },
        { label: "Prefiro não comentar", icon: "/icons/cadastroP3/naoComentar.svg" }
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
            acessibilidades: selecionados,
        };
        setProfile(novoProfile);
        localStorage.setItem('clientesProvisor', JSON.stringify(novoProfile));

        setMostrarAcessibilidades(false);
        setSelecionados([]);
        setBusca('');
    };

    const limparAcessibilidades = () => {
        setSelecionados([]);
        setBusca('');
    };
    return (
        <div>
            <div className="flex gap-80 align-top">
                <div className="flex gap-4 items-center mb-8">
                    <div className="mt-4 min-h-60 min-w-80 border p-4 rounded-xl">
                        <h5 className="text-lg font-semibold mb-2">Acessibilidades que desejo encontrar:</h5>
                        {profile.acessibilidades.length > 0 ? (
                            <ul className="list-disc list-inside text-gray-700">
                                {profile.acessibilidades.map((item, index) => (
                                    <p className="w-full p-1 text-center border border-cinza-principal-300 rounded-2xl" key={index}>{item}</p>
                                ))}
                            </ul>
                        ) : (
                            <p className="w-full p-1 border text-center border-cinza-principal-300 rounded-2xl">Nenhuma acessibilidade selecionada.</p>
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
                                .filter((op) => op.label.toLowerCase().includes(busca.toLowerCase()))
                                .map((op) => (
                                    <div
                                        key={op.label}
                                        className={`flex items-center p-2 border rounded-md cursor-pointer ${selecionados.includes(op.label) ? "bg-roxo-principal-100" : ""}`}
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
        </div>
    );
}
