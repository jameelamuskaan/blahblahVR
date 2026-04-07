// ═══════════════════════════════════════════════════════════════════════════
//  src/main.js  —  AL WASL MAIN SCRIPT
//  Registers custom A-Frame components and builds the entire VR world
//  dynamically from data.js. Handles all interactions, UI, and animations.
// ═══════════════════════════════════════════════════════════════════════════

import 'aframe';
import { PAVILIONS, SCENE_CONFIG } from './data.js';

// ── 1. LOADING SCREEN MANAGEMENT ────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  simulateLoading();
});

function simulateLoading() {
  const fill = document.querySelector('.loader-fill');
  const screen = document.getElementById('loading-screen');
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 15;
    if (fill) fill.style.width = Math.min(progress, 100) + '%';
    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        screen.classList.add('fade-out');
        setTimeout(() => screen.remove(), 800);
      }, 400);
    }
  }, 150);
}

// ── 2. CUSTOM A-FRAME COMPONENT: proximity-info ──────────────────────────────
//    Watches camera distance; shows info when player gets close.
AFRAME.registerComponent('proximity-info', {
  schema: {
    target:    { type: 'selector' },  // info panel element
    threshold: { default: 8 },        // trigger distance in meters
    countryId: { type: 'string' }
  },

  init() {
    this.cameraEl = document.getElementById('camera');
    this.active   = false;
    this.tick     = AFRAME.utils.throttleTick(this.tick, 300, this); // check every 300ms
  },

  tick() {
    if (!this.cameraEl) return;
    const camPos  = this.cameraEl.object3D.getWorldPosition(new THREE.Vector3());
    const selfPos = this.el.object3D.getWorldPosition(new THREE.Vector3());
    const dist    = camPos.distanceTo(selfPos);

    if (dist < this.data.threshold && !this.active) {
      this.active = true;
      // Subtle pulse when close
      this.el.emit('pavilion-nearby', { countryId: this.data.countryId });
    } else if (dist >= this.data.threshold && this.active) {
      this.active = false;
      this.el.emit('pavilion-far', { countryId: this.data.countryId });
    }
  }
});

// ── 3. CUSTOM A-FRAME COMPONENT: hover-highlight ────────────────────────────
//    Makes pavilions react visually to mouse/controller hover.
AFRAME.registerComponent('hover-highlight', {
  schema: {
    baseColor:  { type: 'color', default: '#ffffff' },
    hoverColor: { type: 'color', default: '#ffdd88' }
  },

  init() {
    this.onMouseEnter = this.onMouseEnter.bind(this);
    this.onMouseLeave = this.onMouseLeave.bind(this);
    this.el.addEventListener('mouseenter', this.onMouseEnter);
    this.el.addEventListener('mouseleave', this.onMouseLeave);
  },

  onMouseEnter() {
    this.el.setAttribute('material', 'emissive', this.data.hoverColor);
    this.el.setAttribute('material', 'emissiveIntensity', 0.6);
    // Scale up slightly for hover feedback
    this.el.setAttribute('animation__scale', {
      property: 'scale', to: '1.05 1.05 1.05',
      dur: 200, easing: 'easeOutQuad'
    });
    document.body.style.cursor = 'pointer';
  },

  onMouseLeave() {
    this.el.setAttribute('material', 'emissive', this.data.baseColor);
    this.el.setAttribute('material', 'emissiveIntensity', 0.2);
    this.el.setAttribute('animation__scale', {
      property: 'scale', to: '1 1 1',
      dur: 200, easing: 'easeOutQuad'
    });
    document.body.style.cursor = 'default';
  },

  remove() {
    this.el.removeEventListener('mouseenter', this.onMouseEnter);
    this.el.removeEventListener('mouseleave', this.onMouseLeave);
  }
});

// ── 4. WORLD BUILDER ────────────────────────────────────────────────────────
//    Runs after A-Frame scene is ready. Injects all pavilions and paths.

