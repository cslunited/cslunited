"use client";

import { useEffect, useRef } from "react";

const VERT = `attribute vec2 p; varying vec2 uv;
void main(){ uv = p * 0.5 + 0.5; uv.y = 1.0 - uv.y; gl_Position = vec4(p, 0.0, 1.0); }`;

// Onda alrededor del ratón + separación RGB según la velocidad: un "glitch de pista".
const FRAG = `precision mediump float; varying vec2 uv;
uniform sampler2D tex; uniform vec2 mouse; uniform vec2 vel; uniform float hover; uniform float time; uniform vec2 cover;
void main(){
  vec2 st = (uv - 0.5) * cover + 0.5;
  float d = distance(uv, mouse);
  float wave = sin(d * 30.0 - time * 7.0) * 0.03 * hover * smoothstep(0.5, 0.0, d);
  vec2 dir = normalize(uv - mouse + 1e-4);
  st += dir * wave;
  // Separación RGB: base leve al hover + extra según la velocidad del ratón.
  vec2 shift = (vec2(0.006, 0.0) + clamp(vel * 0.9, -0.05, 0.05)) * hover;
  float r = texture2D(tex, st + shift).r;
  float g = texture2D(tex, st).g;
  float b = texture2D(tex, st - shift).b;
  gl_FragColor = vec4(r, g, b, 1.0);
}`;

/** Foto con distorsión WebGL al pasar el ratón. Sin WebGL o con movimiento reducido queda la <img>. */
export function DistortImage({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = wrap.current;
    const canvas = canvasRef.current;
    if (!box || !canvas) return;
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const gl = canvas.getContext("webgl", { premultipliedAlpha: false });
    if (!gl) return;

    const shader = (type: number, code: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, code);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);

    const img = new Image();
    img.src = src;
    let ready = false;
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      ready = true;
    };

    const m = { x: 0.5, y: 0.5, vx: 0, vy: 0, hover: 0, target: 0 };
    let frame = 0;
    const t0 = performance.now();

    const draw = (now: number) => {
      const w = box.clientWidth * devicePixelRatio;
      const h = box.clientHeight * devicePixelRatio;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      m.hover += (m.target - m.hover) * 0.08;
      m.vx *= 0.94;
      m.vy *= 0.94;
      if (ready) {
        // object-fit: cover dentro del shader
        const ia = img.width / img.height;
        const ba = w / h;
        gl.viewport(0, 0, w, h);
        gl.uniform2f(u("cover"), ba > ia ? 1 : ba / ia, ba > ia ? ia / ba : 1);
        gl.uniform2f(u("mouse"), m.x, m.y);
        gl.uniform2f(u("vel"), m.vx, m.vy);
        gl.uniform1f(u("hover"), m.hover);
        gl.uniform1f(u("time"), (now - t0) / 1000);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      canvas.style.opacity = String(Math.min(1, m.hover * 4));
      // Se detiene cuando el efecto se apaga del todo.
      frame = m.target || m.hover > 0.002 ? requestAnimationFrame(draw) : 0;
    };

    const onMove = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      m.vx = x - m.x;
      m.vy = y - m.y;
      m.x = x;
      m.y = y;
    };
    const onEnter = () => {
      m.target = 1;
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onLeave = () => (m.target = 0);

    box.addEventListener("pointermove", onMove);
    box.addEventListener("pointerenter", onEnter);
    box.addEventListener("pointerleave", onLeave);
    return () => {
      box.removeEventListener("pointermove", onMove);
      box.removeEventListener("pointerenter", onEnter);
      box.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [src]);

  return (
    <div ref={wrap} className={`relative overflow-hidden rounded-2xl ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- foto ya recortada; el canvas la cubre al pasar el ratón */}
      <img src={src} alt={alt} loading="lazy" className="size-full object-cover" />
      <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 size-full opacity-0" />
    </div>
  );
}
