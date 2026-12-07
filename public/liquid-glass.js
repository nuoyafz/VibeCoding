/*!
 * YetaiBoli · 液态玻璃 / Liquid Glass  (WebGL2)
 * 高度图 → 法线 → 折射(RGB 色散) → 菲涅尔高光 → 焦散
 *
 * 用法：
 *   <script src="./liquid-glass.js"></script>
 *   const glass = LiquidGlass.create(canvas, { waist: 0 });
 *   glass.setParams({ dome: 0.08 });
 *   glass.setBackground(myCanvas);
 *
 * 世界坐标：画面高度 = 2（y 从 -1 到 1），宽度按画布比例自适应。
 * 默认腰部收缩 waist = 0，即标准胶囊。
 */
(function (root) {
  'use strict';

  /* ---------------- 顶点：全屏三角形 ---------------- */
  var VERT = `#version 300 es
void main(){
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

  /* ---------------- 片元：全部光学 ---------------- */
  var FRAG = `#version 300 es
precision highp float;
out vec4 fragColor;

uniform vec4      uRect;        // 绘制区域 x,y,w,h（设备像素，原点左下）
uniform sampler2D uBack;        // 桌面贴图
uniform float     uBackAspect;  // 贴图 宽/高
uniform float     uScale;       // 画面缩放（>1 缩小物体）
uniform vec2      uPos;         // 玻璃位置
uniform vec3      uShape;       // 半宽、半高、圆角
uniform float     uWaist;       // 腰部收缩
uniform float     uRim;         // 圆弧边宽度
uniform float     uHeight;      // 玻璃高度
uniform float     uDome;        // 平台微凸
uniform float     uIor;         // 折射率
uniform float     uDisp;        // 色散
uniform float     uThick;       // 厚度（决定折射位移量）
uniform float     uSpecI;       // 高光强度
uniform float     uCausI;       // 焦散强度
uniform float     uShadI;       // 阴影强度
uniform float     uRough;       // 磨砂
uniform vec2      uLight;       // 光源 xy
uniform int       uMode;        // 0 合成 / 1 高度 / 2 法线 / 3 折射 / 4 高光 / 5 色散 / 6 阴影焦散

const vec3 I = vec3(0.0, 0.0, -1.0);

/* ---------- 形状：圆角矩形 + 腰部收缩 ---------- */
float sdShape(vec2 q){
  float wk = exp(-(q.x*q.x) / (uShape.x*uShape.x*0.32));
  q.y *= 1.0 / (1.0 - uWaist*wk);
  vec2 d = abs(q) - uShape.xy + uShape.z;
  return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)) - uShape.z;
}

/* ---------- 高度图：中间平台，边缘四分之一圆收边 ---------- */
float heightAt(vec2 q){
  float d = sdShape(q);
  if(d > 0.0) return 0.0;
  float t = clamp(-d/max(uRim, 1e-4), 0.0, 1.0);
  float arc = sqrt(max(1.0 - (1.0-t)*(1.0-t), 0.0));
  float h = uHeight*arc;
  vec2 u = q/uShape.xy;
  return h + uDome * max(0.0, 1.0 - dot(u,u));
}

/* ---------- 法线：对高度求梯度 ---------- */
vec3 normalAt(vec2 q, float e){
  float dx = heightAt(q+vec2(e,0.0)) - heightAt(q-vec2(e,0.0));
  float dy = heightAt(q+vec2(0.0,e)) - heightAt(q-vec2(0.0,e));
  return normalize(vec3(-dx/(2.0*e), -dy/(2.0*e), 1.0));
}

/* ---------- 桌面取样：LOD 走屏幕映射，避免折射导数炸掉 mipmap ---------- */
vec2 gUVx, gUVy;

vec3 back(vec2 w){
  vec2 uv = vec2(0.5) + vec2(w.x*0.5/uBackAspect, w.y*0.5);
  return textureGrad(uBack, clamp(uv, vec2(0.002), vec2(0.998)), gUVx, gUVy).rgb;
}

vec3 backBlur(vec2 w, float r){
  if(r < 0.0006) return back(w);
  vec3 s = back(w);
  s += back(w + vec2( r, 0.0));
  s += back(w + vec2(-r, 0.0));
  s += back(w + vec2(0.0, r));
  s += back(w + vec2(0.0,-r));
  s += back(w + vec2(r*0.707,  r*0.707));
  s += back(w + vec2(-r*0.707,-r*0.707));
  return s / 7.0;
}

