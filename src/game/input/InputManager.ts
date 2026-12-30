/**
 * One unified input state, fed by keyboard+mouse, touch, and gamepad.
 * Gameplay code only ever reads `state` — devices are interchangeable
 * and can be re-bound here without touching character/camera code.
 *
 * Mouse look: on desktop, clicking the canvas requests Pointer Lock
 * (cursor disappears, raw mouse movement orbits the camera — GTA PC style).
 * Before the lock is granted (or on browsers without it) click-drag still
 * orbits the camera; touch always drags.
 */
export interface InputState {
  /** Strafe axis: -1 (left) … +1 (right) */
  moveX: number
  /** Forward axis: -1 (forward / W) … +1 (back / S) */
  moveZ: number
  run: boolean
  /** Jump is edge-triggered: true for exactly the frame(s) until consumed. */
  jumpQueued: boolean
  /** Jump held down (for ledge-grab/mantle while held). */
  jumpHeld: boolean
  /** Descend while flying (C / Ctrl). */
  descend: boolean
  /** F2 pressed: toggle flight (edge-triggered, consumed once). */
  flyQueued: boolean
  /** Interact (F / pad Y / touch ENTER): enter or leave a vehicle. Edge-triggered. */
  interactQueued: boolean
  /** Ragdoll test (R): throw the body into a ragdoll. Edge-triggered. */
  ragdollQueued: boolean
  /** Car horn held (H / pad X / touch HORN). */
  hornHeld: boolean
}

type PointerLockCapable = HTMLElement & {
  requestPointerLock?: () => Promise<void> | void
  webkitRequestPointerLock?: () => void
}

export class InputManager {
  state: InputState = { moveX: 0, moveZ: 0, run: false, jumpQueued: false, jumpHeld: false, descend: false, flyQueued: false, interactQueued: false, ragdollQueued: false, hornHeld: false }
  /** Virtual axes written by TouchControls; merged every frame. */
  touch = { x: 0, y: 0, run: false, jumpQueued: false, jumpHeld: false, interactQueued: false, hornHeld: false }
  /** Accumulated camera look (pixels), consumed once per frame. */
  cameraDrag = { x: 0, y: 0 }
  cameraZoom = 0
  /** True while the browser has granted Pointer Lock on the game canvas. */
  pointerLocked = false
  /** False while the pause menu is open: gameplay input is ignored/cleared. */
  enabled = true
  /** Gamepad Start (button 9) edge — consumed by the game to toggle pause. */
  pauseQueued = false

  private keys = new Set<string>()
  private disposers: Array<() => void> = []
  private draggingPointer: number | null = null
  private lastDrag = { x: 0, y: 0 }
  private lockListeners: Array<(locked: boolean) => void> = []
  private padPausePrev = false
  private padInteractPrev = false

