import * as THREE from 'three'

interface SceneConfig {
  canvas: HTMLCanvasElement
}

export class AssemblyScene {
  private renderer: THREE.WebGLRenderer
  private scene: THREE.Scene
  private camera: THREE.PerspectiveCamera
  private pieces: THREE.Mesh[] = []
  private animationId: number = 0
  private mouse = new THREE.Vector2(0, 0)

  constructor({ canvas }: SceneConfig) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
    })
    this.renderer.setClearColor(0x0a0a0a, 1)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.setSize(window.innerWidth, window.innerHeight)

    this.scene = new THREE.Scene()

    this.camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    )
    this.camera.position.z = 8

    this.buildScene()
    this.bindEvents()
    this.animate()
  }

  private buildScene(): void {
    // Luz ambiente más brillante
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7)
    this.scene.add(ambientLight)

    // Luz direccional más fuerte
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2)
    dirLight.position.set(5, 5, 5)
    this.scene.add(dirLight)

    // Luz de acento roja
    const accentLight = new THREE.PointLight(0xe63946, 2.0, 20)
    accentLight.position.set(-3, 2, 4)
    this.scene.add(accentLight)

    // Segunda luz de acento azul-fría para contraste
    const coolLight = new THREE.PointLight(0x4a90d9, 0.8, 15)
    coolLight.position.set(4, -2, 3)
    this.scene.add(coolLight)

    const count = 35

    for (let i = 0; i < count; i++) {
      const piece = this.createLegoPiece(i)
      this.pieces.push(piece)
      this.scene.add(piece)
    }
  }

  private createLegoPiece(index: number): THREE.Mesh {
    const sizes = [0.4, 0.6, 0.8, 0.5, 0.35, 0.7]
    const size = sizes[index % sizes.length]

    // Mezcla de geometrías: cajas y cilindros (studs Lego)
    const geo = new THREE.BoxGeometry(size, size * 0.6, size)

    const isWireframe = index % 4 === 0
    const isAccent = index % 7 === 0

    let color: number
    if (isAccent) {
      color = 0xe63946
    } else if (index % 3 === 0) {
      color = 0x666666
    } else if (index % 2 === 0) {
      color = 0x3a3a3a
    } else {
      color = 0x4a4a4a
    }

    const mat = isWireframe
      ? new THREE.MeshBasicMaterial({
          color: 0x888888,
          wireframe: true,
        })
      : new THREE.MeshStandardMaterial({
          color,
          roughness: 0.5,
          metalness: 0.4,
        })

    const mesh = new THREE.Mesh(geo, mat)

    mesh.position.set(
      (Math.random() - 0.5) * 18,
      (Math.random() - 0.5) * 10,
      (Math.random() - 0.5) * 6
    )

    mesh.rotation.set(
      Math.random() * Math.PI,
      Math.random() * Math.PI,
      Math.random() * Math.PI
    )

    const extMesh = mesh as typeof mesh & { _speed: THREE.Vector3 }
    extMesh._speed = new THREE.Vector3(
      (Math.random() - 0.5) * 0.004,
      (Math.random() - 0.5) * 0.004,
      (Math.random() - 0.5) * 0.003
    )

    return extMesh
  }

  private animate = (): void => {
    this.animationId = requestAnimationFrame(this.animate)

    this.pieces.forEach((piece) => {
      const p = piece as typeof piece & { _speed: THREE.Vector3 }
      piece.rotation.x += p._speed.x
      piece.rotation.y += p._speed.y
      piece.rotation.z += p._speed.z

      piece.position.y += Math.sin(Date.now() * 0.0005 + piece.position.x) * 0.0006
    })

    this.camera.position.x += (this.mouse.x * 0.5 - this.camera.position.x) * 0.05
    this.camera.position.y += (-this.mouse.y * 0.3 - this.camera.position.y) * 0.05
    this.camera.lookAt(0, 0, 0)

    this.renderer.render(this.scene, this.camera)
  }

  private onMouseMove = (e: MouseEvent): void => {
    this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1
    this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1
  }

  private onResize = (): void => {
    this.camera.aspect = window.innerWidth / window.innerHeight
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(window.innerWidth, window.innerHeight)
  }

  private bindEvents(): void {
    window.addEventListener('mousemove', this.onMouseMove)
    window.addEventListener('resize', this.onResize)
  }

  destroy(): void {
    cancelAnimationFrame(this.animationId)
    window.removeEventListener('mousemove', this.onMouseMove)
    window.removeEventListener('resize', this.onResize)
    this.renderer.dispose()
    this.pieces.forEach((p) => {
      p.geometry.dispose()
      ;(p.material as THREE.Material).dispose()
    })
  }
}
