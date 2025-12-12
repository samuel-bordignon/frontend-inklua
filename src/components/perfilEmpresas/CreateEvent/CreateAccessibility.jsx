'use client'

import { getData } from "@/services/genericas";
import { useEffect, useState } from "react";

function CreateAccessibility() {

  const [Accessibility, setAcess] = useState([])
  const [acessSelected, setAcessSelected] = useState([])
  let selected = {index: -1, acessName: ''}

  useEffect(() => {

    (async function getAcess() {

      try {
        const req = await getData('tipo_acessibilidade');
        setAcess(req)
      } catch (error) {
        console.log('Não deu boa')
      }

    }());

  }, [])

  const AccessibilitySelect = () => {

    if(selected.index >= 0){

      const itemArr = acessSelected.find(item => item.ind === selected.index)

      if(itemArr){

        return;
      } 

      setAcessSelected([...acessSelected, {ind: selected.index}])
    }



    // onClick={() => {
    //           setSelected(index)
    //           setAcessSelected(() => selected != index && [...acessSelected, {ind: index}]); 
    //           const item = acessSelected.find(item => item.ind === index);
    //           index === item.ind && alert('Iguais');

    //           }

  }

  useEffect(() => {

    console.log(acessSelected)

  }, [acessSelected])


  return (
    <div className="">
      <div className="flex flex-col gap-4">
        <h1 className="text-[1.1vw] font-medium">Acessibilidades disponíveis</h1>
        <p className="text-[0.8vw] text-gray-700 ">Selecione as opções de acessibilidade disponíveis no seu evento. Isso ajudará pessoas com necessidades específicas a encontrar eventos adequados para elas.</p>
      </div>

      <div className="grid grid-cols-2 gap-[1vw]">

        {Accessibility.map((Acces, index) => (
          <button 
            key={index}
            onClick={() => {selected = {index: index, acessName: Acces.nome}; AccessibilitySelect()}}
            className={acessSelected[index] ? 'border border-roxo-principal-600 rounded-[0.5vw] bg-roxo-principal-600/15' : 'border border-cinza-principal-300 rounded-[0.5vw]' }
            title={Acces.descricao}
          >
            <div className="flex items-center text-start gap-3 py-[1.5vh] ml-[1.7vw]"> 
             <div className={acessSelected[index] ? "bg-roxo-principal-500/20 z-0 p-[1vw] rounded-[100vw]" : "bg-cinza-principal-300/15 z-0 p-[1vw] rounded-[100vw]"}> 
            <img className="w-[1.5vw]"  src="/icons/accessibility-azul.svg" alt="" />
            </div> 
            {Acces.nome}
            </div>
          </button>
        ))}

      </div>

    </div>
  )
}



export default CreateAccessibility
