import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment } from "@react-three/drei"

export function ViewerModel({ children }: { children: React.ReactNode | any }) {
    return (
        <div className=" rounded-2xl overflow-hidden flex justify-center items-center w-full h-90">
            <Canvas
                className='bg-gray-200 w-full h-full'
                camera={{ position: [1, 0, 0], fov: 40, near: 1, far: 10 }}
                shadows={true}
            >
                <ambientLight intensity={0.6} />
                <directionalLight
                    position={[2, 5, 2]}
                    intensity={1.5}
                    castShadow
                    shadow-mapSize-width={2048}
                    shadow-mapSize-height={2048}
                />
                <spotLight
                    position={[-3, 3, 1]}
                    intensity={0.8}
                    angle={0.3}
                    penumbra={0.5}
                    castShadow
                />
                <Environment
                    files="/texture/studio1k.hdr"
                />
                <OrbitControls
                    enableZoom={true}
                    minDistance={2}
                    maxDistance={3}
                    enablePan={false}
                    maxPolarAngle={Math.PI / 1} />
                {children}
            </Canvas>
        </div>
    )
}
