export default function ReadingGuide({mouseY}) {
  return (
    <div
          className="fixed left-0 w-full h-1 bg-black pointer-events-none z-1000"
          style={{ top: `${mouseY}px` }}
        />
  )
}
