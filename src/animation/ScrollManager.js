import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export class ScrollManager {
    constructor(scene, camera) {
        this.scene = scene
        this.camera = camera
        this.bottle = null
    }

    setBottle(bottle) {
        this.bottle = bottle
        this.checkModelLoaded()
    }

    checkModelLoaded() {
        const interval = setInterval(() => {
            if (this.bottle && this.bottle.group) {
                clearInterval(interval)
                this.initScrollAnimations()
            }
        }, 100)
    }

    initScrollAnimations() {
        const isMobile = window.innerWidth < 768

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: ".content",
                start: "top top",
                end: "bottom bottom",
                scrub: 1,
            }
        })

        // Set initial position
        const startX = isMobile ? 0 : 1.5
        this.bottle.group.position.x = startX

        // Scale down for mobile
        if (isMobile) {
            this.bottle.group.scale.multiplyScalar(0.7)
        }

        // 1. Hero -> Details
        // Mobile: Rotate but stay center or move slightly
        // Desktop: Move Left

        const moveLeftX = isMobile ? 0 : -1.5

        tl.to(this.bottle.group.rotation, {
            y: Math.PI * 2,
            z: 0.1,
            duration: 1
        }, 0)

        tl.to(this.bottle.group.position, {
            x: moveLeftX,
            z: -1,
            duration: 1
        }, 0)

        // 2. Details -> Buy
        tl.to(this.bottle.group.rotation, {
            y: Math.PI * 4,
            z: 0,
            duration: 1
        }, 1)

        tl.to(this.bottle.group.position, {
            x: 0,
            z: 2, // Closer
            duration: 1
        }, 1)

        // HTML Animations (Parallax/Fade)
        // Hero Text fades out
        tl.to('.hero-text', { opacity: 0, y: -50, duration: 0.5 }, 0)

        // Details Card fades in
        tl.from('.details-card', { opacity: 0, y: 50, duration: 0.5 }, 0.5)
        // Details Card fades out
        tl.to('.details-card', { opacity: 0, y: -50, duration: 0.5 }, 1)

        // Buy Card fades in
        tl.from('.buy-card', { opacity: 0, y: 50, duration: 0.5 }, 1.5)
    }
}