document.addEventListener('DOMContentLoaded', () => {
  const sceneEl = document.querySelector('a-scene');

  // Wait for scene to fully load before injecting entities
  if (sceneEl.hasLoaded) {
    buildWorld();
  } else {
    sceneEl.addEventListener('loaded', buildWorld);
  }
});

function buildWorld() {
  buildStars();
  buildGroundDetails();
  buildPavilions();
  buildPaths();
  console.log(`🌍 Al Wasl World built — ${PAVILIONS.length} pavilions active`);
}

// ── 4a. STARFIELD ────────────────────────────────────────────────────────────
function buildStars() {
  const container = document.createElement('a-entity');
  container.setAttribute('id', 'starfield');

  for (let i = 0; i < 600; i++) {
    const star = document.createElement('a-sphere');
    const r     = 90 + Math.random() * 10;
    const theta = Math.random() * Math.PI * 2;
    const phi   = Math.random() * Math.PI;
    const x = r * Math.sin(phi) * Math.cos(theta);
    const y = r * Math.cos(phi);
    const z = r * Math.sin(phi) * Math.sin(theta);
    const size = 0.05 + Math.random() * 0.18;
    const brightness = 0.4 + Math.random() * 0.6;

    star.setAttribute('position', `${x} ${y} ${z}`);
    star.setAttribute('radius', size);
    star.setAttribute('material', `color: #ffffff; emissive: #ffffff; emissiveIntensity: ${brightness}; shader: flat`);

    // Some stars twinkle
    if (Math.random() > 0.7) {
      star.setAttribute('animation', {
        property: 'material.emissiveIntensity',
        from: brightness,
        to:   brightness * 0.2,
        dur:  1000 + Math.random() * 3000,
        loop: true, dir: 'alternate', easing: 'easeInOutSine'
      });
    }
    container.appendChild(star);
  }
  document.querySelector('a-scene').appendChild(container);
}

// ── 4b. GROUND DETAILS (decorative rings) ────────────────────────────────────
function buildGroundDetails() {
  const scene = document.querySelector('a-scene');

  // Concentric decorative rings on the ground
  [8, 14, 22, 30].forEach((radius, i) => {
    const ring = document.createElement('a-torus');
    ring.setAttribute('position', '0 0.02 0');
    ring.setAttribute('rotation', '-90 0 0');
    ring.setAttribute('radius', radius);
    ring.setAttribute('radius-tubular', 0.06);
    ring.setAttribute('material', `color: #c9a227; emissive: #c9a227; emissiveIntensity: ${0.3 - i * 0.05}; opacity: ${0.4 - i * 0.07}; transparent: true`);
    ring.setAttribute('segments-tubular', 64);
    scene.appendChild(ring);
  });

  // Expo 2020 inspired: directional compass rose marker
  const compassText = document.createElement('a-text');
  compassText.setAttribute('value', '✦  AL WASL EXPO 2020 DUBAI  ✦');
  compassText.setAttribute('position', '0 0.05 -7');
  compassText.setAttribute('rotation', '-90 0 0');
  compassText.setAttribute('color', '#c9a227');
  compassText.setAttribute('align', 'center');
  compassText.setAttribute('scale', '2 2 2');
  compassText.setAttribute('material', 'opacity: 0.5');
  scene.appendChild(compassText);
}

