var e={uniforms:{tDiffuse:{value:null},uSplit:{value:0},uPosterize:{value:0},uEdgeInk:{value:0},uComicMode:{value:0},uTime:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uSplit;
    uniform float uPosterize;
    uniform float uEdgeInk;
    uniform float uComicMode;
    uniform float uTime;
    varying vec2 vUv;

    float h21(vec2 p) {
      p = fract(p * vec2(127.1, 311.7));
      p += dot(p, p + 34.23);
      return fract(p.x * p.y);
    }

    // Signed distance to a single sharp triangular wedge (NO radial sin/daisy petals!)
    float triMask(vec2 p, vec2 a, vec2 b, vec2 c) {
      vec2 ab = b - a, bc = c - b, ca = a - c;
      vec2 ap = p - a, bp = p - b, cp = p - c;
      float s1 = ab.x * ap.y - ab.y * ap.x;
      float s2 = bc.x * bp.y - bc.y * bp.x;
      float s3 = ca.x * cp.y - ca.y * cp.x;
      float inside = step(0.0, s1) * step(0.0, s2) * step(0.0, s3)
                   + step(s1, 0.0) * step(s2, 0.0) * step(s3, 0.0);
      return clamp(inside, 0.0, 1.0);
    }

    // Compact asymmetrical 4-spike white diagonal tear echoing witness-vfx-05!
    float witnessWhiteTear(vec2 uv) {
      vec2 c = vec2(0.50, 0.77);
      vec2 p = uv - c;
      float w1 = triMask(p, vec2(-0.27, -0.02), vec2( 0.25,  0.09), vec2(-0.02, -0.07));
      float w2 = triMask(p, vec2(-0.18,  0.08), vec2( 0.14,  0.01), vec2(-0.08, -0.10));
      float w3 = triMask(p, vec2( 0.02,  0.07), vec2( 0.22, -0.08), vec2(-0.05, -0.01));
      float w4 = triMask(p, vec2(-0.23,  0.04), vec2(-0.04,  0.11), vec2( 0.04, -0.04));
      return clamp(w1 + w2 + w3 + w4, 0.0, 1.0);
    }

    void main() {
      vec2 centered = vUv - 0.5;
      float r2 = dot(centered, centered);

      float activeSplit = uSplit + uComicMode * 0.0012;
      if (activeSplit < 0.0002 && uPosterize < 0.005 && uEdgeInk < 0.005 && uComicMode < 0.5) {
        gl_FragColor = texture2D(tDiffuse, vUv);
        return;
      }

      // Silkscreen RGB Misregister bleed
      vec2 dir = centered * (0.45 + uComicMode * 0.75) + vec2(0.55, 0.0);
      vec2 off = dir * activeSplit;
      float cr = texture2D(tDiffuse, clamp(vUv + off, vec2(0.001), vec2(0.999))).r;
      vec4 base = texture2D(tDiffuse, vUv);
      float cb = texture2D(tDiffuse, clamp(vUv - off, vec2(0.001), vec2(0.999))).b;
      vec3 col = vec3(cr, base.g, cb);

      if (uComicMode > 0.5 && uPosterize <= 0.005) {
        float fineGrain = (h21(gl_FragCoord.xy + floor(uTime * 12.0) * 19.3) - 0.5) * 0.030;
        col += fineGrain;
      }

      // TRUE witness-vfx-05 grainy hot-magenta 2D impact flash!
      if (uPosterize > 0.005 && uComicMode > 0.5) {
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        float g1 = h21(floor(gl_FragCoord.xy) + floor(uTime * 24.0) * 43.7);
        float g2 = h21(floor(gl_FragCoord.xy * 0.5) + floor(uTime * 18.0) * 17.1);
        float heavyGrain = ((g1 * 0.65 + g2 * 0.35) - 0.5) * 0.24;

        vec3 hotPink   = vec3(0.96, 0.14, 0.56); // dominant witness-vfx-05 background!
        vec3 deepPlum  = vec3(0.16, 0.03, 0.12); // stark silhouette blacks
        vec3 acidGreen = vec3(0.14, 0.60, 0.22); // surgical accent silhouette
        vec3 crimson   = vec3(0.82, 0.08, 0.20); // high-gradient silhouette edge
        vec3 starkWht  = vec3(0.99, 0.99, 0.96);

        float edge = abs(dFdx(lum)) + abs(dFdy(lum));
        // Background flats (sky/road/midtones) ALL flood blazing grainy hot-magenta!
        vec3 graphic = hotPink;
        if (lum < 0.075) {
          graphic = deepPlum;
        } else if (edge > 0.042) {
          graphic = lum < 0.32 ? crimson : acidGreen;
        } else if (lum > 0.78) {
          graphic = mix(hotPink * 1.15, starkWht, smoothstep(0.82, 0.96, lum));
        }

        // Compact asymmetrical 4-spike white diagonal tear directly behind the upper impact word
        float tear = witnessWhiteTear(vUv);
        graphic = mix(graphic, starkWht, tear * 0.94);
        graphic += heavyGrain;

        col = mix(col, graphic, clamp(uPosterize * 0.90, 0.0, 0.90));
      }

      if (uEdgeInk > 0.005) {
        float vig = smoothstep(0.22, 0.78, r2 * 2.4);
        vec3 vigCol = mix(vec3(0.02, 0.02, 0.04), vec3(0.18, 0.02, 0.14), uComicMode);
        col = mix(col, vigCol, vig * uEdgeInk * (0.22 + uComicMode * 0.24));
      }

      gl_FragColor = vec4(col, base.a);
    }
  `};export{e as ImpactShiftShader};