  constructor(private canvas: HTMLElement, public sensitivity: number) {
    const on = <K extends keyof WindowEventMap>(ev: K, fn: (e: WindowEventMap[K]) => void) => {
      const h = fn as EventListener
      window.addEventListener(ev, h)
      this.disposers.push(() => window.removeEventListener(ev, h))
    }
    on('keydown', (e) => {
      if (!this.enabled) return
      if (e.code === 'Space') e.preventDefault()
      if (!e.repeat && e.code === 'Space') this.state.jumpQueued = true
      if (!e.repeat && e.code === 'F2') { e.preventDefault(); this.state.flyQueued = true }
      if (!e.repeat && e.code === 'KeyF') this.state.interactQueued = true
      if (!e.repeat && e.code === 'KeyR') this.state.ragdollQueued = true
      this.keys.add(e.code)
    })
    on('keyup', (e) => this.keys.delete(e.code))
    on('blur', () => this.keys.clear())

    const ce = (ev: string, fn: (e: PointerEvent) => void) => {
      const h = fn as EventListener
      canvas.addEventListener(ev, h)
      this.disposers.push(() => canvas.removeEventListener(ev, h))
    }
    ce('pointerdown', (e) => {
      if (!this.enabled) return
      // Desktop mouse: clicking the view grabs the pointer for FPS-style
      // mouse-look (GTA PC). Touch pointers only ever drag-to-look.
      if (e.pointerType === 'mouse' && !this.pointerLocked) this.requestLock()
      // Drag fallback (touch, or mouse before/without Pointer Lock).
      this.draggingPointer = e.pointerId
      this.lastDrag = { x: e.clientX, y: e.clientY }
      try { canvas.setPointerCapture(e.pointerId) } catch { /* not capturable */ }
    })
    ce('pointermove', (e) => {
      if (!this.enabled) return
      if (this.pointerLocked) {
        // Under Pointer Lock the cursor is gone; movementX/Y are raw
        // relative mouse deltas (no clientX change to rely on).
        this.cameraDrag.x += (e.movementX || 0) * this.sensitivity
        this.cameraDrag.y += (e.movementY || 0) * this.sensitivity
        return
      }
      if (this.draggingPointer !== e.pointerId) return
      this.cameraDrag.x += (e.clientX - this.lastDrag.x) * this.sensitivity
      this.cameraDrag.y += (e.clientY - this.lastDrag.y) * this.sensitivity
      this.lastDrag = { x: e.clientX, y: e.clientY }
    })
    const end = (e: PointerEvent) => { if (this.draggingPointer === e.pointerId) this.draggingPointer = null }
    ce('pointerup', end)
    ce('pointercancel', end)
    const zoom = (e: WheelEvent) => {
      if (!this.enabled) return
      e.preventDefault()
      this.cameraZoom += Math.sign(e.deltaY)
    }
    const zh = zoom as EventListener
    canvas.addEventListener('wheel', zh, { passive: false })
    this.disposers.push(() => canvas.removeEventListener('wheel', zh))

    // --- Pointer Lock lifecycle (document-level events) -------------------
    const onLockChange = () => {
      const doc = document as Document & { webkitPointerLockElement?: Element | null }
      const locked = (doc.pointerLockElement ?? doc.webkitPointerLockElement) === canvas
      if (locked === this.pointerLocked) return
      this.pointerLocked = locked
      this.cameraDrag.x = 0
      this.cameraDrag.y = 0
      if (locked) {
        // Hand look over from drag to relative mouse movement.
        if (this.draggingPointer !== null) {
          try { canvas.releasePointerCapture?.(this.draggingPointer) } catch { /* ignore */ }
        }
        this.draggingPointer = null
      }
      for (const fn of [...this.lockListeners]) fn(locked)
    }
    document.addEventListener('pointerlockchange', onLockChange)
    document.addEventListener('webkitpointerlockchange', onLockChange)
    this.disposers.push(() => {
      document.removeEventListener('pointerlockchange', onLockChange)
      document.removeEventListener('webkitpointerlockchange', onLockChange)
    })
  }

  /** Ask the browser to lock the mouse to the canvas. Must follow a user gesture. */
  requestLock() {
    if (this.pointerLocked || !this.enabled) return
    const el = this.canvas as PointerLockCapable
    try {
      const p = typeof el.requestPointerLock === 'function'
        ? el.requestPointerLock()
        : el.webkitRequestPointerLock?.()
      // Chrome returns a Promise that rejects during its post-Esc cooldown,
      // or if the gesture requirement isn't met. Swallow it: the click-drag
      // fallback stays available and the canvas click will try again.
      if (p && typeof (p as Promise<void>).catch === 'function') (p as Promise<void>).catch(() => {})
    } catch { /* unsupported — keep drag-to-look */ }
  }

  /** Release Pointer Lock (used when opening the pause menu). */
  exitLock() {
    if (!this.pointerLocked) return
    const doc = document as Document & { webkitExitPointerLock?: () => void }
    try {
      if (typeof doc.exitPointerLock === 'function') doc.exitPointerLock()
      else doc.webkitExitPointerLock?.()
    } catch { /* ignore */ }
  }

  /** Subscribe to Pointer Lock gain/loss. Returns an unsubscribe function. */
  onLockChange(fn: (locked: boolean) => void): () => void {
    this.lockListeners.push(fn)
    return () => {
      const i = this.lockListeners.indexOf(fn)
      if (i >= 0) this.lockListeners.splice(i, 1)
    }
  }