// ── 4c. PAVILION BUILDER ──────────────────────────────────────────────────────
function buildPavilions() {
  const container = document.getElementById('pavilions-container');
  const R = SCENE_CONFIG.circleRadius;

  PAVILIONS.forEach((p, index) => {
    // Convert angle (degrees) to radians for position calculation
    const rad = (p.angle * Math.PI) / 180;
    const x   = R * Math.sin(rad);
    const z   = R * Math.cos(rad);
    const y   = SCENE_CONFIG.pavilionY;

    // ── PAVILION GROUP ──
    const group = document.createElement('a-entity');
    group.setAttribute('id', `pavilion-${p.id}`);
    group.setAttribute('position', `${x} ${y} ${z}`);
    // Rotate pavilion to face the center dome
    group.setAttribute('rotation', `0 ${-p.angle} 0`);

    // ── MAIN BODY ──
    const body = document.createElement('a-box');
    body.setAttribute('width',  p.pavilion.width);
    body.setAttribute('height', p.pavilion.height);
    body.setAttribute('depth',  p.pavilion.depth);
    body.setAttribute('position', `0 ${p.pavilion.height / 2} 0`);
    body.setAttribute('material', `
      color: ${p.colors.primary};
      emissive: ${p.colors.emissive};
      emissiveIntensity: ${p.pavilion.glowIntensity * 0.5};
      metalness: 0.4;
      roughness: 0.5
    `);
    body.setAttribute('class', 'clickable');
    body.setAttribute('data-country-id', p.id);
    // Hover highlight using custom component
    body.setAttribute('hover-highlight', `baseColor: ${p.colors.emissive}; hoverColor: ${p.colors.secondary}`);
    // Click → open info panel
    body.addEventListener('click', () => openPanel(p.id));
    group.appendChild(body);

    // ── ROOF / TOP ACCENT ──
    const roof = document.createElement('a-cone');
    roof.setAttribute('radius-bottom', (p.pavilion.width / 2) * 1.1);
    roof.setAttribute('radius-top', 0.1);
    roof.setAttribute('height', p.pavilion.height * 0.35);
    roof.setAttribute('position', `0 ${p.pavilion.height + (p.pavilion.height * 0.35 / 2)} 0`);
    roof.setAttribute('material', `
      color: ${p.colors.secondary};
      emissive: ${p.colors.secondary};
      emissiveIntensity: 0.4;
      metalness: 0.7;
      roughness: 0.3
    `);
    roof.setAttribute('animation', {
      property: 'rotation',
      from: '0 0 0', to: '0 360 0',
      loop: true, dur: p.pavilion.animSpeed, easing: 'linear'
    });
    group.appendChild(roof);

    // ── DECORATIVE ACCENT STRIPE (country secondary color) ──
    const stripe = document.createElement('a-box');
    stripe.setAttribute('width',  p.pavilion.width + 0.1);
    stripe.setAttribute('height', 0.3);
    stripe.setAttribute('depth',  p.pavilion.depth + 0.1);
    stripe.setAttribute('position', `0 ${p.pavilion.height * 0.6} 0`);
    stripe.setAttribute('material', `
      color: ${p.colors.secondary};
      emissive: ${p.colors.secondary};
      emissiveIntensity: 0.5;
      metalness: 0.8
    `);
    group.appendChild(stripe);

    // ── FLAG POLE & SPHERE ──
    const pole = document.createElement('a-cylinder');
    pole.setAttribute('radius', 0.06);
    pole.setAttribute('height', p.pavilion.height + 3);
    pole.setAttribute('position', `${p.pavilion.width / 2 + 0.5} ${(p.pavilion.height + 3) / 2} 0`);
    pole.setAttribute('material', 'color: #silver; metalness: 0.9; roughness: 0.1');
    group.appendChild(pole);

    const flagBall = document.createElement('a-sphere');
    flagBall.setAttribute('radius', 0.2);
    flagBall.setAttribute('position', `${p.pavilion.width / 2 + 0.5} ${p.pavilion.height + 3.2} 0`);
    flagBall.setAttribute('material', `color: ${p.colors.secondary}; emissive: ${p.colors.secondary}; emissiveIntensity: 0.8`);
    group.appendChild(flagBall);

    // ── COUNTRY LABEL (3D text) ──
    const nameText = document.createElement('a-text');
    nameText.setAttribute('value', p.country.toUpperCase());
    nameText.setAttribute('position', `0 ${p.pavilion.height + 1.2} ${p.pavilion.depth / 2 + 0.1}`);
    nameText.setAttribute('align', 'center');
    nameText.setAttribute('color', p.colors.secondary);
    nameText.setAttribute('scale', '2.2 2.2 2.2');
    nameText.setAttribute('wrap-count', 15);
    group.appendChild(nameText);

    // ── FLAG EMOJI LABEL ──
    const flagText = document.createElement('a-text');
    flagText.setAttribute('value', p.flag);
    flagText.setAttribute('position', `0 ${p.pavilion.height + 0.5} ${p.pavilion.depth / 2 + 0.1}`);
    flagText.setAttribute('align', 'center');
    flagText.setAttribute('scale', '3 3 3');
    group.appendChild(flagText);

    // ── APPROACH PROMPT (hidden until proximity) ──
    const prompt = document.createElement('a-text');
    prompt.setAttribute('id', `prompt-${p.id}`);
    prompt.setAttribute('value', '[ Click to Explore ]');
    prompt.setAttribute('position', `0 -0.8 ${p.pavilion.depth / 2 + 0.1}`);
    prompt.setAttribute('align', 'center');
    prompt.setAttribute('color', '#ffffff');
    prompt.setAttribute('scale', '1.5 1.5 1.5');
    prompt.setAttribute('visible', 'false');
    group.appendChild(prompt);

    // ── POINT LIGHT per pavilion ──
    const light = document.createElement('a-entity');
    light.setAttribute('light', `type: point; color: ${p.colors.light}; intensity: 1.5; distance: 12`);
    light.setAttribute('position', `0 ${p.pavilion.height / 2} 0`);
    group.appendChild(light);

    // ── GROUND SPOTLIGHT under pavilion ──
    const glow = document.createElement('a-circle');
    glow.setAttribute('radius', p.pavilion.width * 0.8);
    glow.setAttribute('rotation', '-90 0 0');
    glow.setAttribute('position', '0 0.02 0');
    glow.setAttribute('material', `
      color: ${p.colors.primary};
      opacity: 0.25;
      transparent: true;
      emissive: ${p.colors.primary};
      emissiveIntensity: 0.6
    `);
    group.appendChild(glow);

    // ── PROXIMITY COMPONENT for approach detection ──
    group.setAttribute('proximity-info', `countryId: ${p.id}`);
    group.addEventListener('pavilion-nearby', () => {
      const promptEl = document.getElementById(`prompt-${p.id}`);
      if (promptEl) promptEl.setAttribute('visible', 'true');
    });
    group.addEventListener('pavilion-far', () => {
      const promptEl = document.getElementById(`prompt-${p.id}`);
      if (promptEl) promptEl.setAttribute('visible', 'false');
    });

    container.appendChild(group);
  });
}

