import * as THREE from 'three'

/**
 * Bake the rig's many small mesh parts into one mesh per (animated
 * pivot, material, shadow-flag) bucket. The detailed model is ~190
 * parts; drawing each separately would be ~190 draw calls per avatar
 * (plus shadow passes), too heavy for phones/lobbies. Parts inside
 * one rigid pivot never move relative to each other, so merging them
 * is lossless: the animated pivots and anchors keep their exact
 * transforms, only the static decoration inside each is collapsed.
 */

interface Bucket {
  material: THREE.Material
  cast: boolean
  receive: boolean
  geos: THREE.BufferGeometry[]
}

function indexed(g: THREE.BufferGeometry): THREE.BufferGeometry {
  if (g.index) return g
  const n = g.getAttribute('position').count
  const idx = n > 65535 ? new Uint32Array(n) : new Uint16Array(n)
  for (let i = 0; i < n; i++) idx[i] = i
  g.setIndex(new THREE.BufferAttribute(idx, 1))
  return g
}

/**
 * Merge indexed geometries (all carrying position/normal/uv) into one
 * indexed BufferGeometry. Returns null if the attribute set differs.
 */
function mergeIndexed(geos: THREE.BufferGeometry[]): THREE.BufferGeometry | null {
  let vCount = 0, iCount = 0
  for (const g of geos) {
    const pos = g.getAttribute('position')
    const nor = g.getAttribute('normal')
    const uv = g.getAttribute('uv')
    if (!pos || !nor || !uv || !g.index) return null
    vCount += pos.count
    iCount += g.index.count
  }
  const pos = new Float32Array(vCount * 3)
  const nor = new Float32Array(vCount * 3)
  const uv = new Float32Array(vCount * 2)
  const idx = vCount > 65535 ? new Uint32Array(iCount) : new Uint16Array(iCount)
  let vo = 0, io = 0
  for (const g of geos) {
    const gp = g.getAttribute('position'), gn = g.getAttribute('normal'), gu = g.getAttribute('uv')
    const gi = g.index!
    const n = gp.count
    for (let i = 0; i < n; i++) {
      pos[(vo + i) * 3] = gp.getX(i)
      pos[(vo + i) * 3 + 1] = gp.getY(i)
      pos[(vo + i) * 3 + 2] = gp.getZ(i)
      nor[(vo + i) * 3] = gn.getX(i)
      nor[(vo + i) * 3 + 1] = gn.getY(i)
      nor[(vo + i) * 3 + 2] = gn.getZ(i)
      uv[(vo + i) * 2] = gu.getX(i)
      uv[(vo + i) * 2 + 1] = gu.getY(i)
    }
    for (let i = 0; i < gi.count; i++) idx[io + i] = gi.getX(i) + vo
    vo += n
    io += gi.count
  }
  const out = new THREE.BufferGeometry()
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3))
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
  out.setIndex(new THREE.BufferAttribute(idx, 1))
  out.computeBoundingSphere()
  return out
}

const _inv = new THREE.Matrix4()
const _rel = new THREE.Matrix4()

/**
 * Collapse static meshes inside every animated pivot.
 * @param root       rig root (world matrix updated here)
 * @param animated   pivots whose transforms animation drives; meshes
 *                   under them are merged, nested pivots are left alone
 * @param protectedNodes  empty anchor/pivot groups that must survive pruning
 */
export function mergeRigMeshes(
  root: THREE.Object3D,
  animated: THREE.Object3D[],
  protectedNodes: THREE.Object3D[],
) {
  root.updateMatrixWorld(true)
  const animatedSet = new Set(animated)
  const keep = new Set(protectedNodes)
  let before = 0, after = 0

  for (const G of animated) {
    const meshes: THREE.Mesh[] = []
    const visit = (o: THREE.Object3D) => {
      for (const c of o.children) {
        if (animatedSet.has(c)) continue
        if (c instanceof THREE.Mesh) meshes.push(c)
        visit(c)
      }
    }
    visit(G)
    if (meshes.length < 2) continue

    _inv.copy(G.matrixWorld).invert()
    const buckets = new Map<string, Bucket>()
    for (const mesh of meshes) {
      const geo = indexed(mesh.geometry.clone())
      _rel.multiplyMatrices(_inv, mesh.matrixWorld)
      geo.applyMatrix4(_rel)
      const material = mesh.material as THREE.Material
      const cast = mesh.castShadow, receive = mesh.receiveShadow
      const key = `${material.uuid}|${cast ? 1 : 0}|${receive ? 1 : 0}`
      let b = buckets.get(key)
      if (!b) { b = { material, cast, receive, geos: [] }; buckets.set(key, b) }
      b.geos.push(geo)
    }

    const mergedByKey = new Map<string, THREE.BufferGeometry | null>()
    for (const [key, b] of buckets) {
      mergedByKey.set(key, b.geos.length === 1 ? b.geos[0] : mergeIndexed(b.geos))
    }
    for (const mesh of meshes) {
      const material = mesh.material as THREE.Material
      const key = `${material.uuid}|${mesh.castShadow ? 1 : 0}|${mesh.receiveShadow ? 1 : 0}`
      if (!mergedByKey.get(key)) continue // merge failed (attributes differ): keep the originals
      before++
      mesh.removeFromParent()
      mesh.geometry.dispose()
    }
    for (const [key, merged] of mergedByKey) {
      if (!merged) continue
      const b = buckets.get(key)!
      if (b.geos.length > 1) for (const g of b.geos) g.dispose()
      const m = new THREE.Mesh(merged, b.material)
      m.castShadow = b.cast
      m.receiveShadow = b.receive
      G.add(m)
      after++
    }
    // Prune now-empty static helper groups (keep anchors / animated pivots)
    const prune = (o: THREE.Object3D) => {
      for (const c of [...o.children]) {
        if (animatedSet.has(c) || keep.has(c)) continue
        prune(c)
        if (!(c instanceof THREE.Mesh) && c.children.length === 0) c.removeFromParent()
      }
    }
    prune(G)
  }
  return { before, after }
}
