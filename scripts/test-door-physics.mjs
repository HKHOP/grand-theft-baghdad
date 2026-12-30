#!/usr/bin/env node
/**
 * Headless checks for rigid-body car doors (Car.stepDoors):
 *   - a latched door stays shut parked
 *   - a script-opened door keeps its swing momentum on release, stops at the strap
 *   - an ajar door hangs where left when parked (no forces)
 *   - braking flings an ajar door wider; turning one way slams it, the other flings it
 *   - a hand-closed door latches; a door blown shut at speed bounces, then latches
 *   - plain setDoor (net/client mirror) still poses the panel
 *
 * Run: node scripts/test-door-physics.mjs
 */
import esbuild from 'esbuild'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, '.tmp-test-doors')
fs.rmSync(outDir, { recursive: true, force: true })
await esbuild.build({
  entryPoints: {
    cfg: 'src/game/config.ts',
    car: 'src/game/vehicle/Car.ts',
  },
  outdir: outDir,
  absWorkingDir: root,
  bundle: true,
  format: 'cjs',
  platform: 'node',
  target: 'node20',
  external: ['three'],
  logLevel: 'error',
  outExtension: { '.js': '.cjs' },
  plugins: [{
    name: 'vite-url-stub',
    setup(b) {
      b.onResolve({ filter: /\?url$/ }, (args) => ({ path: args.path, namespace: 'url-stub' }))
      b.onLoad({ filter: /.*/, namespace: 'url-stub' }, () => ({ contents: 'export default "stub.glb"', loader: 'js' }))
    },
  }],
})

const require = createRequire(import.meta.url)
const THREE = require('three')
const { CONFIG } = require(path.join(outDir, 'cfg.cjs'))
const { Car } = require(path.join(outDir, 'car.cjs'))

const DT = 1 / 60
const NOIN = { throttle: 0, steer: 0, handbrake: true }
let failures = 0
const check = (name, ok, detail) => {
  if (!ok) failures++
  console.log(`${ok ? '  ok  ' : ' FAIL '} ${name}${detail ? ' — ' + detail : ''}`)
}

function mockRig(type) {
  const def = CONFIG.car.models[type]
  const root = new THREE.Group()
  const tilt = new THREE.Group()
  root.add(tilt)
  const doors = def.doors.map(() => new THREE.Group())
  const seats = def.seats.map(() => new THREE.Group())
  doors.forEach((d) => tilt.add(d))
  seats.forEach((s) => tilt.add(s))
  return {
    root, tilt, doors, steer: new THREE.Group(), seats, wheels: [],
    gripL: new THREE.Vector3(), gripR: new THREE.Vector3(), starter: new THREE.Vector3(),
    lights: { brake: [], head: [] },
    def, dispose() {},
  }
}

function freshCar() {
  const car = new Car(mockRig('charger')) // door 0 = driver (open −1.05)
  car.placeAt(0, 0, 0, () => 0)
  return car
}
const step = (car, n = 1) => { for (let i = 0; i < n; i++) car.step(DT, NOIN, [], () => 0) }
/** Hand-drive a door from→to over frames (scripted setDoor + physics steps). */
function handDrive(car, i, from, to, frames) {
  for (let f = 0; f <= frames; f++) {
    car.setDoor(i, from + (to - from) * (f / frames))
    car.step(DT, NOIN, [], () => 0)
  }
}

// =========================================================================
console.log('\n1. latched shut stays shut')
{
  const car = freshCar()
  step(car, 120)
  check('door stays at 0 parked', car.doorsOpen[0] === 0 && car.isDoorLatched(0))
}

// =========================================================================
console.log('\n2. release momentum carries the door to the strap')
{
  const car = freshCar()
  handDrive(car, 0, 0, 0.55, 15) // opening swing, ~2.2/s at release
  const v0 = car.doorVelocity(0)
  step(car, 90)
  check('released with opening velocity', v0 > 0.8, `vel ${v0.toFixed(2)}/s`)
  check('swings on to full open and stops', car.doorsOpen[0] > 0.98 && Math.abs(car.doorVelocity(0)) < 0.05,
    `frac ${car.doorsOpen[0].toFixed(2)} vel ${car.doorVelocity(0).toFixed(2)}`)
}