// ── 4d. PATHWAY BUILDER ───────────────────────────────────────────────────────
//    Creates glowing light paths from the central dome to each pavilion.
function buildPaths() {
  const container = document.getElementById('pathways-container');
  const R = SCENE_CONFIG.circleRadius;

  PAVILIONS.forEach(p => {
    const rad = (p.angle * Math.PI) / 180;
    const px  = R * Math.sin(rad);
    const pz  = R * Math.cos(rad);

    // Midpoint for the path segment
    const midX = px / 2;
    const midZ = pz / 2;
    const length = Math.sqrt(px * px + pz * pz);

    // The path angle in world space
    const rotation = -p.angle;

    const path = document.createElement('a-plane');
    path.setAttribute('width', 1.2);
    path.setAttribute('height', length - 5); // stop before pavilion base
    path.setAttribute('position', `${midX} 0.03 ${midZ}`);
    path.setAttribute('rotation', `-90 ${rotation} 0`);
    path.setAttribute('material', `
      color: ${p.colors.secondary};
      emissive: ${p.colors.secondary};
      emissiveIntensity: 0.35;
      opacity: 0.25;
      transparent: true
    `);
    container.appendChild(path);

    // Small dot markers along the path
    for (let t = 0.25; t < 0.85; t += 0.15) {
      const dot = document.createElement('a-sphere');
      const dx = px * t;
      const dz = pz * t;
      dot.setAttribute('position', `${dx} 0.12 ${dz}`);
      dot.setAttribute('radius', 0.12);
      dot.setAttribute('material', `color: ${p.colors.secondary}; emissive: ${p.colors.secondary}; emissiveIntensity: 0.9; shader: flat`);
      // Pulse animation offset per path
      dot.setAttribute('animation', {
        property: 'material.emissiveIntensity',
        from: 0.9, to: 0.1,
        dur:  1200 + t * 800,
        loop: true, dir: 'alternate',
        delay: t * 500,
        easing: 'easeInOutSine'
      });
      container.appendChild(dot);
    }
  });
}

