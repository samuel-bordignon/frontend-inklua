export const dynamic = 'force-dynamic';
import CarouselEvents from '@/components/events/CarouselEvents.tsx'
import Navbar from '@/components/nav/Navbar'
import { getCategorias } from '@/services/eventos'
export default async function page() {
  const categorias = await getCategorias()
  return (
    <div className='flex flex-col justify-center items-center'>
      <Navbar />
      <div className="w-full py-18 px-0 xl:px-30 lg:px-10">
        <CarouselEvents data={categorias} />
      </div>
    </div>
  )
}