// =========================================================================
console.log('\n3. ajar door hangs where left when parked')
{
  const car = freshCar()
  car.setDoor(0, 0.35)
  step(car, 120)
  check('stays ajar, not latched', Math.abs(car.doorsOpen[0] - 0.35) < 0.06 && !car.isDoorLatched(0),
    `frac ${car.doorsOpen[0].toFixed(2)}`)
}

// =========================================================================
console.log('\n4. braking flings an ajar door wider')
{
  const car = freshCar()
  car.setDoor(0, 0.3)
  step(car, 30) // release fully
  car.speed = 14
  step(car, 48) // handbrake stop: decel + nose-dive pitch
  console.log(`     frac after braking: ${car.doorsOpen[0].toFixed(2)} (speed ${car.speed.toFixed(1)})`)
  check('door opened wider under braking', car.doorsOpen[0] > 0.42, `-> ${car.doorsOpen[0].toFixed(2)}`)
}

// =========================================================================
console.log('\n5. turning: inside door slams, outside door flings')
{
  const left = freshCar()
  left.setDoor(0, 0.35)
  step(left, 30)
  for (let i = 0; i < 90; i++) { left.speed = 12; left.p.yawRate = 0.45; left.step(DT, NOIN, [], () => 0) }
  console.log(`     left turn: frac ${left.doorsOpen[0].toFixed(2)} latched=${left.isDoorLatched(0)}`)
  check('left turn slams the driver door (latches)', left.isDoorLatched(0) || left.doorsOpen[0] < 0.08)

  const right = freshCar()
  right.setDoor(0, 0.35)
  step(right, 30)
  for (let i = 0; i < 90; i++) { right.speed = 12; right.p.yawRate = -0.45; right.step(DT, NOIN, [], () => 0) }
  console.log(`     right turn: frac ${right.doorsOpen[0].toFixed(2)}`)
  check('right turn flings the driver door wide', right.doorsOpen[0] > 0.75, `-> ${right.doorsOpen[0].toFixed(2)}`)
}

// =========================================================================
console.log('\n6. hand-closed door latches')
{
  const car = freshCar()
  handDrive(car, 0, 0.5, 0, 18)
  step(car, 60)
  check('latched shut after hand close', car.isDoorLatched(0) && car.doorsOpen[0] === 0)
}

// =========================================================================
console.log('\n7. blown shut at speed: bounces, then latches')
{
  const car = freshCar()
  car.setDoor(0, 0.45)
  step(car, 30) // fully released, no recent hand
  let hitZeroAt = -1, bounced = false, latchedAt = -1
  for (let i = 0; i < 60 * 3; i++) {
    car.speed = 26 // sustain motorway speed: aero slams it in
    car.step(DT, NOIN, [], () => 0)
    if (hitZeroAt < 0 && car.doorsOpen[0] <= 0.001 && !car.isDoorLatched(0)) hitZeroAt = i
    if (hitZeroAt >= 0 && car.doorsOpen[0] > 0.03) bounced = true
    if (car.isDoorLatched(0)) { latchedAt = i; break }
  }
  console.log(`     hit frame ${hitZeroAt}, bounced=${bounced}, latched at ${latchedAt}`)
  check('door eventually self-latches at speed', latchedAt > 0 && car.doorsOpen[0] === 0)
  check('hard slam bounced off the frame first', hitZeroAt >= 0 && bounced)
}

// =========================================================================
console.log('\n8. plain setDoor poses the panel (client/net mirror path)')
{
  const car = freshCar()
  car.setDoor(0, 0.7)
  car.syncRig()
  const rotY = car.rig.doors[0].rotation.y
  const expect = car.rig.def.doors[0].open * 0.7
  check('rig door angle follows setDoor', Math.abs(car.doorsOpen[0] - 0.7) < 1e-6 && Math.abs(rotY - expect) < 1e-6,
    `frac ${car.doorsOpen[0]} rotY ${rotY.toFixed(2)} expected ${expect.toFixed(2)}`)
}

console.log(failures === 0 ? '\nALL DOOR PHYSICS CHECKS PASSED' : `\n${failures} DOOR CHECK(S) FAILED`)
process.exit(failures === 0 ? 0 : 1)
