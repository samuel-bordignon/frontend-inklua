  import Link from "next/link";
import AnimatedBackground from "./AnimatedBackground";
import AnimatedBackgroundInverted from "./AnimatedBackgroundNOT";

export default function page() {
  return (
    <div className="flex flex-col justify-center items-center m-80">
      <AnimatedBackgroundInverted />
      <img src="/logo-roxo-cinza.svg" alt="" className="h-40 mb-10" />
      <div className="flex gap-3">
        <Link href='/clientes'>
          <span className="relative px-6 py-3 bg-[#574cd5] text-white font-semibold rounded-lg shadow-md hover:bg-[#ffa500] transition-colors cursor-pointer">
            INKLUA TICKET para clientes
          </span>
        </Link>
        <Link href='/empresa'>
          <span className="relative px-6 py-3 bg-[#574cd5] text-white font-semibold rounded-lg shadow-md hover:bg-[#ffa500] transition-colors cursor-pointer">
            INKLUA TICKET para empresas
          </span>
        </Link>
      </div>
    </div>
  )
}
