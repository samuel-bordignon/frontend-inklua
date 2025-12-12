export default function Loading() {
    return (
        <div className="flex items-center justify-center h-screen absolute z-1000 top-0 left-0 right-0 bottom-0">
            <img src="/icons/loading.svg" alt="Loading..." className="w-12 animate-spin" />
        </div>
    )
}
