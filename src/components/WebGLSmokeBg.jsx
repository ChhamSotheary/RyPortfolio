import { useEffect, useRef, useState } from 'react'

// Cinematic WebGL smoke background.
// Fullscreen fragment-shader noise (fbm) rendered to a fixed canvas that sits
// behind all site content. Pointer movement injects soft disturbance puffs that
// swirl and decay, like air moving through smoke. No external dependencies.
//
// Palette: deep navy base with emerald + cyan smoke highlights.

const VERT_SHADER = `
attribute vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`

const FRAG_SHADER = `
precision highp float;

uniform vec2  uResolution;
uniform vec2  uPointer;       // normalized 0..1, smoothed
uniform vec2  uPointerVel;    // recent mouse velocity (normalized)
uniform float uTime;
uniform float uHover;         // 0..1 whether pointer is over the canvas
uniform float uReducedMotion;

// Hash / value noise
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 5; i++) {
    v += amp * noise(p);
    p = rot * p * 2.02 + 11.7;
    amp *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec2 p = (gl_FragCoord.xy - 0.5 * uResolution) / min(uResolution.x, uResolution.y);

  // Slow ambient drift (organic, continuous).
  float t = uTime * 0.06;
  vec2 drift = vec2(sin(t * 0.9 + p.y * 1.3), cos(t * 0.7 + p.x * 1.1));

  // Pointer disturbance: puffs that swirl away and decay.
  vec2 pu = (uPointer - 0.5) * vec2(uResolution.x / min(uResolution.x, uResolution.y), uResolution.y / min(uResolution.x, uResolution.y));

  float dist = length(p - pu);
  float puff = exp(-dist * dist * 6.0) * uHover;

  // Swirl direction from pointer velocity.
  vec2 swirl = vec2(-pu.y, pu.x) * (1.0 / (dist + 0.35)) * uPointerVel.x * 0.6;

  vec2 q = p * 1.6 + drift + swirl * 0.4;
  // Subtract the disturbed region so smoke parts around the cursor.
  q += (pu - p) * puff * 1.2;

  float n = fbm(q * 1.4 + vec2(t * 0.6, -t * 0.4));
  float n2 = fbm(q * 2.6 - vec2(t * 0.3, t * 0.5) + puff * 2.0);

  // Combine into smokey density.
  float density = clamp(n * 0.65 + n2 * 0.35, 0.0, 1.0);
  density = pow(density, 1.4);

  // Emissive-ish highlights: emerald in one region, cyan in another.
  float emeraldMask = smoothstep(0.55, 0.9, n2) * smoothstep(0.2, 0.9, uv.y);
  float cyanMask   = smoothstep(0.5, 0.85, n)   * (1.0 - smoothstep(0.3, 0.9, uv.y));

  vec3 deepNavy = vec3(0.035, 0.043, 0.086);
  vec3 emerald  = vec3(0.16, 0.85, 0.62);
  vec3 cyan     = vec3(0.35, 0.85, 1.0);

  vec3 color = deepNavy;
  color += emerald * emeraldMask * density * 0.55;
  color += cyan    * cyanMask   * density * 0.45;
  // Core soft fog brightness.
  color += vec3(0.10, 0.14, 0.24) * density * 0.5;

  // Pointer-illuminated halo (subtle cyan where air is disturbed).
  color += cyan * puff * 0.18;

  // Gentle vertical fade so it feels atmospheric, not flat.
  float fade = smoothstep(0.0, 0.35, uv.y) * (1.0 - smoothstep(0.6, 1.0, uv.y));
  color *= mix(0.75, 1.0, fade);

  // Vignette to keep edges dark.
  float vig = smoothstep(1.1, 0.4, length(p));
  color *= mix(0.65, 1.0, vig);

  // Reduced motion: freeze time, keep ambient steady smoke.
  float tt = uReducedMotion > 0.5 ? 0.0 : uTime;

  gl_FragColor = vec4(color, 1.0);
}
`

function createShader(gl, type, source) {
  const shader = gl.createShader(type)
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(shader)
    gl.deleteShader(shader)
    throw new Error('Shader compile error: ' + info)
  }
  return shader
}

