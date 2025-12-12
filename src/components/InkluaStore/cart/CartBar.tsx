import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { ProductConfig } from '@/types/productConfig'
import React from 'react'
import { Cart } from './useCartItems'
import CartIten from './CartIten'
import { useStoreContext } from '@/contexts/StoreContext'
import toast from 'react-hot-toast'
type CartBarProps = {
  products: ProductConfig[]
  cart: Cart
}
export default function CartBar({ products, cart }: CartBarProps) {
  const cartBarProducts = products.filter(product => cart.some(cart => cart.name === product.name.replace(/\s+/g, "").toUpperCase()))
  const { cartDispatch } = useStoreContext()
  
  async function submitProduct(data: Cart) {
    console.log(data)
    try {
      await fetch("http://localhost:8000/productAPI/product/", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
        cache: 'no-cache'
      })
      toast.success("Parabéns! Pedido enviado com sucesso para central!")
      cartDispatch({type:"clearCart"})
    } catch (err) {
      console.log("erro ao enviar produto: ", err)
    }
  }

  return (
    <Accordion type="single" className="w-full" collapsible>
      <AccordionItem value="item-1" className="bg-gray-50">
        {/* Header */}
        <AccordionTrigger className="px-8 py-6 rounded-none border border-gray-200 font-inter shadow-ssm bg-white hover:no-underline focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-laranja-principal-500">
          <div className="flex flex-col text-left gap-[2px]">
            {/* Total */}
            <span className="flex items-center gap-1">
              <img src="/icons/inklua-coin.svg" alt="" className="h-6" />
              <p className="text-2xl font-bold text-gray-800">
                {`Total: 
                ${cartBarProducts.map(product => product.basePrice).reduce((acumulador, elementoAtual) => {
                  return acumulador + elementoAtual;
                }, 0)}`}
              </p>
            </span>
            <p className="text-base text-gray-600 font-normal">
              1 item adicionado
            </p>
          </div>
        </AccordionTrigger>

        {/* Conteúdo */}
        <AccordionContent className="flex flex-col justify-center items-center p-0 divide-y divide-gray-100">
          <div className="w-full flex flex-col gap-4 px-6 py-4">
            {cartBarProducts.map((product, index) => {
              return (
                <CartIten key={index} image={product.assets.preview2d} name={product.name} price={product.basePrice} id={product.id} />
              )
            })}
          </div>
          {/* Botão */}
          <div className="bg-white px-6 py-6 w-full">
            <button
              onClick={() => submitProduct(cart)}
              className="bg-laranja-principal-500 text-white rounded-xl w-full text-lg font-semibold py-3 cursor-pointer transition-colors hover:bg-laranja-principal-600 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-laranja-principal-500"
            >
              Resgatar
            </button>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
