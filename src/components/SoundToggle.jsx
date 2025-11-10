import React, { useEffect, useState } from 'react'

// SoundManager extracted into its own small module inside component for simplicity
class SoundManager {
  constructor() {
    this.sounds = {}
    this.isEnabled = false
    this.init()
  }
  init() {
    this.loadSound('hover', 'https://assets.codepen.io/7558/click-reverb-001.mp3', 0.15)
    this.loadSound('click', 'https://assets.codepen.io/7558/shutter-fx-001.mp3', 0.3)
    this.loadSound('textChange', 'https://assets.codepen.io/7558/whoosh-fx-001.mp3', 0.3)
  }
  loadSound(name, url, vol = 0.3) {
    const audio = new Audio(url)
    audio.preload = 'auto'
    audio.volume = vol
    this.sounds[name] = audio
  }
  enableAudio() {
    this.isEnabled = true
    return true
  }
  play(name, delay = 0) {
    if (!this.isEnabled) return
    const s = this.sounds[name]
    if (!s) return
    if (delay) setTimeout(() => { s.currentTime = 0; s.play().catch(() => {}) }, delay)
    else { s.currentTime = 0; s.play().catch(() => {}) }
  }
}

// single shared manager on window
if (!window.__soundManager) window.__soundManager = new SoundManager()

export default function SoundToggle() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    function enableOnFirstClick() {
      if (!window.__soundManager.isEnabled) window.__soundManager.enableAudio()
      setEnabled(true)
      window.removeEventListener('click', enableOnFirstClick)
    }
    window.addEventListener('click', enableOnFirstClick, { once: true })
    return () => window.removeEventListener('click', enableOnFirstClick)
  }, [])

  function toggle() {
    if (!window.__soundManager.isEnabled) {
      window.__soundManager.enableAudio()
      setEnabled(true)
    } else {
      // toggling off -> we simulate by muting all audios
      const current = !enabled
      Object.values(window.__soundManager.sounds).forEach(a => a.muted = !current)
      setEnabled(current)
    }
  }

  return (
    <button onClick={toggle} aria-pressed={enabled} className={`sound-toggle ${enabled ? '' : 'disabled'}`}>
      <div className="sound-dots">
        <div className={`sound-dot animated`} />
        <div className={`sound-dot animated`} />
        <div className={`sound-dot animated`} />
        <div className={`sound-dot animated`} />
      </div>
    </button>
  )
}