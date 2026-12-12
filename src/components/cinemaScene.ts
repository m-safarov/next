import * as THREE from "three"
import type { Session } from "./catalog"
import { buildRoom } from "./cinemaRoom"

export function createTheater(canvas: HTMLCanvasElement, session: Session, backdrop: string,
  onSpin: (active: boolean) => void) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
  const camera = new THREE.PerspectiveCamera(44, 2, .035, 60)
  const scene = new THREE.Scene()
  const room = buildRoom(scene, session, backdrop, draw)
  const reduce = matchMedia("(prefers-reduced-motion: reduce)")
  const overview = new THREE.Vector3(0, 4.48, 7.35)
  camera.position.copy(overview)
  camera.rotation.order = "YXZ"
  camera.rotation.x = -.14
  let target = overview
  let frame = 0
  let spinning = false
  let transition: ((now: number) => void) | undefined
  let disposed = false

  function draw() {
    if (frame || disposed) return
    frame = requestAnimationFrame(now => {
      frame = 0
      transition?.(now)
      room.illuminate(now, reduce.matches)
      renderer.render(scene, camera)
      if (transition) draw()
    })
  }

  function resize() {
    const width = canvas.clientWidth, height = canvas.clientHeight
    if (!width || !height) return
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6))
    renderer.setSize(width, height, false)
    camera.aspect = width/height
    camera.fov = THREE.MathUtils.clamp(2*Math.atan(1.04/camera.aspect)*180/Math.PI, 41, 96)
    camera.updateProjectionMatrix()
    draw()
  }
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  resize()

  function stop() {
    transition = undefined
    if (spinning) onSpin(false)
    spinning = false
  }

  function move(to: THREE.Vector3, spin = false) {
    stop()
    const start = performance.now()
    const from = camera.position.clone()
    const pitch = camera.rotation.x
    const yaw = camera.rotation.y
    const face = Math.atan2(to.x, to.z+8)
    const angle = Math.atan2((to === overview ? 2.32 : 3.68)-to.y, Math.hypot(to.x,to.z+8))
    const delta = Math.atan2(Math.sin(face-yaw), Math.cos(face-yaw))
    const duration = spin ? 5600 : to === target ? 420 : 930
    target = to
    spinning = spin
    if (spin) onSpin(true)

    transition = now => {
      const time = reduce.matches ? 1 : THREE.MathUtils.clamp((now-start)/duration,0,1)
      const progress = time*time*(3-2*time)
      const lift = Math.sin(Math.PI*progress)
      camera.position.lerpVectors(from, to, progress)
      camera.position.y += lift * Math.min(from.distanceTo(to)*.24, 1.35)
      const turn = spin ? 2*Math.PI*progress : 0
      camera.rotation.y = spin ? yaw-turn : yaw+delta*progress
      camera.rotation.x = THREE.MathUtils.lerp(pitch, angle, progress)
      if (spin) {
        // Look over the headrests towards the projection booth at the halfway point.
        const reverse = lift*lift
        camera.position.y += .63*reverse
        if (to === overview) camera.position.z -= 6.4*reverse
        camera.rotation.x = THREE.MathUtils.lerp(pitch, to === overview ? -.19 : .16, reverse)
      }
      if (time === 1) stop()
    }
    draw()
  }

  function look(horizontal: number, vertical: number) {
    stop()
    camera.rotation.y += horizontal
    camera.rotation.x = THREE.MathUtils.clamp(camera.rotation.x+vertical, -1.32, 1.32)
    draw()
  }

  function spin() {
    if (spinning) stop()
    else if (reduce.matches) look(-Math.PI/2,0)
    else move(target,true)
  }
  function motionChanged() {
    if (reduce.matches && spinning) stop()
    draw()
  }
  reduce.addEventListener("change", motionChanged)

  function show(ids: number[], fromSeat: boolean) {
    room.highlight(ids)
    const place = fromSeat ? room.places.get(ids[ids.length-1]) : undefined
    move(place ?? overview)
  }
  function dispose() {
    disposed = true
    cancelAnimationFrame(frame)
    reduce.removeEventListener("change", motionChanged)
    observer.disconnect()
    room.dispose()
    renderer.dispose()
  }
  return { show, look, spin, reset: () => move(target), dispose }
}