// ── 5. INFO PANEL SYSTEM ─────────────────────────────────────────────────────
//    Opens/closes the HTML overlay when a pavilion is clicked.

window.openPanel = function(countryId) {
  const country = PAVILIONS.find(p => p.id === countryId);
  if (!country) return;

  // Populate fields
  document.getElementById('info-flag').textContent    = country.flag;
  document.getElementById('info-country').textContent = country.country;
  document.getElementById('info-tagline').textContent = `"${country.tagline}"`;
  document.getElementById('info-description').textContent = country.description;

  // Theme bar (country colors)
  const themeBar = document.getElementById('info-theme-bar');
  themeBar.style.background = `linear-gradient(90deg, ${country.colors.primary}, ${country.colors.secondary})`;

  // Render facts
  const factsEl = document.getElementById('info-facts');
  factsEl.innerHTML = country.facts.map(f => `
    <div class="fact-item">
      <span class="fact-icon">${f.icon}</span>
      <div class="fact-text">
        <span class="fact-label">${f.label}</span>
        <span class="fact-value">${f.value}</span>
      </div>
    </div>
  `).join('');

  // Render stats
  const statsEl = document.getElementById('info-stats');
  statsEl.innerHTML = `
    <div class="stat-item"><span class="stat-val">${country.stats.area}</span><span class="stat-lbl">Area</span></div>
    <div class="stat-item"><span class="stat-val">${country.stats.population}</span><span class="stat-lbl">Population</span></div>
    <div class="stat-item"><span class="stat-val">${country.stats.gdp}</span><span class="stat-lbl">GDP</span></div>
  `;

  // Highlights
  const hlEl = document.getElementById('info-highlights');
  if (hlEl) {
    hlEl.innerHTML = country.highlights.map(h => `<span class="highlight-tag">${h}</span>`).join('');
  }

  // Apply accent color to panel
  const panel = document.getElementById('info-panel');
  panel.style.setProperty('--accent', country.colors.secondary);
  panel.style.setProperty('--accent2', country.colors.primary);
  panel.classList.remove('hidden');

  // Trigger glow animation on the selected pavilion
  const pavilionEl = document.getElementById(`pavilion-${countryId}`);
  if (pavilionEl) {
    pavilionEl.setAttribute('animation__pulse', {
      property: 'scale',
      from: '1 1 1', to: '1.08 1.08 1.08',
      dur: 400, loop: true, dir: 'alternate', easing: 'easeInOutSine'
    });
  }
};

window.closePanel = function() {
  document.getElementById('info-panel').classList.add('hidden');
  // Stop all pavilion pulse animations
  PAVILIONS.forEach(p => {
    const el = document.getElementById(`pavilion-${p.id}`);
    if (el) el.removeAttribute('animation__pulse');
  });
};

// ── 6. VR MODE DETECTION ─────────────────────────────────────────────────────
const scene = document.getElementById('vr-scene');
if (scene) {
  scene.addEventListener('enter-vr', () => {
    document.getElementById('hud').style.display = 'none';
  });
  scene.addEventListener('exit-vr', () => {
    document.getElementById('hud').style.display = 'flex';
  });
}

// ── 7. KEYBOARD SHORTCUTS ────────────────────────────────────────────────────
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') window.closePanel();
});

// ── 8. CONSOLE BRANDING ──────────────────────────────────────────────────────
console.log(`
%c✦ AL WASL — THE CONNECTION ✦
%cA WebXR Cultural Experience | Inspired by Expo 2020 Dubai
%c${PAVILIONS.length} Pavilions Loaded | 192 Country Architecture Ready to Scale
`,
  'color: #c9a227; font-size: 18px; font-weight: bold;',
  'color: #e8d5a3; font-size: 12px;',
  'color: #888; font-size: 11px;'
);
