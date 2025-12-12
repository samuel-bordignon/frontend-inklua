"use client"
import { useMemo } from "react"
import { GltfProps, useGLTF } from "@react-three/drei"
import { ThreeElements } from "@react-three/fiber"
import * as THREE from "three"
import { useStoreContext } from "@/contexts/StoreContext"

type BottleModelGLTF = GltfProps & {
    nodes: {
        corpo: THREE.Mesh<THREE.BufferGeometry, THREE.Material | THREE.Material[]>
        vidro: THREE.Mesh<THREE.BufferGeometry, THREE.Material | THREE.Material[]>
        icone: THREE.Mesh<THREE.BufferGeometry, THREE.Material | THREE.Material[]>
    }
    materials: {
        Material: THREE.MeshStandardMaterial
        vidro: THREE.MeshStandardMaterial
    }
}

export function BottleModel({ ...groupProps }: ThreeElements["group"]) {
    
    const { nodes, materials } = useGLTF("/store/InkluaBottle.glb") as unknown as BottleModelGLTF
    const { state } = useStoreContext()

    const color = useMemo(() => {
        const merged = Object.assign({}, ...state.completedSteps)
        return merged.color ? merged.color : "#fff"
    }, [state])

    const vidroMaterial = useMemo(() => {
        const mat = materials.vidro.clone()
        mat.transparent = true
        mat.opacity = 0.5
        mat.color = new THREE.Color("rgba(255, 255, 255, 0)")
        return mat
    }, [materials.vidro])

    const materialPlastico = useMemo(() => {
        const mat = materials["plastico-preto"].clone()
        mat.color = new THREE.Color(color)
        return mat
    }, [materials["plastico-preto"], color])
    const materialPlastico2 = useMemo(() => {
        const mat = materials["plastico-preto"].clone()
        mat.color = new THREE.Color("#fff")
        return mat
    }, [materials["plastico-preto"], color])
    return (
        <group {...groupProps} dispose={null} position={[0, -0.5, 0]}>
            <mesh
                castShadow
                receiveShadow
                geometry={nodes.corpo.geometry}
                material={materialPlastico}
                position={[0, 0, 0]}
            />
            <mesh
                castShadow
                receiveShadow
                geometry={nodes["tampa-cima"].geometry}
                scale={0.948}
                position={[0, 0.038, 0.0021]}
                material={vidroMaterial}
            />
            <mesh
                castShadow
                receiveShadow
                geometry={nodes["tampa-tranca"].geometry}
                material={materialPlastico}
            />
            <mesh
                castShadow
                receiveShadow
                geometry={nodes["tampa-botao"].geometry}
                material={color == "#2E2E2E" ? materialPlastico2 : materials["plastico-preto"]}
            />
            <mesh
                castShadow
                receiveShadow
                geometry={nodes["tampa-baixo"].geometry}
                material={materialPlastico}
            />
            <mesh
                castShadow
                receiveShadow
                geometry={nodes["tampa-cima-borracha"].geometry}
                material={materials["plastico-preto"]}
                position={[0, 0.038, 0]}
            />
            <mesh
                castShadow
                receiveShadow
                geometry={nodes["tampa-baixo-borracha"].geometry}
                material={materials["plastico-preto"]}
                position={[0, 0.038, 0]}
            />
        </group>
    )
}
