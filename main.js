import './style.css'
import Lenis from '@studio-freight/lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SceneManager } from './src/3d/SceneManager.js'

gsap.registerPlugin(ScrollTrigger)

// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
})

function raf(time) {
    lenis.raf(time)
    requestAnimationFrame(raf)
}

requestAnimationFrame(raf)

// Initialize 3D Scene
console.log('Initializing App...')
const canvasContainer = document.getElementById('canvas-container')
const sceneManager = new SceneManager(canvasContainer)

// Handle Resize
window.addEventListener('resize', () => {
    sceneManager.onWindowResize()
})

// Button Interactions
document.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const text = e.target.innerText.toLowerCase()
        if (text.includes('explore')) {
            lenis.scrollTo('.details')
        } else if (text.includes('order')) {
            console.log('Order clicked - redirect to checkout')
        }
    })
})
