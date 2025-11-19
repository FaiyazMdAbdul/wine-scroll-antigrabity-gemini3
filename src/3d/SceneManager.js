import * as THREE from 'three'
import { Bottle } from './Bottle.js'
import { Lights } from './Lights.js'
import { ScrollManager } from '../animation/ScrollManager.js'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

export class SceneManager {
    constructor(container) {
        console.log('SceneManager initializing...')
        this.container = container
        this.scene = new THREE.Scene()

        this.width = window.innerWidth
        this.height = window.innerHeight

        this.initRenderer()

        // Environment Setup
        const pmremGenerator = new THREE.PMREMGenerator(this.renderer)
        this.scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture

        this.initCamera()
        this.initLights()
        this.initBottle()

        // Initialize ScrollManager after bottle is ready
        this.scrollManager = new ScrollManager(this.scene, this.camera)
        this.scrollManager.setBottle(this.bottle)

        this.mouse = new THREE.Vector2(0, 0)
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1
            this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1
        })

        this.render()
    }

    initRenderer() {
        this.renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true,
            powerPreference: "high-performance"
        })
        this.renderer.setSize(this.width, this.height)
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping
        this.renderer.toneMappingExposure = 1.0
        this.renderer.outputColorSpace = THREE.SRGBColorSpace
        this.container.appendChild(this.renderer.domElement)
    }

    initCamera() {
        this.camera = new THREE.PerspectiveCamera(45, this.width / this.height, 0.1, 100)
        this.camera.position.set(0, 0, 20)

        // Debug controls
        // this.controls = new OrbitControls(this.camera, this.renderer.domElement)
        // this.controls.enableDamping = true
    }

    initLights() {
        this.lights = new Lights(this.scene)
    }

    initBottle() {
        this.bottle = new Bottle(this.scene)
    }

    onWindowResize() {
        this.width = window.innerWidth
        this.height = window.innerHeight

        this.camera.aspect = this.width / this.height
        this.camera.updateProjectionMatrix()

        this.renderer.setSize(this.width, this.height)
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    }

    render() {
        requestAnimationFrame(this.render.bind(this))
        // if (this.controls) this.controls.update()
        if (this.bottle) this.bottle.update(this.mouse)
        this.renderer.render(this.scene, this.camera)
    }
}
