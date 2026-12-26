import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Real-time Three.js 3D WebGL Hero Scene:
 * - Sculpted metallic Olympic Weight Plate + Crimson Barbell Core
 * - Orbiting crimson neon energy rings
 * - Floating geometric shards & rising crimson ember particles
 * - Interactive mouse parallax + scroll depth response
 */
export default function Hero3DScene() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x050507, 0.055)

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100)
    camera.position.set(0, 0.2, 8.5)

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.25
    container.appendChild(renderer.domElement)

    // Lighting — dramatic gym spotlighting with crimson rim lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.45)
    scene.add(ambientLight)

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2)
    keyLight.position.set(5, 6, 7)
    scene.add(keyLight)

    const crimsonLight1 = new THREE.PointLight(0xff1e2d, 18, 22)
    crimsonLight1.position.set(-4.5, 2.5, 4)
    scene.add(crimsonLight1)

    const crimsonLight2 = new THREE.PointLight(0xe50914, 14, 20)
    crimsonLight2.position.set(4.5, -2.5, 3)
    scene.add(crimsonLight2)

    const rimLight = new THREE.DirectionalLight(0xff3b47, 1.8)
    rimLight.position.set(0, -5, -5)
    scene.add(rimLight)

    // Main 3D Sculpted Group (positioned slightly right-center on desktop)
    const heroGroup = new THREE.Group()
    heroGroup.position.set(window.innerWidth > 1024 ? 1.8 : 0, 0, -1.2)
    scene.add(heroGroup)

    // Materials
    const gunmetalMat = new THREE.MeshStandardMaterial({
      color: 0x16161d,
      metalness: 0.9,
      roughness: 0.22,
    })

    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xd4d4dc,
      metalness: 0.95,
      roughness: 0.14,
    })

    const crimsonGlowMat = new THREE.MeshStandardMaterial({
      color: 0xe50914,
      emissive: 0xe50914,
      emissiveIntensity: 1.6,
      metalness: 0.6,
      roughness: 0.2,
    })

    const wireCrimsonMat = new THREE.MeshBasicMaterial({
      color: 0xff1e2d,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    })

    // 1. 3D Sculpted Olympic Barbell Assembly
    const barbellGroup = new THREE.Group()

    // Central knurled chrome shaft
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 5.2, 24), chromeMat)
    shaft.rotation.z = Math.PI / 2
    barbellGroup.add(shaft)

    // Sleeves
    const sleeveGeo = new THREE.CylinderGeometry(0.17, 0.17, 1.35, 24)
    const leftSleeve = new THREE.Mesh(sleeveGeo, chromeMat)
    leftSleeve.rotation.z = Math.PI / 2
    leftSleeve.position.x = -2.1
    barbellGroup.add(leftSleeve)

    const rightSleeve = new THREE.Mesh(sleeveGeo, chromeMat)
    rightSleeve.rotation.z = Math.PI / 2
    rightSleeve.position.x = 2.1
    barbellGroup.add(rightSleeve)

    // Weight plates (3 tiered Olympic plates per side with glowing crimson bevels)
    const plateSpecs = [
      { x: 1.55, r: 1.32, w: 0.24, glow: true },
      { x: 1.88, r: 1.08, w: 0.21, glow: false },
      { x: 2.18, r: 0.82, w: 0.18, glow: true },
    ]

    plateSpecs.forEach(({ x, r, w, glow }) => {
      ;[-1, 1].forEach((side) => {
        const plate = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 40), gunmetalMat)
        plate.rotation.z = Math.PI / 2
        plate.position.x = side * x
        barbellGroup.add(plate)

        // Outer crimson trim ring on plate
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(r * 0.88, 0.032, 12, 48),
          glow ? crimsonGlowMat : chromeMat
        )
        ring.rotation.y = Math.PI / 2
        ring.position.x = side * (x + (w / 2) * side)
        barbellGroup.add(ring)
      })
    })

    barbellGroup.rotation.set(0.32, -0.45, 0.24)
    heroGroup.add(barbellGroup)

    // 2. Orbiting Gyroscopic Energy Rings
    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.95, 0.025, 16, 100),
      crimsonGlowMat
    )
    outerRing.rotation.x = Math.PI / 2.4
    outerRing.rotation.y = 0.35
    heroGroup.add(outerRing)

    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.35, 0.018, 12, 80),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.22 })
    )
    innerRing.rotation.x = -Math.PI / 3
    innerRing.rotation.y = -0.5
    heroGroup.add(innerRing)

    // 3. Wireframe Geodesic Aura Sphere
    const auraSphere = new THREE.Mesh(new THREE.IcosahedronGeometry(3.4, 1), wireCrimsonMat)
    heroGroup.add(auraSphere)

    // 4. Floating Geometric Shards (3D Octahedrons)
    const shards = []
    const shardGeo = new THREE.OctahedronGeometry(0.18, 0)
    for (let i = 0; i < 14; i++) {
      const shard = new THREE.Mesh(shardGeo, i % 3 === 0 ? crimsonGlowMat : gunmetalMat)
      const angle = (i / 14) * Math.PI * 2
      const radius = 3.2 + Math.random() * 2.4
      shard.position.set(
        Math.cos(angle) * radius,
        (Math.random() - 0.5) * 4.5,
        (Math.random() - 0.5) * 3.5
      )
      shard.scale.setScalar(0.5 + Math.random() * 0.9)
      shard.userData = {
        speed: 0.4 + Math.random() * 0.8,
        offset: Math.random() * Math.PI * 2,
        baseY: shard.position.y,
      }
      scene.add(shard)
      shards.push(shard)
    }

    // 5. Rising Crimson Ember Particles
    const particleCount = 180
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)
    const cRed = new THREE.Color(0xff1e2d)
    const cOrange = new THREE.Color(0xff6b35)
    const cWhite = new THREE.Color(0xffffff)

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18
      positions[i * 3 + 1] = (Math.random() - 0.5) * 11
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1

      const pick = Math.random()
      const col = pick > 0.25 ? cRed : pick > 0.1 ? cOrange : cWhite
      colors[i * 3] = col.r
      colors[i * 3 + 1] = col.g
      colors[i * 3 + 2] = col.b
    }

    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const particleMat = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })

    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // Mouse & Scroll Interaction
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 }
    let scrollY = 0

    const onPointerMove = (e) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1
    }

    const onScroll = () => {
      scrollY = window.scrollY || 0
    }

    const onResize = () => {
      if (!container) return
      const w = container.clientWidth || window.innerWidth
      const h = container.clientHeight || window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      heroGroup.position.x = window.innerWidth > 1024 ? 1.8 : 0
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)

    let animId
    const clock = new THREE.Clock()

    const animate = () => {
      animId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      pointer.x += (pointer.targetX - pointer.x) * 0.05
      pointer.y += (pointer.targetY - pointer.y) * 0.05

      // Smooth barbell float & rotation
      barbellGroup.rotation.y = -0.45 + Math.sin(t * 0.55) * 0.35 + pointer.x * 0.45
      barbellGroup.rotation.x = 0.28 + Math.cos(t * 0.45) * 0.14 - pointer.y * 0.3
      barbellGroup.position.y = Math.sin(t * 1.1) * 0.18

      // Orbiting rings
      outerRing.rotation.z = t * 0.35
      outerRing.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.4) * 0.15
      innerRing.rotation.z = -t * 0.5
      innerRing.rotation.y = -0.5 + t * 0.18

      // Aura sphere
      auraSphere.rotation.y = t * 0.08
      auraSphere.rotation.x = -t * 0.05

      // Shards
      shards.forEach((s) => {
        s.rotation.x += 0.01 * s.userData.speed
        s.rotation.y += 0.014 * s.userData.speed
        s.position.y = s.userData.baseY + Math.sin(t * s.userData.speed + s.userData.offset) * 0.35
      })

      // Rising ember particles
      const posAttr = particleGeo.attributes.position
      for (let i = 0; i < particleCount; i++) {
        let y = posAttr.getY(i) + 0.0085
        if (y > 5.5) y = -5.5
        posAttr.setY(i, y)
      }
      posAttr.needsUpdate = true
      particles.rotation.y = t * 0.03 + pointer.x * 0.08

      // Subtle camera parallax + scroll shift
      camera.position.x = pointer.x * 0.45
      camera.position.y = 0.2 + pointer.y * 0.3 - Math.min(scrollY * 0.0018, 1.2)
      camera.lookAt(0, 0, -1)

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    />
  )
}
