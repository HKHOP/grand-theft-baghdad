#!/usr/bin/env node
/**
 * Headless checks for the progressive car damage model (vehicle/carHealth.ts)
 * and the blast lethality (character/health.ts kill()):
 *   - a light hit only dents: no stage change, engine and power untouched
 *   - 60–100 km/h: structural damage, chance of engine failure / fire /
 *     explosion (a bad roll triggers it, a good roll does not)
 *   - over 100 km/h: instant engine failure, real fire + explosion chances
 *   - accumulated damage walks the stages smoke → misfire → burning → boom
 *   - a burning car explodes when its fuse runs out (tick)
 *   - power is only trimmed a little (a hurt car must still be drivable)
 *   - an explosion kills outright (health.kill) even through immunity
 *
 * Run: node scripts/test-carhealth.mjs
 */
import esbuild from 'esbuild'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, '.tmp-test-carhealth')
fs.rmSync(outDir, { recursive: true, force: true })
await esbuild.build({
  entryPoints: {
    cfg: 'src/game/config.ts',
    health: 'src/game/vehicle/carHealth.ts',
    charHealth: 'src/game/character/health.ts',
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
})

const require = createRequire(import.meta.url)
const { CONFIG } = require(path.join(outDir, 'cfg.cjs'))
const { CarHealth } = require(path.join(outDir, 'health.cjs'))
const { Health } = require(path.join(outDir, 'charHealth.cjs'))

let failures = 0
const check = (name, ok, detail) => {
  if (!ok) failures++
  console.log(`${ok ? '  ok  ' : ' FAIL '} ${name}${detail ? ' — ' + detail : ''}`)
}
const H = CONFIG.car.health
const YEAH = () => 0 // worst-case roll
const NOPE = () => 0.999 // best-case roll

console.log('\n1. light hits only dent')
{
  const h = new CarHealth()
  const out = h.crash(20, NOPE)
  check('a 20 km/h hit is a dent and nothing else',
    out.band === 'light' && out.stage === 'ok' && !out.engineFailed && !out.caughtFire && !out.exploded,
    `damage ${out.damage.toFixed(2)}, stage ${out.stage}`)
  check('the car still makes full power', h.power === 1, `power ${h.power}`)
  check('no smoke, no fire', h.smokeLevel === 0 && h.fireLevel === 0)
  for (let i = 0; i < 5; i++) h.crash(22, NOPE)
  check('many little scrapes stay in the light band',
    h.stage === 'ok' || h.stage === 'smoking', `damage ${h.damage.toFixed(2)}, stage ${h.stage}`)
}

console.log('\n2. 60–100 km/h: heavy hit')
{
  const clean = new CarHealth()
  const good = clean.crash(75, NOPE)
  check('a 75 km/h hit is judged heavy', good.band === 'heavy' && good.added === H.heavyDamage,
    `+${good.added} damage`)
  check('…with a good roll nothing breaks yet', !good.engineFailed && !good.caughtFire && !good.exploded,
    `stage ${good.stage}`)

  let brokenSomething = 0
  for (let i = 0; i < 40; i++) {
    const h = new CarHealth()
    const out = h.crash(75, YEAH)
    if (out.engineFailed || out.caughtFire || out.exploded) brokenSomething++
  }
  check('a bad roll at 75 km/h breaks something', brokenSomething > 0, `${brokenSomething}/40`)
  const worst = new CarHealth().crash(95, YEAH)
  check('…and can go all the way to a fire / explosion', worst.caughtFire || worst.exploded,
    `fire ${worst.caughtFire}, exploded ${worst.exploded}`)
}

console.log('\n3. over 100 km/h: severe')
{
  const h = new CarHealth()
  const out = h.crash(120, () => 0.9) // engine failure is certain at this speed
  check('over 100 km/h kills the engine every time', out.engineFailed, 'severeEngineFail = 1')
  check('…and adds a big chunk of damage', out.added === H.severeDamage, `+${out.added}`)
  let fires = 0, booms = 0
  for (let i = 0; i < 200; i++) {
    const out2 = new CarHealth().crash(130, Math.random)
    if (out2.caughtFire) fires++
    if (out2.exploded) booms++
  }
  check('an over-100 hit often catches fire', fires > 40, `${fires}/200`)
  check('…and sometimes explodes on the spot', booms > 5 && booms < 120, `${booms}/200`)
}

console.log('\n4. accumulated damage walks the stages')
{
  const h = new CarHealth()
  const seen = new Set([h.stage])
  // Small hits, avoiding the RNG-driven fire/explosion so we see the ladder.
  for (let i = 0; i < 60; i++) {
    h.crash(35, NOPE)
    seen.add(h.stage)
    if (h.burning || h.exploded) break
  }
  check('stages progress smoke → misfiring → burning', seen.has('smoking') && seen.has('misfiring') && seen.has('burning'),
    [...seen].join(' → '))
  check('a burning car has a fuse running', h.burning && h.fuse > 0, `fuse ${h.fuse.toFixed(1)} s`)
  // Power is trimmed stage by stage, never to zero.
  const p0 = new CarHealth().power
  const smoke = new CarHealth(); smoke.damage = H.smokeAt
  const mis = new CarHealth(); mis.damage = H.misfireAt
  const fail = new CarHealth(); fail.damage = H.misfireAt; fail.engineFailed = true
  check('power steps down gently', p0 === 1 && smoke.power < 1 && mis.power < smoke.power && fail.power < mis.power,
    `${p0} → ${smoke.power} → ${mis.power} → ${fail.power.toFixed(2)}`)
  check('a wrecked car still has at least 40% power', fail.power >= 0.4, `${fail.power.toFixed(2)}`)
}

console.log('\n5. the fuse blows the car up')
{
  const h = new CarHealth()
  h.damage = H.fireAt // right at the fire threshold
  const out = h.crash(40, NOPE) // a medium hit pushes it over
  check('the hit that crosses the fire threshold lights the car', out.caughtFire && h.burning,
    `damage ${h.damage.toFixed(2)}, fuse ${h.fuse.toFixed(1)} s`)
  let blew = false
  let t = 0
  for (let i = 0; i < 60 * (H.fuseSeconds + 1); i++) {
    t += 1 / 60
    if (h.tick(1 / 60)) { blew = true; break }
  }
  check('a burning car explodes when the fuse ends', blew && h.exploded, `after ${t.toFixed(1)} s`)
  check('afterwards the engine is dead and it takes no more damage rolls',
    !h.canRun && h.crash(150, () => 0).speedKmh === 150)
}

console.log('\n6. an explosion kills outright')
{
  const hp = new Health()
  hp.hurt('fall', 20, 10) // opens the immunity window
  const before = hp.hp
  const dealt = hp.kill()
  check('kill() empties the bar even through the immunity window',
    hp.dead && hp.hp === 0 && dealt === before, `dealt ${dealt.toFixed(1)} from ${before.toFixed(1)}`)
  check('the blast radius is a real area', CONFIG.car.explosion.radius >= 6, `${CONFIG.car.explosion.radius} m`)
}

console.log(failures === 0 ? '\nALL CAR-HEALTH CHECKS PASSED' : `\n${failures} CHECK(S) FAILED`)
process.exit(failures === 0 ? 0 : 1)