/* ---------- 折射位移：法线越斜，背景推得越远（平滑饱和，永不折返） ---------- */
vec2 lensOff(vec3 N, float k){
  float s = length(N.xy);
  if(s < 1e-5) return vec2(0.0);
  float sat = s / (1.0 + 2.2*s);
  return (N.xy/s) * sat * k;
}

/* ---------- 程序化影棚：玻璃反射的就是它 ---------- */
vec3 envSample(vec3 R){
  float up   = clamp(R.y*0.5 + 0.5, 0.0, 1.0);
  float side = clamp(R.x*0.5 + 0.5, 0.0, 1.0);
  vec3  c = mix(vec3(0.30,0.33,0.38), vec3(0.94), smoothstep(0.28, 0.90, up));
  c += vec3(0.34) * smoothstep(0.70, 1.0, up) * (1.0 - smoothstep(0.30, 0.85, abs(R.x)));
  c += vec3(0.09,0.10,0.12) * smoothstep(0.62, 1.0, side);
  return c;
}

void main(){
  vec2 sz   = uRect.zw;
  vec2 frag = gl_FragCoord.xy - uRect.xy;
  float asp = sz.x/sz.y;
  vec2 p = (frag*2.0 - sz)/sz.y * uScale;
  vec2 q = p - uPos;

  gUVx = dFdx(p) * vec2(0.5/uBackAspect, 0.5);
  gUVy = dFdy(p) * vec2(0.5/uBackAspect, 0.5);

  float d = sdShape(q);

  /* ===== 桌面 ===== */
  vec3 bg = back(p);

  vec2  ldir  = normalize(uLight + 1e-5);
  vec2  shOff = -ldir * 0.115;
  float dsh   = sdShape(q - shOff);
  bg *= 1.0 - 0.30 * smoothstep(0.20, -0.03, dsh) * uShadI;

  float con = exp(-pow(max(d, 0.0)/0.042, 2.0));            /* 接触阴影 */
  bg *= 1.0 - 0.16 * con * uShadI;

  float ring  = exp(-pow((d - 0.036)/0.018, 2.0));          /* 焦散亮斑 */
  float sideB = clamp(dot(normalize(q + 1e-5), -ldir), -1.0, 1.0);
  vec3  causC = mix(vec3(0.86,0.98,0.97), vec3(1.0,0.90,0.98), 0.5 + 0.5*sin(q.x*7.0 + q.y*5.0));
  bg += causC * ring * smoothstep(0.0, 0.9, sideB) * 0.46 * uCausI;

  /* ===== 玻璃 ===== */
  float h  = heightAt(q);
  vec3  Nh = normalAt(q, 0.0050);

  vec3  Tr  = refract(I, Nh, 1.0/uIor);
  float tir = step(dot(Tr,Tr), 1e-5);

  float kb = uThick*1.25 + h*0.75;
  vec2 oR = lensOff(Nh, kb*(1.0 - 0.035*uDisp));
  vec2 oG = lensOff(Nh, kb);
  vec2 oB = lensOff(Nh, kb*(1.0 + 0.050*uDisp));

  vec3 refr = vec3(
    backBlur(p + oR, uRough).r,
    backBlur(p + oG, uRough).g,
    backBlur(p + oB, uRough).b
  );

  /* 菲涅尔：正对几乎全透，掠射几乎全反 */
  float NdV = clamp(Nh.z, 0.0, 1.0);
  float F   = 0.045 + 0.955 * pow(1.0 - NdV, 5.0);
  vec3  envC = envSample(reflect(I, Nh));

  /* 轮廓光：只有边缘吃到，上半亮下半暗 —— 玻璃的体积感全在这 */
  float sN      = length(Nh.xy);
  float rimMask = smoothstep(0.05, 0.50, sN);
  vec3  Lup     = normalize(vec3(-0.34, 0.86, 0.38));
  float softL   = pow(max(dot(Nh, Lup), 0.0), 3.0);
  float keyL    = pow(max(dot(Nh, normalize(vec3(uLight*0.80, 0.78))), 0.0), 46.0);
  vec3  specCol = envC * F * 1.05 + vec3((softL*0.52 + keyL*1.30) * rimMask);

  vec3 glass = refr * (1.0 - 0.30*F);
  glass = mix(glass, vec3(0.035,0.040,0.052), tir*0.72);
  glass = mix(glass, glass*vec3(0.94,0.985,1.0), 0.55*(1.0-NdV));
  glass *= mix(0.985, 0.885, smoothstep(0.20, -0.95, Nh.y));
  glass += specCol * uSpecI;

  /* ===== 合成 ===== */
  float m = smoothstep(0.0050, -0.0050, d);
  vec3 col = mix(bg, glass, m);

  float dl = d/0.0055;
  col *= 1.0 - 0.30*exp(-dl*dl);                        /* 最外一圈细暗线 */

  float el  = (d + 0.015)/0.0072;                       /* 切边高光 */
  float elD = 0.30 + 0.85*clamp(dot(normalize(q + 1e-5), normalize(vec2(-0.52, 0.66))), 0.0, 1.0);
  col += vec3(1.0) * exp(-el*el) * 0.50 * elD;

  /* ===== 分解视图 ===== */
  if(uMode == 1){
    float v = clamp(h/max(uHeight + uDome, 1e-3), 0.0, 1.0);
    vec3 c = vec3(pow(v, 0.9));
    float band = abs(fract(v*9.0) - 0.5);
    c = mix(c, c*0.72, smoothstep(0.5, 0.47, band)*0.55);
    col = mix(vec3(0.945), c, m);
  } else if(uMode == 2){
    col = mix(vec3(0.945), Nh*0.5 + 0.5, m);
  } else if(uMode == 3){
    col = mix(back(p), refr, m);
  } else if(uMode == 4){
    col = mix(vec3(0.10,0.105,0.115), clamp(specCol*uSpecI, 0.0, 1.0), m);
  } else if(uMode == 5){
    vec2 eR = lensOff(Nh, kb*(1.0 - 0.22));
    vec2 eG = lensOff(Nh, kb);
    vec2 eB = lensOff(Nh, kb*(1.0 + 0.28));
    vec3 c = vec3(back(p+eR).r, back(p+eG).g, back(p+eB).b);
    col = mix(vec3(0.09,0.095,0.105), c + specCol*0.9, m);
  } else if(uMode == 6){
    col = mix(bg, vec3(0.855,0.862,0.872), m*0.92);
  }

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;

  /* ---------------- 默认参数 ---------------- */
  var DEFAULTS = {
    width: 0.88, height: 0.30, radius: 0.30, waist: 0,
    rim: 0.130, lift: 0.135, dome: 0.050,
    ior: 1.50, dispersion: 1.0, thickness: 0.100, roughness: 0,
    specular: 1.0, caustics: 0.95, shadow: 1.0,
    light: [-0.55, 0.62],
    zoom: 1, autoFit: true,
    position: [0, 0], draggable: true,
    background: null, view: 'real'
  };

  var VIEWS = { real:0, height:1, normal:2, refract:3, specular:4, dispersion:5, shadow:6 };

  var PRESETS = {
    capsule:  {},
    icon:     { width: 0.30, height: 0.30, radius: 0.135, rim: 0.075, lift: 0.085, dome: 0.030, thickness: 0.060 },
    button:   { width: 0.42, height: 0.115, radius: 0.115, rim: 0.050, lift: 0.060, dome: 0.020, thickness: 0.045 },
    lens:     { width: 0.40, height: 0.40, radius: 0.40, rim: 0.230, lift: 0.120, dome: 0.120, thickness: 0.140 },
    bar:      { width: 0.92, height: 0.085, radius: 0.085, rim: 0.040, lift: 0.050, dome: 0.014, thickness: 0.040 }
  };

  /* ---------------- 默认桌面：摄影棚灰台 ---------------- */
  function studioBackdrop(w, h){
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    var g = c.getContext('2d');
    var grad = g.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#dfe3e9');
    grad.addColorStop(.45, '#cfd5dd');
    grad.addColorStop(1, '#bcc4cf');
    g.fillStyle = grad; g.fillRect(0, 0, w, h);

    var vg = g.createRadialGradient(w*.5, h*.44, h*.10, w*.5, h*.46, h);
    vg.addColorStop(0, 'rgba(255,255,255,.42)');
    vg.addColorStop(.45, 'rgba(255,255,255,0)');
    vg.addColorStop(1, 'rgba(74,90,114,.38)');
    g.fillStyle = vg; g.fillRect(0, 0, w, h);

    g.strokeStyle = 'rgba(24,32,44,.05)'; g.lineWidth = 2;
    var step = Math.max(32, Math.round(w/32));
    for (var x = 0; x <= w; x += step){ g.beginPath(); g.moveTo(x,0); g.lineTo(x,h); g.stroke(); }
    for (var y = 0; y <= h; y += step){ g.beginPath(); g.moveTo(0,y); g.lineTo(w,y); g.stroke(); }

    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#1b212a';
    g.font = '800 ' + Math.round(h*0.19) + 'px Georgia, "Times New Roman", serif';
    g.fillText('LIQUID', w/2, h*0.30);
    g.fillText('GLASS',  w/2, h*0.48);
    g.font = '700 ' + Math.round(h*0.14) + 'px "PingFang SC","Microsoft YaHei",sans-serif';
    g.fillText('液态玻璃', w/2, h*0.65);
    g.fillStyle = '#5c6674';
    g.font = '400 ' + Math.round(h*0.033) + 'px system-ui,"PingFang SC",sans-serif';
    g.fillText('拖着它从文字上划过，字会被放大、被弯过去', w/2, h*0.735);

    var cols = ['#ff5b5b','#ffb45b','#ffe45b','#5bff9c','#5bd8ff','#7b6bff','#ff6bde'];
    g.globalAlpha = .9;
    for (var i = 0; i < cols.length; i++){
      g.fillStyle = cols[i];
      var bx = w*0.74 + (i % 2) * w*0.062, by = h*0.15 + Math.floor(i/2) * h*0.122;
      g.beginPath();
      if (g.roundRect) g.roundRect(bx, by, w*0.045, w*0.045, w*0.011);
      else g.rect(bx, by, w*0.045, w*0.045);
      g.fill();
    }
    g.globalAlpha = 1;
    return c;
  }

  function compile(gl, type, src){
    var s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      throw new Error('[yetai-boli] shader: ' + gl.getShaderInfoLog(s));
    }
    return s;
  }

  function create(canvas, opts){
    var gl = canvas.getContext('webgl2', { antialias: true, alpha: false });
    if (!gl) throw new Error('[yetai-boli] 需要 WebGL2');

    var P = {};
    for (var k in DEFAULTS) P[k] = DEFAULTS[k];
    if (opts) for (var k2 in opts) P[k2] = opts[k2];

    var prog = gl.createProgram();
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      throw new Error('[yetai-boli] link: ' + gl.getProgramInfoLog(prog));
    }
    gl.useProgram(prog);
    gl.bindVertexArray(gl.createVertexArray());

    var names = ['uRect','uBack','uBackAspect','uScale','uPos','uShape','uWaist','uRim','uHeight',
                 'uDome','uIor','uDisp','uThick','uSpecI','uCausI','uShadI','uRough','uLight','uMode'];
    var U = {};
    for (var i = 0; i < names.length; i++) U[names[i]] = gl.getUniformLocation(prog, names[i]);

    var tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.uniform1i(U.uBack, 0);

    var backAspect = 2.0;

    function upload(src){
      var img = src;
      if (typeof src === 'function') img = src(2048, 1024);
      if (!img) img = studioBackdrop(2048, 1024);
      if (img.width > 2048){
        var s = 2048 / img.width;
        var c = document.createElement('canvas');
        c.width = 2048; c.height = Math.round(img.height * s);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        img = c;
      }
      backAspect = img.width / img.height;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.generateMipmap(gl.TEXTURE_2D);
    }
    upload(P.background);

    var pos = [P.position[0], P.position[1]];
    var drag = null, raf = 0, alive = true, paused = false, dirty = true, lastScale = 1;

    function schedule(){
      if (!alive || paused || raf) return;
      raf = requestAnimationFrame(draw);
    }

    /* ---- 拖动 ---- */
    function onDown(e){
      if (!P.draggable) return;
      canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
      drag = [e.offsetX, e.offsetY, pos[0], pos[1]];
      dirty = true; schedule();
    }
    function onMove(e){
      if (!drag || !P.draggable) return;
      var r = canvas.getBoundingClientRect();
      var k = 2 * lastScale / r.height;
      pos[0] = drag[2] + (e.offsetX - drag[0]) * k;
      pos[1] = drag[3] - (e.offsetY - drag[1]) * k;
      if (P.onMove) P.onMove(pos[0], pos[1]);
      dirty = true; schedule();
    }
    function onUp(){ drag = null; dirty = true; schedule(); }
    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);

    var ro = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(function (){ dirty = true; schedule(); })
      : null;
    if (ro) ro.observe(canvas);

    function draw(){
      raf = 0;
      if (!alive || paused) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      var cw = canvas.clientWidth || canvas.width;
      var ch = canvas.clientHeight || canvas.height;
      if (!cw || !ch) return;
      var W = Math.round(cw * dpr), H = Math.round(ch * dpr);
      if (canvas.width !== W || canvas.height !== H){ canvas.width = W; canvas.height = H; }

      var scale = P.zoom;
      if (P.autoFit && cw < 760) scale *= 1.55;
      lastScale = scale;

      gl.useProgram(prog);
      gl.viewport(0, 0, W, H);
      gl.clearColor(0.93, 0.935, 0.945, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);

      var sc = Math.max(0.58, Math.min(1.0, (cw / ch) / 2.05));
      gl.uniform4f(U.uRect, 0, 0, W, H);
      gl.uniform1f(U.uBackAspect, backAspect);
      gl.uniform1f(U.uScale, scale);
      gl.uniform2f(U.uPos, pos[0], pos[1]);
      gl.uniform3f(U.uShape, P.width*sc, P.height*sc, P.radius*sc);
      gl.uniform1f(U.uWaist, P.waist);
      gl.uniform1f(U.uRim, P.rim);
      gl.uniform1f(U.uHeight, P.lift);
      gl.uniform1f(U.uDome, P.dome);
      gl.uniform1f(U.uIor, P.ior);
      gl.uniform1f(U.uDisp, P.dispersion);
      gl.uniform1f(U.uThick, P.thickness);
      gl.uniform1f(U.uSpecI, P.specular);
      gl.uniform1f(U.uCausI, P.caustics);
      gl.uniform1f(U.uShadI, P.shadow);
      gl.uniform1f(U.uRough, P.roughness);
      gl.uniform2f(U.uLight, P.light[0], P.light[1]);
      gl.uniform1i(U.uMode, VIEWS[P.view] || 0);

      gl.drawArrays(gl.TRIANGLES, 0, 3);
      dirty = false;
      if (drag) schedule();
    }
    schedule();

    return {
      params: P,
      setParams: function (o){ for (var k in o) P[k] = o[k]; dirty = true; schedule(); return this; },
      usePreset: function (name){
        var pr = PRESETS[name]; if (!pr) return this;
        for (var k in pr) P[k] = pr[k];
        dirty = true; schedule();
        return this;
      },
      setBackground: function (src){ P.background = src; upload(src); dirty = true; schedule(); return this; },
      pose: function (x, y){ pos[0] = x; pos[1] = y; dirty = true; schedule(); return this; },
      get position(){ return { x: pos[0], y: pos[1] }; },
      setView: function (v){ P.view = v; dirty = true; schedule(); return this; },
      setPaused: function (v){ paused = !!v; if (!paused && dirty) schedule(); return this; },
      resize: function (){ dirty = true; schedule(); return this; },
      render: function (){ dirty = true; schedule(); },
      destroy: function (){
        alive = false;
        if (raf) cancelAnimationFrame(raf);
        if (ro) ro.disconnect();
        canvas.removeEventListener('pointerdown', onDown);
        canvas.removeEventListener('pointermove', onMove);
        canvas.removeEventListener('pointerup', onUp);
        canvas.removeEventListener('pointercancel', onUp);
        gl.deleteTexture(tex); gl.deleteProgram(prog);
      }
    };
  }

  root.LiquidGlass = {
    create: create,
    presets: PRESETS,
    defaults: DEFAULTS,
    studioBackdrop: studioBackdrop
  };
})(typeof window !== 'undefined' ? window : this);