export default function WebGLSmokeBg() {
  const canvasRef = useRef(null)
  const [webglFailed, setWebglFailed] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: false,
    }) || canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: false,
    })

    if (!gl) {
      setWebglFailed(true)
      return undefined
    }

    let program = null
    try {
      const vs = createShader(gl, gl.VERTEX_SHADER, VERT_SHADER)
      const fs = createShader(gl, gl.FRAGMENT_SHADER, FRAG_SHADER)
      program = gl.createProgram()
      gl.attachShader(program, vs)
      gl.attachShader(program, fs)
      gl.linkProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error('Program link error')
      }
    } catch {
      // Fail silently: keep the CSS smoke fallback.
      setWebglFailed(true)
      return undefined
    }

    const aPosition = gl.getAttribLocation(program, 'aPosition')
    const uResolution = gl.getUniformLocation(program, 'uResolution')
    const uPointer = gl.getUniformLocation(program, 'uPointer')
    const uPointerVel = gl.getUniformLocation(program, 'uPointerVel')
    const uTime = gl.getUniformLocation(program, 'uTime')
    const uHover = gl.getUniformLocation(program, 'uHover')
    const uReducedMotion = gl.getUniformLocation(program, 'uReducedMotion')

    gl.useProgram(program)

    // Fullscreen triangle
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    )
    gl.enableVertexAttribArray(aPosition)
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0)

    // Pointer state (raw + smoothed) and reduced-motion.
    const pointer = { x: 0.5, y: 0.5, sx: 0.5, sy: 0.5, vx: 0, vy: 0, hover: 0, active: false }
    let reducedMotion = false

    const mql = window.matchMedia('(prefers-reduced-motion: reduce)')
    reducedMotion = mql.matches
    const onMotionChange = (e) => { reducedMotion = e.matches }
    mql.addEventListener('change', onMotionChange)

    // Pointer listeners (window so it works across the whole viewport).
    const onPointerMove = (event) => {
      const nx = event.clientX / window.innerWidth
      const ny = event.clientY / window.innerHeight
      pointer.vx = nx - pointer.x
      pointer.vy = ny - pointer.y
      pointer.x = nx
      pointer.y = ny
      pointer.active = true
    }
    const onPointerLeave = () => {
      pointer.active = false
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('pointerout', onPointerLeave)

    // Resize handling (device pixel ratio capped for performance).
    let width = 1
    let height = 1
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = Math.max(1, Math.floor(window.innerWidth * dpr))
      height = Math.max(1, Math.floor(window.innerHeight * dpr))
      canvas.width = width
      canvas.height = height
      canvas.style.width = '100%'
      canvas.style.height = '100%'
      gl.viewport(0, 0, width, height)
      gl.useProgram(program)
    }
    resize()
    window.addEventListener('resize', resize)

    // Pointer velocity smoothing (per-frame), and pointer smoothing.
    let raf = 0
    let last = performance.now()
    let time = 0

    const frame = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!reducedMotion) time += dt

      // Smooth pointer (trailing lag) so smoke trails rather than snaps.
      pointer.sx += (pointer.x - pointer.sx) * Math.min(1, dt * 4.0)
      pointer.sy += (pointer.y - pointer.sy) * Math.min(1, dt * 4.0)

      // Decay velocity over time; stronger/faster movement -> stronger disturbance.
      const speed = Math.min(1, Math.sqrt(pointer.vx * pointer.vx + pointer.vy * pointer.vy) * 3.0)
      pointer.vx *= Math.max(0, 1 - dt * 1.8)
      pointer.vy *= Math.max(0, 1 - dt * 1.8)
      // Scale the disturbance by how fast the pointer is moving so strong
      // motion produces stronger swirling, and it relaxes to a natural state.
      const velocityScale = 0.35 + speed * 1.65

      // Hover ramps in/out smoothly.
      const targetHover = pointer.active ? 1 : 0
      pointer.hover += (targetHover - pointer.hover) * Math.min(1, dt * 3.0)

      gl.useProgram(program)
      gl.uniform2f(uResolution, width, height)
      gl.uniform2f(uPointer, pointer.sx, pointer.sy)
      gl.uniform2f(uPointerVel, pointer.vx * 60 * velocityScale, pointer.vy * 60 * velocityScale)
      gl.uniform1f(uTime, time)
      gl.uniform1f(uHover, pointer.hover * (reducedMotion ? 0 : 1))
      gl.uniform1f(uReducedMotion, reducedMotion ? 1 : 0)
      gl.drawArrays(gl.TRIANGLES, 0, 3)

      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('pointerout', onPointerLeave)
      window.removeEventListener('resize', resize)
      mql.removeEventListener('change', onMotionChange)
      if (buffer) gl.deleteBuffer(buffer)
      if (program) gl.deleteProgram(program)
    }
  }, [])

  return webglFailed ? (
    <div className="smoke-bg" aria-hidden="true">
      <div className="smoke-cloud" style={{ '--cloud-color': 'rgba(52, 211, 153, 0.16)', '--cloud-size': '520px', '--cloud-x': '22%', '--cloud-y': '30%', '--cloud-scale': '1' }} />
      <div className="smoke-cloud" style={{ '--cloud-color': 'rgba(34, 211, 238, 0.14)', '--cloud-size': '440px', '--cloud-x': '68%', '--cloud-y': '62%', '--cloud-scale': '1.1' }} />
      <div className="smoke-vignette" />
    </div>
  ) : (
    <canvas ref={canvasRef} className="webgl-smoke" aria-hidden="true" />
  )
}