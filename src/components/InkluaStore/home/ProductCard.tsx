import { ProductConfig } from "@/types/productConfig"
import { Check } from "lucide-react"
import { Card, CardDescription, CardTitle } from "../../ui/card"
import Image from "next/image";

type ProductCardProps = Pick<ProductConfig, "id" | "name" | "description" | "basePrice" | "checklist"> & {
    image: ProductConfig["assets"]["preview2d"];
    action: () => void;
}
export default function ProductCard({ id, name, basePrice, description, checklist, image, action }: ProductCardProps) {
    return (
        <Card className="bg-white border border-gray-100 rounded-lg p-0 shadow-ssm h-full flex flex-col gap-3 overflow-hidden">
            <div className="relative  w-full h-70">
                <Image
                    src={`/store/${image}`}
                    alt={`Imagem do produto ${name}`}
                    fill
                    className="object-cover"
                />
            </div>
            {/* aqui: faz esse bloco crescer e distribuir os itens entre topo e base */}
            <div className="p-8 flex flex-col flex-1">
                <div>
                    <CardTitle className="text-gray-700 font-semibold text-xl">
                        {name}
                    </CardTitle>
                    <CardDescription className="text-gray-500 text-lg line-clamp-1">
                        {description}
                    </CardDescription>
                </div>
                {checklist && (
                    <ul className="list-inside mt-4 mb-2">
                        {checklist.map((item, index) => (
                            <li key={index} className="text-gray-600 text-lg"><Check className="inline mr-2 text-lime-600" />{item}</li>
                        ))}
                    </ul>
                )}
                <div className="space-y-3 flex flex-col flex-1 justify-end">
                    <div className="flex items-center gap-2">
                        <img src="/icons/inklua-coin.svg" alt="imagem da moeda Inklua" />
                        <p className="text-gray-700 text-xl font-semibold">{basePrice}</p>
                    </div>
                    <button 
                    onClick={action}
                    className="bg-laranja-principal-500 text-white rounded-lg w-full text-lg font-medium py-2 cursor-pointer transition-colors hover:bg-laranja-principal-600">
                        Resgatar
                    </button>
                </div>
            </div>
        </Card>
    )
}
