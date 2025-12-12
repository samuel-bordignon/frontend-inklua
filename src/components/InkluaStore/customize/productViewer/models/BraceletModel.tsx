"use client"
import { useEffect, useMemo } from "react"
import { GltfProps, useGLTF } from "@react-three/drei"
import { ThreeElements } from "@react-three/fiber"
import * as THREE from "three"
import { useStoreContext } from "@/contexts/StoreContext"
import { useModelScreenshot } from "./useModelScreenshot"
import { useThree } from "@react-three/fiber"

type BraceletModelGLTF = GltfProps & {
  nodes: {
    corpo: THREE.Mesh<THREE.BufferGeometry, THREE.Material | THREE.Material[]>
    texto: THREE.Mesh<THREE.BufferGeometry, THREE.Material | THREE.Material[]>
    icone: THREE.Mesh<THREE.BufferGeometry, THREE.Material | THREE.Material[]>
  }
  materials: {
    Material: THREE.MeshStandardMaterial
  }
}

export function BraceletModel({ ...groupProps }: ThreeElements["group"]) {
  const { nodes, materials } = useGLTF("/store/pulseirabackup6.glb") as unknown as BraceletModelGLTF
  const { state, phraseLabel, registerCapture3D } = useStoreContext()
  const getScreenshot = useModelScreenshot()
  const { gl, scene, camera } = useThree()


  const tdValues = useMemo(() => {
    const merged = Object.assign({}, ...state.completedSteps)
    return {
      color: merged.color ? merged.color : "#fff",
      fontFamily: merged.typography ? merged.typography : "poppins",
      dynamicText: merged.phrase ? phraseLabel : ""
    }
  }, [state.completedSteps, phraseLabel])

  const braceletMaterial = useMemo(() => {
    const baseMaterial = materials.Material as THREE.MeshStandardMaterial | undefined
    const mat = baseMaterial ? baseMaterial.clone() : new THREE.MeshStandardMaterial()
    mat.color = new THREE.Color(tdValues.color)
    return mat
  }, [materials, tdValues.color, tdValues.dynamicText, tdValues.fontFamily])

  const textTexture = useMemo(() => {
    const canvas = document.createElement("canvas")
    canvas.height = 1024
    canvas.width = 2048

    const ctx = canvas.getContext("2d")!
    const scale = canvas.width / 1920 // escala relativa à resolução original

    // fundo colorido
    ctx.fillStyle = tdValues.color
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // texto escalado dinamicamente
    const fontSize = 50 * scale
    ctx.font = `bold ${fontSize}px ${tdValues?.fontFamily}`
    ctx.fillStyle = "#fff"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"

    ctx.fillText(tdValues.dynamicText, 1250, 330)


    // cria textura
    const texture = new THREE.CanvasTexture(canvas)
    texture.needsUpdate = true
    texture.flipY = false
    texture.colorSpace = THREE.SRGBColorSpace

    return texture
  }, [tdValues.color, tdValues.dynamicText, tdValues.fontFamily])

  const textMaterial = useMemo(() => {
    if (!textTexture) return undefined

    // tenta clonar 100% o material original da pulseira
    const baseMaterial = materials.Material as THREE.MeshStandardMaterial | undefined
    if (!baseMaterial) return new THREE.MeshStandardMaterial({ map: textTexture })

    const mat = baseMaterial.clone() // 🧬 clona tudo (incluindo roughness, metalness etc.)
    mat.map = textTexture            // substitui apenas o map (textura base)
    mat.color = new THREE.Color("#ffffff") // mantém cor neutra para não alterar a aparência
    mat.needsUpdate = true

    return mat
  }, [materials, tdValues.color, tdValues.fontFamily, tdValues.dynamicText, textTexture])

  const iconTexture = ''
  const iconMaterial = useMemo(() => {
    if (!iconTexture) return undefined

    const baseMaterial = materials.Material as THREE.MeshStandardMaterial | undefined
    if (!baseMaterial) return new THREE.MeshStandardMaterial({ map: iconTexture })
    const mat = baseMaterial.clone()
    mat.map = iconTexture
    mat.color = new THREE.Color(tdValues.color)
    mat.needsUpdate = true
    return mat
  }, [materials, iconTexture, tdValues.color])

  useEffect(() => {
    registerCapture3D(() => {
      const img = gl.domElement.toDataURL("image/png")
      return img
    })
  }, [])


  return (
    <group {...groupProps} dispose={null}>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.corpo.geometry}
        material={braceletMaterial}
        position={[-1.553, 0.106, 0.049]}
        scale={[0.102, 0.05, 0.093]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.texto.geometry}
        position={[-1.553, 0.106, 0.049]}
        scale={[0.102, 0.05, 0.093]}
        material={textMaterial}
      >
      </mesh>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.icone.geometry}
        position={[-1.553, 0.106, 0.049]}
        scale={[0.102, 0.05, 0.093]}
        material={textMaterial}
      />
    </group>
  )
}

useGLTF.preload("/store/pulseirabackup6.glb")
