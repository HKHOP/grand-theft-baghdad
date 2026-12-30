import type { InputManager } from './InputManager'

/**
 * Mobile controls: left virtual joystick + RUN (hold) / JUMP buttons.
 * Camera orbiting is handled by drag-anywhere on the canvas itself.
 * Only instantiated on touch devices — otherwise zero DOM cost.
 */
export class TouchControls {
  private root: HTMLDivElement
  private disposers: Array<() => void> = []
  private knob: HTMLDivElement
  private runBtn: HTMLButtonElement
  private enterBtn: HTMLButtonElement
  private hornBtn: HTMLButtonElement
  private joyId: number | null = null

  constructor(container: HTMLElement, private input: InputManager) {
    this.root = document.createElement('div')
    this.root.className = 'touch-controls'
    this.root.innerHTML = `
      <div class="joy-base"><div class="joy-knob"></div></div>
      <div class="touch-btns">
        <button class="tbtn tbtn-enter" aria-label="Enter vehicle">IN</button>
        <button class="tbtn tbtn-horn" aria-label="Horn">HORN</button>
        <button class="tbtn tbtn-run" aria-label="Run">RUN</button>
        <button class="tbtn tbtn-jump" aria-label="Jump">JUMP</button>
      </div>`
    container.appendChild(this.root)

    const base = this.root.querySelector('.joy-base') as HTMLDivElement
    this.knob = this.root.querySelector('.joy-knob') as HTMLDivElement
    this.runBtn = this.root.querySelector('.tbtn-run') as HTMLButtonElement
    // Stick travel scales with the CSS-sized base (30% of its diameter) so the
    // joystick stays proportional on tablets, not just phones.
    const travelRadius = (r: DOMRect) => Math.max(12, r.width * 0.3)

    const setKnob = (dx: number, dy: number) => {
      this.knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`
    }
    const moveJoy = (e: PointerEvent) => {
      const r = base.getBoundingClientRect()
      const R = travelRadius(r)
      let dx = e.clientX - (r.left + r.width / 2)
      let dy = e.clientY - (r.top + r.height / 2)
      const len = Math.hypot(dx, dy)
      if (len > R) { dx = (dx / len) * R; dy = (dy / len) * R }
      setKnob(dx, dy)
      this.input.touch.x = dx / R
      this.input.touch.y = dy / R
    }
    const endJoy = (id: number) => {
      if (this.joyId !== id) return
      this.joyId = null
      this.input.touch.x = 0; this.input.touch.y = 0
      setKnob(0, 0)
    }
    const on = (el: HTMLElement, ev: string, fn: (e: PointerEvent) => void) => {
      el.addEventListener(ev, fn as EventListener)
      this.disposers.push(() => el.removeEventListener(ev, fn as EventListener))
    }
    on(base, 'pointerdown', (e) => { this.joyId = e.pointerId; base.setPointerCapture(e.pointerId); moveJoy(e) })
    on(base, 'pointermove', (e) => { if (this.joyId === e.pointerId) moveJoy(e) })
    on(base, 'pointerup', (e) => endJoy(e.pointerId))
    on(base, 'pointercancel', (e) => endJoy(e.pointerId))

    on(this.runBtn, 'pointerdown', (e) => { e.preventDefault(); this.input.touch.run = true; this.runBtn.classList.add('active') })
    const endRun = () => { this.input.touch.run = false; this.runBtn.classList.remove('active') }
    on(this.runBtn, 'pointerup', endRun)
    on(this.runBtn, 'pointercancel', endRun)
    on(this.runBtn, 'pointerleave', endRun)

    const jumpBtn = this.root.querySelector('.tbtn-jump') as HTMLButtonElement
    on(jumpBtn, 'pointerdown', (e) => { e.preventDefault(); this.input.touch.jumpQueued = true; this.input.touch.jumpHeld = true })
    const endJump = () => { this.input.touch.jumpHeld = false }
    on(jumpBtn, 'pointerup', endJump)
    on(jumpBtn, 'pointercancel', endJump)
    on(jumpBtn, 'pointerleave', endJump)

    // Horn (while driving): held like the keyboard H / pad X.
    this.hornBtn = this.root.querySelector('.tbtn-horn') as HTMLButtonElement
    on(this.hornBtn, 'pointerdown', (e) => {
      e.preventDefault()
      this.input.touch.hornHeld = true
      this.hornBtn.classList.add('active')
    })
    const endHorn = () => { this.input.touch.hornHeld = false; this.hornBtn.classList.remove('active') }
    on(this.hornBtn, 'pointerup', endHorn)
    on(this.hornBtn, 'pointercancel', endHorn)
    on(this.hornBtn, 'pointerleave', endHorn)

    // Context action (get in / out of a car) — the same edge the desktop F
    // and the pad's Y raise, so all three devices share one code path.
    this.enterBtn = this.root.querySelector('.tbtn-enter') as HTMLButtonElement
    on(this.enterBtn, 'pointerdown', (e) => {
      e.preventDefault()
      this.input.touch.interactQueued = true
      this.enterBtn.classList.add('active')
    })
    const endEnter = () => this.enterBtn.classList.remove('active')
    on(this.enterBtn, 'pointerup', endEnter)
    on(this.enterBtn, 'pointercancel', endEnter)
    on(this.enterBtn, 'pointerleave', endEnter)

    // Buttons must never trigger canvas camera-drag or text selection.
    this.root.addEventListener('contextmenu', (e) => e.preventDefault())
  }

  /**
   * Show/hide the context action button. `label` is the button text
   * ("ENTER"/"EXIT") or null to hide it — it only ever appears when there
   * is something to interact with, so it never clutters the pad.
   */
  setAction(label: string | null) {
    if (!label) {
      this.enterBtn.classList.remove('show')
      return
    }
    if (this.enterBtn.textContent !== label) this.enterBtn.textContent = label
    this.enterBtn.classList.add('show')
  }

  /** Show the HORN button only while actually driving. */
  setDriving(on: boolean) {
    this.root.classList.toggle('is-driving', on)
    if (!on) {
      this.input.touch.hornHeld = false
      this.hornBtn.classList.remove('active')
    }
  }

  /** Hide and release controls while paused / for disposal. */
  setEnabled(on: boolean) {
    if (!on) { this.input.touch.hornHeld = false
      this.joyId = null
      this.input.touch.x = 0; this.input.touch.y = 0
      this.input.touch.run = false; this.input.touch.jumpHeld = false; this.input.touch.jumpQueued = false
      this.input.touch.interactQueued = false
      this.knob.style.transform = 'translate(-50%, -50%)'
      this.runBtn.classList.remove('active')
    }
    this.root.style.display = on ? '' : 'none'
  }

  dispose() {
    this.disposers.forEach((d) => d())
    this.root.remove()
  }
}
