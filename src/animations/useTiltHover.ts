import { useRef, useEffect } from 'react'

type TiltOptions = {
  maxTilt?: number
  perspective?: number
  scale?: number
}

export const useTiltHover = <T extends HTMLElement>({
  maxTilt = 10,
  perspective = 900,
  scale = 1.02,
}: TiltOptions = {}) => {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = node.getBoundingClientRect()
      const x = event.clientX - bounds.left
      const y = event.clientY - bounds.top
      const halfWidth = bounds.width / 2
      const halfHeight = bounds.height / 2

      const rotateX = ((y - halfHeight) / halfHeight) * -maxTilt
      const rotateY = ((x - halfWidth) / halfWidth) * maxTilt

      node.style.transform = `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`
    }

    const reset = () => {
      node.style.transform =
        'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)'
    }

    node.addEventListener('pointermove', handlePointerMove)
    node.addEventListener('pointerleave', reset)

    return () => {
      node.removeEventListener('pointermove', handlePointerMove)
      node.removeEventListener('pointerleave', reset)
    }
  }, [maxTilt, perspective, scale])

  return ref
}

