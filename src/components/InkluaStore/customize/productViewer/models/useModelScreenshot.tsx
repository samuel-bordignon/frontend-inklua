import { useThree } from "@react-three/fiber"
import { useCallback } from "react"
import * as THREE from "three"

export function useModelScreenshot() {
  const { gl, scene, camera } = useThree()

  const getScreenshot = useCallback(() => {
    // Renderiza a cena na câmera atual
    gl.render(scene, camera)

    // Pega o base64 da imagem
    return gl.domElement.toDataURL("image/png")
  }, [gl, scene, camera])

  return getScreenshot
}
