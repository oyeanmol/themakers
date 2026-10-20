"use client";

import React, { useRef, useEffect, useState } from "react";

interface ShaderGradientCardProps {
  children?: React.ReactNode;
  className?: string;
  id?: string;
}

export const ShaderGradientCard: React.FC<ShaderGradientCardProps> = ({
  children,
  className = "",
  id,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [webGlSupported, setWebGlSupported] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    // Check for user's reduced-motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Initialize WebGL context with optimal low-power settings
    const gl =
      canvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        powerPreference: "low-power",
      }) ||
      (canvas.getContext(
        "experimental-webgl"
      ) as WebGLRenderingContext | null);

    if (!gl) {
      setWebGlSupported(false);
      return;
    }

    // Vertex Shader: Fullscreen quad
    const vsSource = `
      attribute vec2 a_position;
      void main() {
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    // Fragment Shader: Smooth, broad atmospheric light fields matching Beew Studio Design Club
    const fsSource = `
      precision mediump float;
      uniform vec2 u_resolution;
      uniform float u_time;

      vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

      float snoise(vec2 v) {
        const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                            -0.577350269189626, 0.024390243902439);
        vec2 i  = floor(v + dot(v, C.yy) );
        vec2 x0 = v -   i + dot(i, C.xx);
        vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
        vec4 x12 = x0.xyxy + C.xxzz;
        x12.xy -= i1;
        i = mod289(i);
        vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
              + i.x + vec3(0.0, i1.x, 1.0 ));
        vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
        m = m*m;
        m = m*m;
        vec3 x = 2.0 * fract(p * C.www) - 1.0;
        vec3 h = abs(x) - 0.5;
        vec3 ox = floor(x + 0.5);
        vec3 a0 = x - ox;
        m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
        vec3 g;
        g.x  = a0.x  * x0.x  + h.x  * x0.y;
        g.yz = a0.yz * x12.xz + h.yz * x12.yw;
        return 130.0 * dot(m, g);
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / u_resolution.xy;
        uv.y = 1.0 - uv.y;
        
        float aspect = u_resolution.x / u_resolution.y;
        vec2 p = uv;
        p.x *= aspect;

        float t = u_time * 0.22;

        // Broad, slow-moving atmospheric wave coordinates
        vec2 w1 = vec2(
          snoise(p * 0.9 + vec2(t * 0.12, t * 0.07)),
          snoise(p * 0.9 + vec2(-t * 0.08, t * 0.11))
        );

        vec2 w2 = vec2(
          snoise(p * 1.3 + 0.35 * w1 + vec2(2.3 + t * 0.10, 4.1 - t * 0.07)),
          snoise(p * 1.3 + 0.35 * w1 + vec2(7.8 - t * 0.08, 1.5 + t * 0.12))
        );

        // Soft spatial weight distributions matching Beew reference:
        // Top-left is dark charcoal.
        // Top-right has a soft violet/purple glow.
        // Center to bottom-right is an organic wave of electric blue and luminous cyan.
        float purpleGlow = smoothstep(0.05, 1.15, uv.x * 0.95 + (1.0 - uv.y) * 1.1 + 0.3 * w1.x);
        float cyanGlow = smoothstep(0.25, 1.25, uv.x * 1.15 + uv.y * 1.05 + 0.35 * w2.y);
        float blueField = smoothstep(0.15, 1.05, (uv.x + uv.y) * 0.85 + 0.25 * (w1.y + w2.x));
        float darkLeft = smoothstep(0.75, 0.1, uv.x + 0.25 * w1.x);

        // Colors
        vec3 c_black = vec3(0.035, 0.025, 0.07);        // Charcoal black
        vec3 c_deep_violet = vec3(0.24, 0.09, 0.48);     // Deep violet
        vec3 c_purple = vec3(0.60, 0.22, 0.90);          // Luminous purple
        vec3 c_blue = vec3(0.10, 0.38, 0.95);            // Electric royal blue
        vec3 c_cyan = vec3(0.00, 0.92, 1.00);            // Glowing cyan / teal

        // Soft atmospheric blending
        vec3 col = c_black;
        col = mix(col, c_deep_violet, purpleGlow * 0.75);
        col = mix(col, c_purple, smoothstep(0.3, 0.95, purpleGlow) * 0.85);
        col = mix(col, c_blue, blueField * 0.75);
        col = mix(col, c_cyan, smoothstep(0.35, 0.95, cyanGlow));

        // Negative space mask for natural dark depth
        col = mix(col, c_black, darkLeft * 0.82);

        // Fine monochromatic grain texture
        float grain = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.11;
        col += grain;

        gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
      }
    `;

    function createShader(
      glCtx: WebGLRenderingContext,
      type: number,
      source: string
    ) {
      const shader = glCtx.createShader(type);
      if (!shader) return null;
      glCtx.shaderSource(shader, source);
      glCtx.compileShader(shader);
      if (!glCtx.getShaderParameter(shader, glCtx.COMPILE_STATUS)) {
        console.error("Shader compile error:", glCtx.getShaderInfoLog(shader));
        glCtx.deleteShader(shader);
        return null;
      }
      return shader;
    }

    const vs = createShader(gl, gl.VERTEX_SHADER, vsSource);
    const fs = createShader(gl, gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) {
      setWebGlSupported(false);
      return;
    }

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("Program link error:", gl.getProgramInfoLog(program));
      return;
    }

    gl.useProgram(program);

    // Quad geometry
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    const positions = new Float32Array([
      -1, -1,
       1, -1,
      -1,  1,
      -1,  1,
       1, -1,
       1,  1,
    ]);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);

    const positionLocation = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    const resolutionLocation = gl.getUniformLocation(program, "u_resolution");
    const timeLocation = gl.getUniformLocation(program, "u_time");

    let animationFrameId: number;
    let isVisible = true;
    const startTime = performance.now();

    // Resize handler (sensible resolution scaling: clamp DPR at 1.5)
    const resize = () => {
      if (!container || !canvas) return;
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.floor(rect.width * dpr);
      const height = Math.floor(rect.height * dpr);

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = Math.max(width, 100);
        canvas.height = Math.max(height, 100);
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
    };

    resize();
    window.addEventListener("resize", resize);

    // IntersectionObserver to pause rendering when out of viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    // Main render loop
    const render = (now: number) => {
      if (isVisible) {
        const elapsed = (now - startTime) / 1000.0;
        const t = prefersReducedMotion ? 0.0 : elapsed;

        gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
        gl.uniform1f(timeLocation, t);

        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    // Cleanup resources on unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      observer.disconnect();

      if (gl) {
        gl.deleteBuffer(positionBuffer);
        gl.deleteProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      }
    };
  }, []);

  return (
    <div
      id={id}
      ref={containerRef}
      className={`relative rounded-[28px] overflow-hidden ${
        webGlSupported ? "bg-[#070614]" : "design-club-card-gradient"
      } ${className}`}
    >
      {/* Background WebGL Shader Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none rounded-[28px] z-0"
        style={{ display: webGlSupported ? "block" : "none" }}
      />

      {/* Static Fallback Grain Texture if WebGL is unavailable */}
      {!webGlSupported && (
        <div className="absolute inset-0 dark-card-noise pointer-events-none rounded-[28px] z-0" />
      )}

      {/* Foreground Content */}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};