  /** Enable/disable gameplay input (disabled while the pause menu is open). */
  setEnabled(on: boolean) {
    this.enabled = on
    if (!on) {
      this.keys.clear()
      this.draggingPointer = null
      this.cameraDrag.x = 0; this.cameraDrag.y = 0
      this.cameraZoom = 0
      this.touch.x = 0; this.touch.y = 0
      this.touch.run = false; this.touch.jumpQueued = false; this.touch.jumpHeld = false
      this.state.moveX = 0; this.state.moveZ = 0
      this.state.run = false; this.state.jumpQueued = false; this.state.jumpHeld = false
      this.state.descend = false
      this.state.flyQueued = false
      this.pauseQueued = false
      this.state.interactQueued = false
      this.touch.interactQueued = false
      this.state.hornHeld = false
      this.touch.hornHeld = false
    } else {
      // Assume Start is still held from the pause menu so the same press
      // cannot immediately re-open the pause menu on the next frame.
      this.padPausePrev = true
    }
  }

  /** Call once per frame before reading state. `dt` powers gamepad camera. */
  poll(dt: number, applyCamera: (dx: number, dy: number) => void) {
    const k = this.keys
    let x = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0)
    let z = (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0) - (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0)

    // Gamepad: left stick move, RT run, A jump, right stick camera.
    const gp = navigator.getGamepads?.()[0] ?? navigator.getGamepads?.().find(Boolean)
    if (gp) {
      const dz = (v: number) => (Math.abs(v) < 0.18 ? 0 : v)
      x += dz(gp.axes[0] ?? 0)
      z += dz(gp.axes[1] ?? 0)
      const camX = dz(gp.axes[2] ?? 0)
      const camY = dz(gp.axes[3] ?? 0)
      if (camX || camY) applyCamera(camX * 240 * dt * this.sensitivity, camY * 240 * dt * this.sensitivity)
      if (gp.buttons[0]?.pressed) this.state.jumpQueued = true // A / Cross
      // Y / Triangle: get in or out of a car (edge-triggered).
      const interactDown = !!gp.buttons[3]?.pressed
      if (interactDown && !this.padInteractPrev) this.state.interactQueued = true
      this.padInteractPrev = interactDown
    }
    // Start (button 9) toggles the pause menu on an edge, like Esc.
    const pauseDown = !!gp?.buttons[9]?.pressed
    if (pauseDown && !this.padPausePrev) this.pauseQueued = true
    this.padPausePrev = pauseDown

    x += this.touch.x
    z += this.touch.y
    const len = Math.hypot(x, z)
    if (len > 1) { x /= len; z /= len }
    this.state.moveX = x
    this.state.moveZ = z
    this.state.run =
      k.has('ShiftLeft') || k.has('ShiftRight') || this.touch.run || !!gp?.buttons[7]?.pressed
    if (this.touch.jumpQueued) { this.state.jumpQueued = true; this.touch.jumpQueued = false }
    if (this.touch.interactQueued) { this.state.interactQueued = true; this.touch.interactQueued = false }
    this.state.jumpHeld = k.has('Space') || this.touch.jumpHeld || !!gp?.buttons[0]?.pressed
    // Horn: H (keyboard), X / Square on the pad, or the touch HORN button.
    this.state.hornHeld = k.has('KeyH') || this.touch.hornHeld || !!gp?.buttons[2]?.pressed
    this.state.descend = k.has('KeyC') || k.has('ControlLeft') || k.has('ControlRight')
    if (this.cameraDrag.x || this.cameraDrag.y) {
      applyCamera(this.cameraDrag.x, this.cameraDrag.y)
      this.cameraDrag.x = 0; this.cameraDrag.y = 0
    }
  }

  consumeJump(): boolean {
    const j = this.state.jumpQueued
    this.state.jumpQueued = false
    return j
  }

  /** True once per F2 press. */
  consumeFly(): boolean {
    const f = this.state.flyQueued
    this.state.flyQueued = false
    return f
  }

  consumePause(): boolean {
    const p = this.pauseQueued
    this.pauseQueued = false
    return p
  }

  /** True once per interact press (F / pad Y / touch ENTER). */
  consumeInteract(): boolean {
    const i = this.state.interactQueued
    this.state.interactQueued = false
    return i
  }

  /** True once per ragdoll test press (R). */
  consumeRagdoll(): boolean {
    const r = this.state.ragdollQueued
    this.state.ragdollQueued = false
    return r
  }

  dispose() {
    this.exitLock()
    this.disposers.forEach((d) => d())
    this.disposers = []
    this.lockListeners = []
  }
}
