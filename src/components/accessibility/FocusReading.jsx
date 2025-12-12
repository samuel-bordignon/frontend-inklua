export default function FocusReading({mouseY}) {
    const bandHeight = 200 // Altura da faixa de leitura em foco
  return (
    <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-9999">
          <div
            className="absolute left-0 w-full bg-gray-950/50"
            style={{ height: `${mouseY - bandHeight / 2}px` }}
          />
          <div
            className="absolute left-0 bottom-0 w-full h-auto bg-gray-950/50"
            style={{ top: `${mouseY + bandHeight / 2}px` }}
          />
        </div>
  )
}