import * as THREE from "three"
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js"
import type { Session } from "./catalog"

export function buildRoom(scene: THREE.Scene, session: Session, backdrop: string, draw: () => void) {
  const luxe = session.hall === "Люкс"
  const vip = session.hall === "VIP"
  const light = luxe ? 0xffbc66 : vip ? 0xd7a4ff : 0x63caff
  const velvet = luxe ? 0xa42137 : vip ? 0x633683 : 0x225999
  const trim = luxe ? 0xe2a444 : vip ? 0xbd7bd7 : 0x438aca
  const dark = 0x121322
  scene.background = new THREE.Color(0x080911)
  scene.fog = new THREE.FogExp2(0x0e0d19, .019)
  scene.add(new THREE.HemisphereLight(0xdce4ff, 0x4d3459, 1.15))
  const screenLight = new THREE.PointLight(0xa6ccff, 54, 18, 1.6)
  screenLight.position.set(0, 3.8, -6.7)
  scene.add(screenLight)
  const projector = new THREE.DirectionalLight(0xe9f5ff, 2.15)
  projector.position.set(-3, 5, -6)
  const rim = new THREE.DirectionalLight(light, 1.35)
  rim.position.set(2, 1, 4)
  scene.add(projector, rim)

  // Reuse each shape across the room in a single draw call.
  const solid = new THREE.MeshStandardMaterial({ roughness: .74 })
  const led = new THREE.MeshBasicMaterial()
  function batch(geometry: THREE.BufferGeometry, material: THREE.Material, capacity: number) {
    const mesh = new THREE.InstancedMesh(geometry, material, capacity)
    mesh.count = 0
    scene.add(mesh)
    const part = new THREE.Object3D()
    function add(x: number, y: number, z: number, w: number, h: number, d: number, color: number, angle = 0) {
      part.position.set(x, y, z)
      part.scale.set(w, h, d)
      part.rotation.x = angle
      part.updateMatrix()
      mesh.setMatrixAt(mesh.count, part.matrix)
      mesh.setColorAt(mesh.count++, new THREE.Color(color))
    }
    return { mesh, add }
  }
  const block = batch(new THREE.BoxGeometry(), solid, 640).add
  const strip = batch(new THREE.BoxGeometry(), led, 360).add
  const cushions = batch(new RoundedBoxGeometry(1, 1, 1, 2, .19), solid, session.tickets.length * 10)
  const cups = batch(new THREE.CylinderGeometry(.066, .06, .022, 16), solid, session.tickets.length*4).add

  block(0, -.14, 0, 13.6, .25, 18, 0x151320)
  block(0, 7.4, 0, 13.6, .2, 18, 0x0a0a17)
  block(0, 3.6, -8.45, 13.6, 7.6, .4, dark)
  block(0, 3.6, 8.45, 13.6, 7.6, .4, dark)
  for (const side of [-1, 1]) {
    for (let i = 0; i < 12; i++) {
      const z = -7.7 + i * 1.4
      block(side*6.66, 3.6, z, .32, 7.4, 1.38, i%2 ? 0x242235 : 0x1b192b)
      for (const offset of [-.48, -.32, .32, .48]) {
        block(side*6.47, 3.67, z+offset, .12, 7.1, .095, 0x121222)
      }
      if (i % 3 === 1) {
        block(side*6.21, 5.15, z, .52, .9, .68, 0x060610)
        block(side*5.94, 5.15, z, .035, .8, .58, 0x161522)
        strip(side*5.91, 4.83, z, .024, .018, .08, light)
      }
      block(side*6.45, 3.8, z, .18, 6.9, .15, 0x393446)
      strip(side*6.35, 4.3, z, .03, i%2 ? 3 : 4, .038, light)
      strip(side*6.34, 1.84, z, .03, .07, .35, light)
    }
    for (let j = 0; j < 4; j++) {
      const x = side * (6.2 - j*.26)
      block(x, 6.75 + j*.14, 0, .3, .28, 17, 0x272236)
      strip(x - side*.15, 6.74 + j*.14, 0, .026, .04, 17, light)
    }
    block(side*4.85, 2.69, 8.17, 1.95, 2.72, .14, 0x393243)
    block(side*4.85, 2.66, 8.07, 1.73, 2.62, .12, dark)
    strip(side*4.85, 4.23, 8.06, .53, .13, .05, 0x68ffda)
    block(side*4.85, 2.65, 8, 1.34, .06, .1, trim)
  }
  for (let i = -10; i <= 10; ++i) {
    if (Math.abs(i) > 7) continue
    block(i*.46, 2.73, 8.18, .39, 2.65, .15, 0x232134)
    if (Math.abs(i) % 3 === 0) strip(i*.46, 2.7, 8.09, .025, 2.5, .035, light)
  }
  // Projection booth, door jambs and the acoustic baffles above the screen.
  for (const side of [-1,1]) {
    for (const x of [3.95,5.76]) strip(side*x,2.7,8.04,.025,2.65,.035,light)
    for (let z=-6;z<=6;z+=3) {
      block(side*4.78,7.2,z,.38,.12,.38,0x100f1a)
      strip(side*4.78,7.12,z,.2,.025,.2,0xffddb1)
    }
    block(side*1.13, 5.25, 7.96, 1.22, .83, .06, 0x303041)
    for (let i=0; i<7; ++i) block(side*1.13,4.89+i*.12,7.91,1.22,.036,.055,0x0a0c12)
    block(side*5.84,3.77,-7.86,.49,5.52,.63,0x1c1928)
    strip(side*5.78,3.74,-7.53,.042,5.13,.02,light)
  }
  block(0, 5.22, 8.12, 3.6, 1.15, .25, 0x030309)
  strip(0, 5.23, 7.98, .26, .18, .05, 0xffffff)
  block(0, .22, -7.05, 11.4, .44, 2.25, dark)
  strip(0, .33, -5.9, 11.3, .025, .03, light)

  // Starlight ceiling and a soft halo around the projector.
  const stars = new THREE.BufferGeometry()
  const points = []
  for (let i = 0; i < 1350; i++) points.push(Math.random()*10.46-5.23, 7.24, Math.random()*16-8)
  stars.setAttribute("position", new THREE.Float32BufferAttribute(points, 3))
  scene.add(new THREE.Points(stars, new THREE.PointsMaterial({ color: 0xd6e8ff, size: .035 })))
  const glow = document.createElement("canvas")
  glow.width = glow.height = 128
  const ctx = glow.getContext("2d")!
  const gradient = ctx.createRadialGradient(64,64,0,64,64,64)
  gradient.addColorStop(0, "white")
  gradient.addColorStop(.18, "rgba(230,242,255,.35)")
  gradient.addColorStop(1, "transparent")
  ctx.fillStyle = gradient
  ctx.fillRect(0,0,128,128)
  const halo = new THREE.CanvasTexture(glow)
  function haze(x:number,y:number,z:number,w:number,h:number,color:number,opacity:number) {
    const bulb = new THREE.Sprite(new THREE.SpriteMaterial({
      map: halo, blending: THREE.AdditiveBlending, color, opacity, depthWrite: false,
    }))
    bulb.position.set(x,y,z)
    bulb.scale.set(w,h,1)
    scene.add(bulb)
    return bulb
  }
  const lens = haze(0,5.23,7.88,3,2.6,0x91ccff,1)
  // Translucent projection frustum. The beam fans out toward the curved screen.
  const beam = new THREE.BufferGeometry()
  beam.setAttribute("position", new THREE.Float32BufferAttribute([
    0,5.23,7.9, -5.2,6.05,-7.55, 5.2,6.05,-7.55, 5.2,1.5,-7.55, -5.2,1.5,-7.55,
  ],3))
  beam.setAttribute("color", new THREE.Float32BufferAttribute([
    .6,.8,1,.16, .5,.7,1,.013, .5,.7,1,.013, .5,.7,1,.006, .5,.7,1,.006,
  ],4))
  beam.setIndex([0,1,2, 0,2,3, 0,3,4, 0,4,1])
  scene.add(new THREE.Mesh(beam,new THREE.MeshBasicMaterial({
    blending: THREE.AdditiveBlending, vertexColors: true, transparent: true,
    depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true,
  })))
  const dust = new THREE.BufferGeometry()
  const specks = []
  for (let i=0; i<330; i++) {
    const depth = Math.random()
    specks.push((Math.random()-.5)*10*depth, 5.23 + (Math.random()*4.4-3.65)*depth, 7.8-depth*15)
  }
  dust.setAttribute("position",new THREE.Float32BufferAttribute(specks,3))
  const particles = new THREE.Points(dust,new THREE.PointsMaterial({
    size: .015, color: 0xe3efff, opacity: .38, transparent: true, depthWrite: false,
  }))
  scene.add(particles)
  function illuminate(now: number, reduced: boolean) {
    const time = reduced ? 0 : now / 1000
    particles.position.y = Math.sin(time*.84)*.095
    particles.position.x = Math.sin(time*.44)*.13
    lens.material.opacity = .9 + Math.sin(time*2)*.09
  }
  for (const side of [-1, 1]) {
    for (let j = -7; j <= 7; j+=2.8) haze(side*6.25,4.2,j,1.9,6.7,light,.27)
  }

  // Bend the screen edges towards the audience.
  const film = document.createElement("canvas")
  film.width = 1536
  film.height = 672
  const picture = film.getContext("2d")!
  picture.fillStyle = "#18233c"
  picture.fillRect(0, 0, film.width, film.height)
  picture.textAlign = "center"
  picture.fillStyle = "#ffffff"
  picture.font = "bold 110px sans-serif"
  picture.fillText("К А Д Р", 768, 370)
  const texture = new THREE.CanvasTexture(film)
  texture.colorSpace = THREE.SRGBColorSpace
  const image = new Image()
  image.crossOrigin = "anonymous"
  image.onload = () => {
    const scale = Math.max(film.width/image.width, film.height/image.height)
    const w = image.width*scale, h = image.height*scale
    picture.drawImage(image, (film.width-w)/2, (film.height-h)/2, w, h)
    const sample = picture.getImageData(0,0,film.width,film.height).data
    let red = 0, green = 0, blue = 0
    for (let i=0; i<sample.length; i+=4092) {
      red += sample[i]
      green += sample[i+1]
      blue += sample[i+2]
    }
    const peak = Math.max(red,green,blue,1)
    screenLight.color.setRGB(red/peak, green/peak, blue/peak).lerp(new THREE.Color(0xabcfff), .5)
    texture.needsUpdate = true
    draw()
  }
  // Keep the CORS texture separate from the regular poster in the browser cache.
  if (backdrop) image.src = backdrop + (backdrop.includes("?") ? "&" : "?") + "screen=1"
  function curve(w:number, h:number, z:number, material:THREE.Material) {
    const plane = new THREE.PlaneGeometry(w,h,48)
    const pos = plane.attributes.position
    for (let i=0; i<pos.count; i++) pos.setZ(i, pos.getX(i)**2*.017)
    const screen = new THREE.Mesh(plane,material)
    screen.position.set(0,3.78,z)
    scene.add(screen)
  }
  curve(10.96,5.03,-8.09,new THREE.MeshBasicMaterial({color:0x06060c}))
  curve(10.48,4.63,-8.02,new THREE.MeshBasicMaterial({color:0xa0ccff}))
  curve(10.4,4.55,-7.99,new THREE.MeshBasicMaterial({map:texture}))
  for (const y of [1.53,6.04]) haze(0,y,-7.8,15,1.7,0x82baff,.26)

  const shade = batch(new THREE.PlaneGeometry(),new THREE.MeshBasicMaterial({
    map: halo, transparent: true, depthWrite: false, color: 0x000000,
  }),session.tickets.length).add
  const places = new Map<number, THREE.Vector3>()
  const rows = [...new Set(session.tickets.map(t => t.row))].sort((a,b) => a-b)
  rows.forEach((row,i) => {
    const seats = session.tickets.filter(t => t.row === row).sort((a,b) => a.seat-b.seat)
    const centerAisle = seats.length % 2 === 0
    const z = -.84 + i*1.48
    const floor = i*.33
    block(0,floor-.16,z,13,.32,1.48,0x201c2a)
    for (const side of [-1,1]) {
      if (centerAisle) strip(side*.55,floor+.012,z,.03,.024,1.42,light)
      if (seats.length === 9) strip(side*1.89,floor+.056,z,.022,.016,1.35,light)
      strip(side*5.57,floor+.012,z,.025,.024,1.42,light)
      block(side*(centerAisle ? 3 : 2.7),floor+.02,z,centerAisle ? 4.84 : 5.4,.06,1.45,0x100e19)
      block(side*5.96,floor-.05,z-.38,.98,.2,.73,0x32222b)
      strip(side*5.96,floor-.045,z-.75,.85,.034,.032,0xffb75a)
      strip(side*5.96,floor+.02,z-.01,.85,.024,.03,0xffb75a)
    }
    if (centerAisle) strip(0,floor-.04,z-.75,1.15,.025,.04,light)
    seats.forEach((ticket,j) => {
      const offset = j - (seats.length-1)/2
      const gap = centerAisle ? .55 : seats.length === 9 && Math.abs(offset) > 1 ? .3 : 0
      const x = offset*1.16 + Math.sign(offset)*gap
      shade(x,floor+.052,z,2.15,1.7,1,0xffffff,-Math.PI/2)
      places.set(ticket.id,new THREE.Vector3(x,floor+1.54,z-.23))
      const add = cushions.add
      block(x,floor+.25,z,.76,.4,.72,dark)
      add(x,floor+.81,z+.37,1.02,1.1,.27,velvet,.13)
      add(x,floor+1.18,z+.38,.87,.29,.31,velvet,.13)
      add(x,floor+.51,z-.07,.94,.23,.83,velvet)
      add(x,floor+1.21,z+.512,.78,.045,.04,trim,.13)
      add(x,floor+.76,z+.5,.84,.7,.1,dark,.13)
      add(x,floor+.88,z+.23,.81,.56,.12,velvet,.13)
      for (const side of [-1,1]) {
        const arm = x+side*.49
        add(arm,floor+.51,z,.154,.46,.89,0x251e30)
        add(arm,floor+.74,z+.08,.16,.08,.58,dark)
        cups(arm,floor+.75,z-.29,1,1,1,trim)
        cups(arm,floor+.762,z-.29,.8,1,.8,0x0b0a13)
      }
    })
  })
  block(0,1.1,7.1,13,.44,2.85,0x201c2a)

  function highlight(ids: number[]) {
    let index = 0
    places.forEach((_,id) => {
      const selected = ids.includes(id)
      const colors = [velvet, velvet, velvet, trim, dark, velvet]
      colors.forEach((color,i) => cushions.mesh.setColorAt(index+i,
        new THREE.Color(selected ? i === 3 ? 0xffeda4 : 0xff612f : color)))
      index += 10
    })
    cushions.mesh.instanceColor!.needsUpdate = true
  }

  function dispose() {
    image.onload = null
    texture.dispose()
    halo.dispose()
    scene.traverse(item => {
      if (item instanceof THREE.InstancedMesh) item.dispose()
      if (item instanceof THREE.Mesh || item instanceof THREE.Points || item instanceof THREE.Sprite) {
        item.geometry.dispose()
        item.material.dispose()
      }
    })
  }
  return { places, highlight, illuminate, dispose }
}
