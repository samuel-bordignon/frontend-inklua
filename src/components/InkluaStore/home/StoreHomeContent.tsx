import { products } from "@/data/products"
import ProductCard from "./ProductCard"
import HeaderStore from "../components/HeaderStore"
import ActionBar from "../components/ActionBar"
import { useModalContext } from '@/contexts/ModalContext'
import { useStoreContext } from "@/contexts/StoreContext"
import CartBar from "../cart/CartBar"

export default function StoreHomeContent() {
    const { openModal } = useModalContext()
    const { cart } = useStoreContext()
    return (
        <>
            <HeaderStore title=" Inklua Store" description="Saldo total: 300 Inklua Coins" />
            <div className="px-8 py-6 flex flex-col gap-5 h-full overflow-y-auto">
                <h3 className="text-gray-900 font-semibold text-xl w-full">
                    Resgate suas recompensas
                </h3>
                <div className="grid grid-cols-2 gap-6">
                    {products.map((product, index) => (
                        <ProductCard
                            key={index}
                            checklist={product.checklist}
                            name={product.name}
                            id={product.id}
                            basePrice={product.basePrice}
                            description={product.description}
                            image={product.assets.preview2d}
                            action={() => openModal({ type: 'productCustomize', data: { product_id: product.id } })}
                        />
                    ))} 
                </div>
            </div>
            {cart.length > 0 && (<CartBar products={products} cart={cart} />)}
        </>
    )
}
