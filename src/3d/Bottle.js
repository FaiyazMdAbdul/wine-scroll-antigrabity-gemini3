import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js'

export class Bottle {
    constructor(scene) {
        this.scene = scene
        this.model = null
        this.group = new THREE.Group()
        this.scene.add(this.group)

        this.loadModel()
    }

    loadModel() {
        const loader = new GLTFLoader()

        // Optional: Setup Draco loader if the model is compressed
        // const dracoLoader = new DRACOLoader()
        // dracoLoader.setDecoderPath('/draco/')
        // loader.setDRACOLoader(dracoLoader)

        // Assuming the model is in the public/models folder or similar. 
        // Vite serves files from root or public. 
        // If 'models/wine_bottle.glb' is at project root, we might need to move it to 'public' or reference it correctly.
        // For now, assuming it's accessible at /models/wine_bottle.glb

        loader.load(
            '/models/wine_bottle.glb',
            (gltf) => {
                this.model = gltf.scene

                // Center the model
                const box = new THREE.Box3().setFromObject(this.model)
                const center = box.getCenter(new THREE.Vector3())
                this.model.position.sub(center)
                console.log('Model Box:', box.min, box.max, box.getSize(new THREE.Vector3()))

                const size = box.getSize(new THREE.Vector3())
                console.log('Model Size:', size)

                // Normalize size to be around 8 units tall
                const targetHeight = 8
                const scaleFactor = targetHeight / size.y
                this.model.scale.set(scaleFactor, scaleFactor, scaleFactor)

                this.model.traverse((child) => {
                    if (child.isMesh) {
                        child.castShadow = true
                        child.receiveShadow = true

                        // Enhance materials
                        if (child.material) {
                            // Clone the material to avoid shared material issues and upgrade to Physical
                            const oldMat = child.material
                            const newMat = new THREE.MeshPhysicalMaterial()

                            // Copy properties
                            THREE.MeshBasicMaterial.prototype.copy.call(newMat, oldMat)
                            newMat.color.copy(oldMat.color)
                            newMat.map = oldMat.map
                            newMat.normalMap = oldMat.normalMap
                            newMat.roughnessMap = oldMat.roughnessMap
                            newMat.metalnessMap = oldMat.metalnessMap

                            // Apply Premium Glass/Label settings
                            newMat.envMapIntensity = 1

                            // Heuristic: If opacity is low or it was transparent, make it glass
                            if (oldMat.transparent || oldMat.opacity < 1.0) {
                                newMat.transmission = 0.9
                                newMat.thickness = 0.5
                                newMat.roughness = 0.1
                                newMat.ior = 1.5
                                newMat.transparent = true
                                newMat.opacity = 1
                            } else {
                                // Label or Cap
                                newMat.roughness = 0.3
                                newMat.metalness = 0.1
                            }

                            child.material = newMat
                            child.material.needsUpdate = true
                        }
                    }
                })

                this.group.add(this.model)
                console.log('Model loaded')

                // Hide loader
                const loader = document.getElementById('loader')
                if (loader) {
                    loader.style.opacity = '0'
                    setTimeout(() => loader.style.display = 'none', 500)
                }
            },
            (xhr) => {
                console.log((xhr.loaded / xhr.total * 100) + '% loaded')
            },
            (error) => {
                console.error('An error happened', error)
            }
        )
    }

    update(mouse) {
        if (this.model) {
            // Idle animation: subtle float
            const time = Date.now() * 0.001
            this.model.position.y = Math.sin(time) * 0.1

            // Mouse Parallax
            if (mouse) {
                // Smoothly interpolate current rotation to target rotation
                // We add to the existing rotation set by GSAP
                // Note: This might conflict with GSAP if we are not careful. 
                // GSAP controls rotation.y. We can add rotation to the GROUP or the MODEL.
                // The ScrollManager animates this.group. Let's animate this.model.rotation for parallax.

                const targetRotationX = mouse.y * 0.1
                const targetRotationY = mouse.x * 0.1

                this.model.rotation.x += (targetRotationX - this.model.rotation.x) * 0.05
                this.model.rotation.z += (targetRotationY - this.model.rotation.z) * 0.05
            }

            // Constant slow spin
            this.model.rotation.y += 0.002
        }
    }
}
