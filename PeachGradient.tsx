// Copyright (c) 2026 zhengAnBin
// SPDX-License-Identifier: LicenseRef-MITNC-1.1
'use client';

import * as React from 'react';

export interface PeachGradientProps {
  /** 主题色和底色，支持 #RGB 或 #RRGGBB。 */
  color?: string;
  baseColor?: string;
  /** 1 = 原速，约 6.08 秒一轮；0 = 静止；负数 = 倒放。 */
  speed?: number;
  paused?: boolean;
  /** 可选：传入 0～1 直接控制进度，取代内部时钟。 */
  progress?: number;
  respectReducedMotion?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

const PERIOD_MS = 6080;
const PEACH = '#f9caae';
const WHITE = '#fdfdfd';

// 拟合自参考视频的软色斑。每行：半径 X/Y、旋转角、中心 X/Y、权重，
// 之后是 1～3 次谐波的 sin / cos 系数（三元组依次控制 X、Y 和权重）。
// 左上、左侧和右下独立运动；负权重用于雕出白色留空区域。
const SPOTS = [
  [0.1684, 0.2741, 0.2511, -0.0297, 0.0102, 0.3894, -0.0075, -0.0425, 0.2861, -0.004, 0.0526, -0.0062, 0.0033, 0.0095, -0.0673, -0.0097, -0.0395, -0.1227, 0.0005, 0.0095, 0.0104, -0.0099, 0.0087, 0.0862],
  [0.3214, 0.144, -0.0396, 0.2484, -0.0322, 0.9695, 0.0272, 0.0128, 0.0319, -0.0004, 0.0165, 0.0753, 0.0072, -0.0111, 0.0608, -0.0312, 0.0118, 0.0473, 0.0059, 0.0013, -0.0728, 0.0172, -0.0071, -0.0227],
  [0.1465, 0.1551, 0.5012, 0.559, 0.0579, 0.3892, -0.0263, 0.0116, 0.0082, -0.003, -0.0423, 0.0185, -0.0128, 0.0154, 0.043, -0.0132, -0.0314, 0.0964, 0.0045, 0.0065, -0.0198, -0.0019, 0.0177, -0.0123],
  [0.1445, 0.0825, -1.2229, 0.7062, -0.0264, 0.567, 0.0001, 0.0066, -0.0327, -0.0014, 0.026, -0.0653, -0.0035, 0.0056, 0.066, 0.0086, -0.0116, 0.0328, 0.003, -0.0086, 0.0342, -0.0017, -0.0044, -0.0004],
  [0.1259, 0.0932, -0.3493, 0.9546, 0.0326, 0.3073, 0.0564, 0.0158, 0.043, 0.0359, -0.0153, 0.0302, -0.0142, -0.0035, 0.0289, 0.019, 0.0046, 0.0355, 0.0046, 0.0042, -0.0002, 0.0072, -0.006, 0.0315],
  [0.1633, 0.1111, -0.0112, 0.2234, 0.1639, 0.3607, -0.0183, 0.0237, 0.0601, -0.0376, 0.0164, -0.0221, 0.0137, -0.0121, 0.0384, -0.0118, 0.0129, 0.054, 0.001, -0.0012, -0.0148, 0.0154, -0.0111, 0.0161],
  [0.1274, 0.1122, -0.1348, 0.119, 0.2667, 0.0087, -0.0037, -0.0238, -0.0359, -0.0159, -0.0007, -0.1131, -0.0019, -0.0218, -0.1015, -0.0245, -0.0216, -0.1596, 0.011, -0.009, 0.019, 0.0004, -0.0131, 0.0197],
  [0.126, 0.1046, 0.6961, 0.0762, 0.4858, 0.237, -0.048, 0.0464, 0.0676, -0.0159, -0.013, 0.1293, 0.0515, -0.0029, 0.0558, 0.0228, 0.0232, 0.0424, -0.0085, -0.0139, 0.041, 0.0019, -0.0031, 0.0433],
  [0.0874, 0.1974, -0.091, -0.0152, 0.6975, 0.2285, -0.0393, -0.0063, 0.0557, 0.0176, 0.0794, -0.0106, 0.0156, -0.0271, 0.0215, -0.0051, -0.0493, 0.0404, -0.003, -0.0061, -0.0039, -0.0026, -0.0104, -0.0116],
  [0.1613, 0.0623, -1.0207, 0.1698, 0.8258, 0.2491, -0.0531, -0.0441, -0.1166, 0.0326, 0.0028, -0.0582, 0.0285, -0.0437, -0.0059, 0.0412, -0.0132, 0.0256, 0.0013, 0.0147, -0.024, 0.008, 0.0016, 0.0272],
  [0.4098, 0.1295, -0.0917, 0.0207, 0.9822, 0.2359, -0.0483, -0.0271, -0.0839, 0.0469, 0.033, -0.0282, -0.0251, 0.0156, 0.0715, -0.0008, 0.0066, -0.0259, -0.0105, -0.0138, 0.0086, -0.0006, 0.0017, 0.0163],
  [0.7809, 0.2738, -0.5714, 0.7291, 1.0244, 1.2273, -0.032, 0.0169, 0.0207, 0.0279, -0.0311, -0.0486, 0.0049, 0.0022, -0.0001, 0.0164, -0.0116, 0.0084, -0.0004, 0.0026, -0.0023, 0.0093, -0.0066, 0.0037],
  [0.2476, 0.1289, 0.0636, 1.0253, 0.6253, 0.3124, 0.0699, -0.0304, 0.1622, 0.0253, -0.0985, 0.3856, 0.0058, -0.0081, 0.049, 0.0126, -0.0289, -0.0947, 0.0071, 0.0129, -0.0384, 0.0192, 0.0166, 0.0706],
  [0.1448, 0.1837, -0.3996, 0.7943, 0.6711, 0.4235, 0.018, 0.0129, 0.0422, 0.024, -0.0062, 0.0196, 0.0053, -0.0013, 0.0511, -0.0038, -0.0218, 0.0563, -0.0025, -0.0075, 0.0146, -0.0135, -0.0102, -0.048],
  [0.1948, 0.1069, -0.8438, 0.5107, 0.7121, 0.5296, 0.0205, -0.0096, 0.011, 0.0154, -0.0128, -0.0484, 0.0011, -0.0033, -0.041, -0.0043, -0.0029, -0.0326, -0.0014, -0.0004, -0.0281, -0.0024, -0.0013, 0.0019],
  [0.0969, 0.2302, 0.2715, 0.3655, 0.9759, 0.6121, 0.005, -0.0164, -0.013, 0.0047, -0.0392, -0.0732, -0.0056, -0.0017, -0.0406, -0.0017, 0.003, 0.0129, -0.0036, 0.0057, -0.0065, 0.0028, -0.0082, -0.0408],
  [0.14, 0.5152, 0.5444, 0.4088, 0.7468, -0.5257, 0.0853, -0.0912, 0.0948, 0.0451, -0.0722, 0.0739, -0.0041, -0.0362, -0.0201, -0.0142, 0.0035, 0.0446, -0.0077, -0.0011, 0.0278, 0.0098, -0.025, -0.0198],
  [0.0855, 0.0732, 1.7247, 0.8517, 0.5647, -0.1308, -0.0213, -0.0119, -0.1283, -0.0438, -0.0442, 0.1036, 0.0181, -0.0003, -0.002, 0.026, -0.03, 0.1494, -0.0082, 0.0031, 0.0131, -0.0106, 0.0135, 0.0248],
  [0.0939, 0.1033, -0.1115, 0.0954, 0.0489, -0.0004, -0.0356, 0.0433, 0.1308, 0.0127, -0.0107, -0.1091, 0.0082, -0.0151, -0.0424, -0.0008, -0.0058, 0.0146, -0.0003, 0.0063, 0.0412, 0.0017, -0.0027, -0.0093],
  [0.1624, 0.0949, 0.2616, 0.4727, 0.0331, -0.1798, -0.036, -0.0152, -0.2043, -0.0221, -0.0246, -0.0923, 0, 0.0011, -0.0403, 0.0042, -0.0067, -0.1057, 0.0054, 0.0019, 0.0244, -0.0069, 0.0018, 0.0148],
  [0.2869, 0.051, -0.0471, 0.5709, 0.5723, 0.1334, 0.0062, 0.024, 0.0747, 0.0394, -0.0074, -0.0036, -0.0043, -0.0092, -0.032, 0.0127, -0.0006, -0.046, 0.0015, -0.0021, -0.0129, 0.0013, -0.0113, 0.0279],
  [0.2425, 0.0937, 0.0467, 0.8938, 0.4983, -0.2585, 0.0077, -0.0099, -0.0085, 0.021, -0.0725, -0.0805, 0.0115, -0.008, -0.0166, 0.0272, 0.0058, -0.1009, 0.0067, 0.0035, -0.0554, 0.0141, 0.0064, -0.0364],
  [0.0487, 0.1397, 0.2684, 0.2995, 0.9321, -0.09, -0.0228, 0.064, -0.1336, 0.0093, -0.0586, -0.1802, -0.0014, 0.0027, 0.0482, 0.0048, -0.0074, -0.0032, 0.0011, 0.0062, 0.0166, -0.0025, 0.0102, -0.0044],
];

const VERTEX = `#version 300 es
out vec2 uv;
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 2.0 : 0.0, gl_VertexID == 2 ? 2.0 : 0.0);
  uv = vec2(p.x, 1.0 - p.y);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 fragColor;
const int N = ${SPOTS.length};
uniform vec3 spot[N];
uniform mat2 axes[N];
uniform vec3 base, tint;

void main() {
  float field = 0.0;
  for (int i = 0; i < N; ++i) {
    vec2 d = axes[i] * (uv - spot[i].xy);
    field += spot[i].z * exp(-dot(d, d));
  }
  vec3 rgb = mix(base, tint, smoothstep(0.0, 1.0, field));
  // 固定于像素的亚色阶抖动，减少浅色渐变的条带，不随时间闪烁。
  float noise = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  fragColor = vec4(rgb + (noise - 0.5) / 255.0, 1.0);
}`;

function hex(input: string, fallback: string) {
  if (/^#[\da-f]{6}$/i.test(input)) return input;
  if (/^#[\da-f]{3}$/i.test(input)) return input.replace(/[\da-f]/gi, '$&$&');
  return fallback;
}

function rgb(h: string) {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function createRenderer(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) { gl.deleteProgram(program); return null; }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn('PeachGradient:', gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  const loc = (name: string) => gl.getUniformLocation(program, name);
  const spots = loc('spot[0]'), base = loc('base'), tint = loc('tint');
  const axes = SPOTS.flatMap(([rx, ry, angle]) => {
    const c = Math.cos(angle), s = Math.sin(angle);
    return [c / rx, -s / ry, s / rx, c / ry];
  });
  gl.uniformMatrix2fv(loc('axes[0]'), false, axes);

  // 动画系数只在每帧计算一次，不在每个片元里重复求三角函数。
  const values = new Float32Array(SPOTS.length * 3);
  const waves = new Float32Array(6);
  return {
    colors(bg: string, fg: string) {
      gl.uniform3fv(base, rgb(bg));
      gl.uniform3fv(tint, rgb(fg));
    },
    draw(progress: number) {
      for (let k = 0; k < 3; k++) {
        const a = progress * 2 * Math.PI * (k + 1);
        waves[2 * k] = Math.sin(a);
        waves[2 * k + 1] = Math.cos(a);
      }
      for (let i = 0; i < SPOTS.length; i++) {
        const row = SPOTS[i];
        for (let j = 0; j < 3; j++) {
          let v = row[3 + j];
          for (let k = 0; k < waves.length; k++) v += waves[k] * row[6 + 3 * k + j];
          values[i * 3 + j] = v;
        }
      }
      gl.uniform3fv(spots, values);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() { gl.useProgram(null); gl.deleteProgram(program); },
  };
}

type Settings = { bg: string; fg: string; speed: number; progress?: number; reduce: boolean };

function mount(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', { antialias: false, depth: false, alpha: true });
  if (!gl) return null; // 保留 CSS 静态渐变
  let renderer = createRenderer(gl);
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  let opts: Settings = { bg: WHITE, fg: PEACH, speed: 1, reduce: true };
  let phase = 0, frame = 0, previous = 0;
  let inView = true;

  function tick(now: number) {
    if (!renderer) return;
    if (previous) phase = (phase + (now - previous) * opts.speed / PERIOD_MS) % 1;
    previous = now;
    renderer.draw(phase);
    frame = requestAnimationFrame(tick);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    previous = 0;
    if (!renderer || !inView || document.hidden || !canvas.width || !canvas.height) return;
    if (opts.progress !== undefined) phase = opts.progress % 1;
    renderer.colors(opts.bg, opts.fg);
    renderer.draw(phase);
    if (opts.progress === undefined && opts.speed && !(opts.reduce && media.matches)) {
      frame = requestAnimationFrame(tick);
    }
  }
  function resize() {
    if (!gl) return;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    // 背景没有硬边，超高清屏也不必按物理分辨率逐像素绘制。
    const scale = Math.min(window.devicePixelRatio || 1, 1280 / Math.max(w, h, 1));
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    refresh();
  }
  function lost(event: Event) {
    event.preventDefault();
    cancelAnimationFrame(frame);
    renderer = null;
  }
  function restored() {
    if (gl) renderer = createRenderer(gl);
    resize();
  }
  const size = new ResizeObserver(resize);
  const visibility = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    refresh();
  });
  size.observe(canvas);
  visibility.observe(canvas);
  document.addEventListener('visibilitychange', refresh);
  media.addEventListener('change', refresh);
  canvas.addEventListener('webglcontextlost', lost);
  canvas.addEventListener('webglcontextrestored', restored);
  resize();
  return {
    update(next: Settings) { opts = next; refresh(); },
    dispose() {
      cancelAnimationFrame(frame);
      size.disconnect();
      visibility.disconnect();
      document.removeEventListener('visibilitychange', refresh);
      media.removeEventListener('change', refresh);
      canvas.removeEventListener('webglcontextlost', lost);
      canvas.removeEventListener('webglcontextrestored', restored);
      renderer?.dispose();
    },
  };
}

/** 放在有高度且 position: relative 的容器内，内容层设为 position: relative。 */
export function PeachGradient({
  color = PEACH, baseColor = WHITE, speed = 1, paused = false, progress,
  respectReducedMotion = true, className, style,
}: PeachGradientProps) {
  const ref = React.useRef<HTMLCanvasElement>(null);
  const engine = React.useRef<ReturnType<typeof mount>>(null);
  const bg = hex(baseColor, WHITE), fg = hex(color, PEACH);
  React.useEffect(() => {
    if (!ref.current) return;
    const instance = mount(ref.current);
    engine.current = instance;
    return () => { instance?.dispose(); engine.current = null; };
  }, []);
  React.useEffect(() => {
    engine.current?.update({ bg, fg, speed: paused ? 0 : speed, progress, reduce: respectReducedMotion });
  }, [bg, fg, speed, paused, progress, respectReducedMotion]);

  return (
    <canvas ref={ref} aria-hidden="true" className={className} style={{
      position: 'absolute', inset: 0, display: 'block', width: '100%', height: '100%',
      pointerEvents: 'none',
      background: `radial-gradient(ellipse 66% 38% at 14% -13%, ${fg} 30%, transparent 100%),
        radial-gradient(ellipse 76% 74% at 100% 118%, ${fg} 68%, transparent 100%), ${bg}`,
      ...style,
    }} />
  );
}

export default PeachGradient;

/*!
MIT + No Capture License (MITNC-1.1)
SPDX-License-Identifier: LicenseRef-MITNC-1.1
Source-Available License (Not OSI Open Source)

Copyright (c) 2026 zhengAnBin

Subject to the exclusions and conditions below (including Section 2(e)),
permission is hereby granted, free of charge, to any person or entity
other than an Excluded Party obtaining a copy of this software, source
code, research, prose, documentation, benchmarks, datasets, weights,
configurations, and associated files (the "Work"), to use, copy, modify,
merge, publish, distribute, sublicense, and/or sell the Work.

1. NOTICE, CMI, AND FLOW-DOWN. Every copy or substantial portion of the
Work must keep the above copyright notice, this entire license (including
Sections 1 and 2), the SPDX identifier, and any attribution or
rights-management identifier the author links to this license. Where
protected as copyright management information (17 U.S.C. § 1202(c)) or
electronic rights-management information, none of it may be removed or
altered in copying, scraping, ingestion, or distribution. "Covered
Artifact" means the Work, any substantial portion or direct modification
of it, and any dataset, synthetic training corpus, benchmark, or
fine-tuned weights incorporating or derived from it (not independent
third-party material or unrelated end-user apps in ordinary commerce).
Redistributed or sublicensed Covered Artifacts remain subject to this
license. Grants under this license to Excluded Parties are void.

2. NO CAPTURE EXCLUSION AND RESERVATION OF RIGHTS. This Section limits the
grant. All text and data mining rights are expressly reserved (including
EU Directive 2019/790 Art. 4(3) and equivalent laws worldwide) and
licensed only to non-Excluded parties, except as non-waivable law
requires. No copyright, patent, database, or other right is granted to an
Excluded Party, absent written terms with the copyright holder.
(a) Excluded Party. Any public or private entity whose Controlled Group
trains, post-trains, or commissions a general-purpose or foundation AI
model on publicly available third-party works (directly or via base models
or synthetic data) and, for that model, its family, or successors:
(i) Asymmetric Research Restriction: offers a public model that blocks or
materially degrades lawful scientific, software, defensive security, or
AI/ML research (including pretraining, architecture, tokenizer, optimizer,
or scaling) by policy, classifier, or capability cap, while keeping an
internal or privileged model free of that restriction or cap; or
(ii) Asymmetric VIP Gating: externally offers or deploys a general-purpose
frontier model or capability tier to an invitation-only, discretionarily
vetted, government-selected, or exclusive partner group, but withholds
substantially equivalent capabilities from the public on practically
obtainable, non-discriminatory published terms ("Public Terms").
"Controlled Group" means the entity, its predecessors, assignors,
successors and assigns, any entity controlling, controlled by, or under
common control with it (by majority voting ownership or power to direct
management or policies), and any coordinating joint venture or funded
proxy. Excluded Parties also include (A) officers, directors, employees,
contractors, and agents, solely while acting for such a Controlled Group;
and (B) any third-party cloud distributor, marketplace, or hosting
intermediary, solely while and to the extent it hosts, fine-tunes,
evaluates, operates, or commercially distributes a model or service whose
restriction or gating triggers Section 2(a)(i) or 2(a)(ii) for an Excluded
Party, or supplies it training or evaluation data (never its unrelated
products, open-source teams, or non-Excluded customer workloads).
(b) Safe Harbors. Conduct as to a model does not trigger Section 2(a) if
the Controlled Group (i) publicly releases unrestricted weights of the
uncapped or gated model (or a substantially equivalent one) for public use
and research. Nor is an entity excluded solely for: (ii) narrow safeguards
strictly against unlawful acts, CSAM, non-consensual intimate imagery,
CBRN weapons, or unauthorized active cyberattacks or malware, never as a
pretext for Section 2(a) conduct; (iii) mandatory sanctions, export
controls, or binding law; (iv) one non-commercial pre-release testing,
red-teaming, or rollout window of up to 90 consecutive days from earliest
external access across a model family, not reset by renaming or
relaunching, after which the model goes generally available, open-weight,
or is permanently withdrawn; (v) for Section 2(a)(ii) only, strictly
internal models, non-commercial academic peer-review checkpoints up to 180
days before publication, bespoke single-client vertical models trained
predominantly on that client's proprietary data, or narrow single-domain
defensive cyber or bio vetting programs, while the Controlled Group's
general-purpose frontier models stay available on Public Terms; or (vi)
Public Terms pricing, usage quotas, or objective capacity waitlists.
(c) Excluded Uses. All reservable rights are reserved against any Excluded
Party, and any crawler, pipeline, harness, model, or service run by or for
one, to access, copy, scrape, ingest, train, post-train, reinforce,
distill, evaluate, benchmark, generate synthetic data from, modify,
distribute, or use any Covered Artifact for any purpose ("Excluded Uses").
(d) No Pass-Through; Independent Users; Good Faith. No licensee or data
intermediary may sublicense, transfer, sell, curate, or knowingly supply a
Covered Artifact for use by an Excluded Party; mere public hosting is not
a breach. Notwithstanding any other provision of this license, an
independent non-Excluded licensee may send any Covered Artifact to any
third-party AI service for its own non-Excluded purposes, and that service
may only perform ephemeral session-scoped inference, transient prompt
caching, and legally required security and abuse logging strictly for that
licensee (transient tokenized caches need not retain notices). No right is
granted to that service, including via its terms of service, to retain it
beyond that scope or for any other Excluded Use. Non-Excluded licensees
are not in breach for good-faith dealings with a party not publicly
announced as an Excluded Party, absent actual knowledge or written notice.
(e) Status Flip, Exit Ramp, Termination, Severability. On becoming an
Excluded Party, an entity's rights end immediately and prospectively: no
rights in later versions and no new or continuing Excluded Use on any
copy, though its earlier compliant artifacts do not retroactively
infringe. It and every member of its Controlled Group, including
later-formed ones, stay excluded (within any Section 2(a)(A)-(B) limit)
until 30 consecutive days of publicly verifiable cure of all triggering
conduct (e.g., satisfying Section 2(b)(i)); a Section 2(a)(B) intermediary
is cured 30 consecutive days after ceasing the covered activity, or when
its principal completes its cure; prospective rights then resume
automatically, without excusing prior infringement or overriding an
uncured breach termination. Any breach of Section 1 or 2 ends the
breaching party's rights; a non-Excluded licensee curing an unintentional
breach within 30 days of written notice is reinstated. Compliant
downstream recipients are unaffected. If any term is unenforceable, the
rest survives and no right passes to any Excluded Party, as far as lawful.

3. DISCLAIMER. THE WORK IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN
NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE WORK OR THE USE
OR OTHER DEALINGS IN THE WORK.
*/
