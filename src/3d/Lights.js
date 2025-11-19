import * as THREE from 'three'

export class Lights {
    constructor(scene) {
        this.scene = scene
        this.init()
    }

    init() {
        // Ambient Light - Reduced since we have Environment map
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.1)
        this.scene.add(ambientLight)

        // Directional Light (Key Light)
        const dirLight = new THREE.DirectionalLight(0xffffff, 2)
        dirLight.position.set(5, 5, 5)
        dirLight.castShadow = true
        this.scene.add(dirLight)

        // Fill Light
        const fillLight = new THREE.DirectionalLight(0xc41e3a, 1)
        fillLight.position.set(-5, 0, 5)
        this.scene.add(fillLight)

        // Rim Light (Back)
        const rimLight = new THREE.SpotLight(0xffffff, 5)
        rimLight.position.set(0, 5, -5)
        rimLight.lookAt(0, 0, 0)
        this.scene.add(rimLight)
    }
}
