import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'


export default function LoadingOverlay() {
const overlayRef = useRef(null)
const counterRef = useRef(null)


useEffect(() => {
const overlay = overlayRef.current
const counterEl = counterRef.current
let counter = 0
const interval = setInterval(() => {
counter += Math.random() * 3 + 1
if (counter >= 100) {
counter = 100
clearInterval(interval)
setTimeout(() => {
gsap.to(counterEl, { opacity: 0, y: -20, duration: 0.6 })
gsap.to(overlay, {
y: '-100%',
duration: 1.2,
ease: 'power3.inOut',
delay: 0.3,
onComplete: () => {
overlay.style.display = 'none'

},
})
}, 200)
}
if (counterEl) counterEl.textContent = `[${Math.floor(counter).toString().padStart(2, '0')}]`
}, 30)


return () => clearInterval(interval)
}, [])


return (
<div ref={overlayRef} id="loading-overlay" className="loading-overlay">
Loading <span ref={counterRef} className="loading-counter">[00]</span>
</div>
)
}