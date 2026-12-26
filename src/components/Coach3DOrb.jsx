import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Interactive 3D Sculpted Crimson Kinetic TorusKnot + Metallic Ring Widget
 * Displayed in the Coaching Philosophy section for continuous 3D depth.
 */
export default function Coach3DOrb({ className = 'w-44 h-44' }) {
  const mountRef = useRef(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const width = container.clientWidth || 180
    const height = container.clientHeight || 180

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 50)
    camera.position.z = 5.2

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    const ambient = new THREE.AmbientLight(0xffffff, 0.7)
    scene.add(ambient)

    const key = new THREE.PointLight(0xff1e2d, 16, 18)
    key.position.set(3, 3, 4)
    scene.add(key)

    const rim = new THREE.PointLight(0xffffff, 10, 15)
    rim.position.set(-3, -2, 3)
    scene.add(rim)

    const knotMat = new THREE.MeshStandardMaterial({
      color: 0x1a1a22,
      emissive: 0x550008,
      emissiveIntensity: 0.7,
      metalness: 0.92,
      roughness: 0.18,
    })

    const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.05, 0.3, 96, 16), knotMat)
    scene.add(knot)

    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xff1e2d,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    })
    const shell = new THREE.Mesh(new THREE.OctahedronGeometry(1.95, 1), ringMat)
    scene.add(shell)

    let animId
    const clock = new THREE.Clock()

    const animate = () => {
      animId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()
      knot.rotation.x = t * 0.55
      knot.rotation.y = t * 0.85
      shell.rotation.y = -t * 0.35
      shell.rotation.z = t * 0.25
      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(animId)
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} className={className} aria-hidden="true" />
}
