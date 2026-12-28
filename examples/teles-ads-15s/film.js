// TELES ADS — 15-Second Studio-Grade Vertical Promo v2 (1080x1920, 30fps)
// Real Three.js r170 PBR 3D (Studio Softbox PMREM + PCFSoftShadowMap + Physical Materials)
// seamlessly composited with Editorial Architectural Typography, Rolling Odometer Reels,
// Apple/Wise-Grade Fintech Bento UI, True Velocity Motion Blur, and DoF Botanical Framing.

function clamp(v, a = 0, b = 1) { return Math.max(a, Math.min(b, v)); }
function easeOutCubic(p) { p = clamp(p); return 1 - Math.pow(1 - p, 3); }
function easeInOutCubic(p) { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; }
function easeOutQuart(p) { p = clamp(p); return 1 - Math.pow(1 - p, 4); }
function easeOutExpo(p) { p = clamp(p); return p >= 1 ? 1 : 1 - Math.pow(2, -10 * p); }
function springPop(p) {
  p = clamp(p);
  if (p <= 0) return 0;
  if (p >= 1) return 1;
  return 1 - Math.exp(-7.5 * p) * Math.cos(10.2 * p);
}

function roundRect(g, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

// ============================================================================
// REAL THREE.JS r170 STUDIO PBR ENGINE (Alpha-composited into 1080x1920 2D)
// ============================================================================
function createStudio3D(W, H) {
  const T = window.THREE;
  const renderer = new T.WebGLRenderer({
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: true,
    powerPreference: 'high-performance'
  });
  renderer.setSize(W, H, false);
  renderer.setPixelRatio(1);
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;
  renderer.outputColorSpace = T.SRGBColorSpace;

  // Procedural Studio Softbox Environment Map for crisp metallic & obsidian reflections
  const pmrem = new T.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envScene = new T.Scene();
  envScene.background = new T.Color(0x16181f);

  const addPanel = (color, intensity, pos, rot, size) => {
    const mat = new T.MeshBasicMaterial({ color: new T.Color(color).multiplyScalar(intensity), side: T.DoubleSide });
    const mesh = new T.Mesh(new T.PlaneGeometry(size[0], size[1]), mat);
    mesh.position.set(...pos);
    mesh.rotation.set(...rot);
    envScene.add(mesh);
  };
  // Overhead main studio softbox
  addPanel(0xffffff, 5.2, [0, 8, 2], [Math.PI / 2, 0, 0], [10, 7]);
  // Warm key softbox left-front
  addPanel(0xfff4e4, 3.8, [-7, 3, 5], [0, Math.PI / 3, 0], [6, 8]);
  // Cool rim strip right
  addPanel(0xc8e4ff, 4.2, [7, 2.5, -2], [0, -Math.PI / 2.2, 0], [5, 9]);
  // Crisp thin specular highlight bar top-front (gives Ref 1's razor-sharp chrome reflection!)
  addPanel(0xffffff, 7.5, [-2, 5.5, 6.5], [Math.PI / 4, 0.3, 0], [5.5, 1.1]);
  // Soft warm floor bounce
  addPanel(0xdcdcd4, 1.1, [0, -6, 0], [-Math.PI / 2, 0, 0], [16, 16]);
  // Subtle sapphire accent strip back-left
  addPanel(0x38bdf8, 2.6, [-6, 1, -6], [0, Math.PI / 4, 0], [5, 6]);

  const envRT = pmrem.fromScene(envScene, 0.025);
  const envMap = envRT.texture;

  const scene = new T.Scene();
  scene.environment = envMap;

  const camera = new T.PerspectiveCamera(34, W / H, 0.1, 100);
  camera.position.set(0, 1.4, 9.2);
  camera.lookAt(0, 0, 0);

  // Studio Lights
  const hemi = new T.HemisphereLight(0xffffff, 0xc8c8be, 0.75);
  scene.add(hemi);

  const keyLight = new T.DirectionalLight(0xfffcf5, 2.8);
  keyLight.position.set(-4.5, 8.5, 6.5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 26;
  keyLight.shadow.camera.left = -5.5;
  keyLight.shadow.camera.right = 5.5;
  keyLight.shadow.camera.top = 7.5;
  keyLight.shadow.camera.bottom = -7.5;
  keyLight.shadow.bias = -0.0004;
  keyLight.shadow.radius = 5.5;
  scene.add(keyLight);

  const rimLight = new T.DirectionalLight(0xbbe0ff, 2.0);
  rimLight.position.set(5.5, 4.0, -5.0);
  scene.add(rimLight);

  const accentLight = new T.PointLight(0x38bdf8, 0, 18, 1.6);
  accentLight.position.set(0, 0.5, 4.0);
  scene.add(accentLight);

  // Shared Studio PBR Materials
  const matObsidianChrome = new T.MeshPhysicalMaterial({
    color: 0x0c0d10,
    metalness: 0.92,
    roughness: 0.08,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    envMapIntensity: 1.75
  });
  const matBrushedChrome = new T.MeshPhysicalMaterial({
    color: 0xe8edf5,
    metalness: 0.96,
    roughness: 0.14,
    clearcoat: 0.6,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.5
  });
  const matSapphireGlass = new T.MeshPhysicalMaterial({
    color: 0x0ea5e9,
    metalness: 0.12,
    roughness: 0.09,
    transmission: 0.62,
    thickness: 0.85,
    ior: 1.48,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    emissive: new T.Color(0x0284c7),
    emissiveIntensity: 0.35,
    envMapIntensity: 1.6
  });
  const matDarkTitanium = new T.MeshPhysicalMaterial({
    color: 0x161922,
    metalness: 0.85,
    roughness: 0.24,
    clearcoat: 0.45,
    clearcoatRoughness: 0.15,
    envMapIntensity: 1.35
  });
  const matGoldChip = new T.MeshPhysicalMaterial({
    color: 0xf5c451,
    metalness: 0.96,
    roughness: 0.16,
    clearcoat: 0.7,
    envMapIntensity: 1.5
  });
  const matCrimsonGlow = new T.MeshPhysicalMaterial({
    color: 0xef4444,
    metalness: 0.5,
    roughness: 0.18,
    emissive: new T.Color(0xdc2626),
    emissiveIntensity: 0.85,
    clearcoat: 0.9
  });

  // Helper: Rounded Rectangle 2D Shape for ExtrudeGeometry
  function makeRoundedRectShape(w, h, r) {
    const s = new T.Shape();
    const x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y);
    s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r);
    s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h);
    s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r);
    s.quadraticCurveTo(x, y, x + r, y);
    return s;
  }

  // Helper: Sculpted 3D Telegram Paper Plane Geometry
  function buildPaperPlane3D(scale = 1) {
    const group = new T.Group();
    // Main sleek swept dart wing
    const wingShape = new T.Shape();
    wingShape.moveTo(1.25, 0.78);
    wingShape.lineTo(-1.35, -0.05);
    wingShape.lineTo(-0.32, -0.36);
    wingShape.lineTo(0.88, 0.42);
    wingShape.lineTo(-0.08, -0.48);
    wingShape.lineTo(0.72, -0.88);
    wingShape.closePath();

    const wingGeo = new T.ExtrudeGeometry(wingShape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.055,
      bevelSize: 0.045,
      bevelSegments: 4
    });
    wingGeo.center();
    const wingMesh = new T.Mesh(wingGeo, matObsidianChrome);
    wingMesh.castShadow = true;
    wingMesh.receiveShadow = true;
    group.add(wingMesh);

    // Lower keel fin in brushed chrome for rich multi-material separation
    const keelShape = new T.Shape();
    keelShape.moveTo(-0.35, -0.25);
    keelShape.lineTo(0.75, 0.45);
    keelShape.lineTo(-0.08, -0.78);
    keelShape.closePath();
    const keelGeo = new T.ExtrudeGeometry(keelShape, {
      depth: 0.09,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.02,
      bevelSegments: 3
    });
    keelGeo.center();
    const keelMesh = new T.Mesh(keelGeo, matBrushedChrome);
    keelMesh.position.set(0.05, -0.18, -0.12);
    keelMesh.castShadow = true;
    group.add(keelMesh);

    // Glowing sapphire accent core strip along the dorsal ridge
    const ridgeGeo = new T.CapsuleGeometry(0.045, 1.55, 8, 16);
    const ridgeMesh = new T.Mesh(ridgeGeo, matSapphireGlass);
    ridgeMesh.position.set(0.18, 0.18, 0.11);
    ridgeMesh.rotation.z = -0.98;
    group.add(ridgeMesh);

    group.scale.setScalar(scale);
    return group;
  }

  // Helper: 3D Metallic 4-Point Sparkle Star (inspired by Ref 4!)
  function buildSparkle3D(size = 0.45, mat = matBrushedChrome) {
    const s = new T.Shape();
    const r = size, ir = size * 0.22;
    s.moveTo(0, r);
    s.quadraticCurveTo(ir * 0.35, ir * 0.35, r, 0);
    s.quadraticCurveTo(ir * 0.35, -ir * 0.35, 0, -r);
    s.quadraticCurveTo(-ir * 0.35, -ir * 0.35, -r, 0);
    s.quadraticCurveTo(-ir * 0.35, ir * 0.35, 0, r);
    const geo = new T.ExtrudeGeometry(s, {
      depth: size * 0.12,
      bevelEnabled: true,
      bevelThickness: size * 0.08,
      bevelSize: size * 0.05,
      bevelSegments: 3
    });
    geo.center();
    const m = new T.Mesh(geo, mat);
    m.castShadow = true;
    return m;
  }

  // --------------------------------------------------------------------------
  // ACT 1 GROUP: Sculpted Obsidian-Chrome Telegram Jet + Chrome Ring + Orb
  // --------------------------------------------------------------------------
  const act1Group = new T.Group();
  const act1Floor = new T.Mesh(
    new T.PlaneGeometry(18, 18),
    new T.ShadowMaterial({ opacity: 0.22 })
  );
  act1Floor.rotation.x = -Math.PI / 2;
  act1Floor.position.y = 0.25;
  act1Floor.receiveShadow = true;
  act1Group.add(act1Floor);

  const heroPlane = buildPaperPlane3D(0.62);
  heroPlane.position.set(0, 1.48, 0);
  act1Group.add(heroPlane);

  // Gleaming obsidian-chrome orbital ring & pearl sphere (Ref 1 glossy black aesthetic)
  const heroRing = new T.Mesh(
    new T.TorusGeometry(0.96, 0.026, 24, 96),
    matBrushedChrome
  );
  heroRing.position.set(0, 1.45, -0.25);
  heroRing.castShadow = true;
  act1Group.add(heroRing);

  const heroOrb = new T.Mesh(
    new T.SphereGeometry(0.21, 48, 48),
    matObsidianChrome
  );
  heroOrb.castShadow = true;
  act1Group.add(heroOrb);

  const heroGlassOrb = new T.Mesh(
    new T.SphereGeometry(0.15, 36, 36),
    matSapphireGlass
  );
  heroGlassOrb.castShadow = true;
  act1Group.add(heroGlassOrb);

  scene.add(act1Group);

  // --------------------------------------------------------------------------
  // ACT 2 GROUP: 5 Sculpted 3D Beveled Monolith Bars + 3D Trend Curve + Chrome Orb
  // --------------------------------------------------------------------------
  const act2Group = new T.Group();
  const act2Floor = new T.Mesh(
    new T.PlaneGeometry(18, 18),
    new T.ShadowMaterial({ opacity: 0.24 })
  );
  act2Floor.rotation.x = -Math.PI / 2;
  act2Floor.position.y = -1.65;
  act2Floor.receiveShadow = true;
  act2Group.add(act2Floor);

  const barMaterials = [
    new T.MeshPhysicalMaterial({ color: 0x18191f, metalness: 0.88, roughness: 0.14, clearcoat: 1.0, clearcoatRoughness: 0.06, envMapIntensity: 1.6 }),
    new T.MeshPhysicalMaterial({ color: 0x334155, metalness: 0.84, roughness: 0.16, clearcoat: 1.0, clearcoatRoughness: 0.06, envMapIntensity: 1.6 }),
    new T.MeshPhysicalMaterial({ color: 0x1d4ed8, metalness: 0.55, roughness: 0.12, clearcoat: 1.0, clearcoatRoughness: 0.04, envMapIntensity: 1.6 }),
    new T.MeshPhysicalMaterial({ color: 0x0284c7, metalness: 0.42, roughness: 0.10, clearcoat: 1.0, clearcoatRoughness: 0.04, emissive: new T.Color(0x0369a1), emissiveIntensity: 0.25, envMapIntensity: 1.7 }),
    new T.MeshPhysicalMaterial({ color: 0xf97316, metalness: 0.48, roughness: 0.11, clearcoat: 1.0, clearcoatRoughness: 0.04, emissive: new T.Color(0xea580c), emissiveIntensity: 0.35, envMapIntensity: 1.7 })
  ];
  const barHeights = [0.65, 1.12, 1.65, 2.22, 2.82];
  const barMeshes = [];
  const barShape = makeRoundedRectShape(0.46, 0.46, 0.12);
  const unitBarGeo = new T.ExtrudeGeometry(barShape, {
    depth: 1.0,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.04,
    bevelSegments: 5
  });
  // Rotate so extrusion depth runs along +Y from 0 to 1
  unitBarGeo.rotateX(-Math.PI / 2);

  for (let i = 0; i < 5; i++) {
    const m = new T.Mesh(unitBarGeo, barMaterials[i]);
    m.position.set(-1.36 + i * 0.68, -1.60, 0.08 * Math.sin(i * 0.6));
    m.castShadow = true;
    m.receiveShadow = true;
    act2Group.add(m);
    barMeshes.push(m);
  }

  // Glossy black-chrome hero sphere floating above the rising monoliths (Ref 1 signature!)
  const dataOrb = new T.Mesh(new T.SphereGeometry(0.28, 48, 48), matObsidianChrome);
  dataOrb.castShadow = true;
  act2Group.add(dataOrb);

  // Sculpted 3D metallic curve above the bars
  const curvePts = [
    new T.Vector3(-1.42, -0.72, 0.46),
    new T.Vector3(-0.70, -0.22, 0.52),
    new T.Vector3(0.0, 0.34, 0.55),
    new T.Vector3(0.70, 0.96, 0.50),
    new T.Vector3(1.42, 1.68, 0.44)
  ];
  const trendCurve = new T.CatmullRomCurve3(curvePts);
  const trendGeo = new T.TubeGeometry(trendCurve, 64, 0.048, 16, false);
  const trendMesh = new T.Mesh(trendGeo, matObsidianChrome);
  trendMesh.castShadow = true;
  act2Group.add(trendMesh);

  scene.add(act2Group);

  // --------------------------------------------------------------------------
  // ACT 3 GROUP: Floating 3D Frosted-Glass Sapphire Telegram Prisms (Ref 5!)
  // --------------------------------------------------------------------------
  const act3Group = new T.Group();
  const glassSqShape = makeRoundedRectShape(1.45, 1.45, 0.34);
  const glassSqGeo = new T.ExtrudeGeometry(glassSqShape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.07,
    bevelSegments: 5
  });
  glassSqGeo.center();
  const act3GlassTile = new T.Mesh(glassSqGeo, matSapphireGlass);
  act3GlassTile.position.set(1.95, 2.65, -1.6);
  act3GlassTile.castShadow = true;
  act3Group.add(act3GlassTile);

  const act3MiniOrb = new T.Mesh(new T.SphereGeometry(0.42, 48, 48), matBrushedChrome);
  act3MiniOrb.position.set(-2.05, -2.55, -1.8);
  act3Group.add(act3MiniOrb);

  scene.add(act3Group);

  // --------------------------------------------------------------------------
  // ACT 4 GROUP: Obsidian 3D Perspective Grid + Two Tilted 3D Metal Ad Cards + Sparkles
  // --------------------------------------------------------------------------
  const act4Group = new T.Group();
  // Perspective glowing floor grid
  const gridHelper = new T.GridHelper(22, 26, 0xef4444, 0x262938);
  gridHelper.position.set(0, -2.45, -2.0);
  gridHelper.material.transparent = true;
  gridHelper.material.opacity = 0.55;
  act4Group.add(gridHelper);

  // Build sleek 3D metallic obsidian Ad-Budget Card
  function buildMetalCard3D() {
    const cg = new T.Group();
    const cardShape = makeRoundedRectShape(2.35, 1.48, 0.16);
    const cardGeo = new T.ExtrudeGeometry(cardShape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.02,
      bevelSegments: 4
    });
    cardGeo.center();
    const body = new T.Mesh(cardGeo, matDarkTitanium);
    cg.add(body);

    // Metallic gold EMV chip
    const chipGeo = new T.BoxGeometry(0.34, 0.26, 0.09);
    const chip = new T.Mesh(chipGeo, matGoldChip);
    chip.position.set(-0.68, 0.08, 0.03);
    cg.add(chip);

    // Glowing crimson accent bar on card
    const barGeo = new T.BoxGeometry(1.75, 0.055, 0.085);
    const bar = new T.Mesh(barGeo, matCrimsonGlow);
    bar.position.set(0, -0.44, 0.03);
    cg.add(bar);

    // Subtle brushed chrome top-right emblem circle
    const dotGeo = new T.CylinderGeometry(0.14, 0.14, 0.085, 32);
    dotGeo.rotateX(Math.PI / 2);
    const dot = new T.Mesh(dotGeo, matBrushedChrome);
    dot.position.set(0.74, 0.42, 0.025);
    cg.add(dot);

    return cg;
  }

  const cardLeft = buildMetalCard3D();
  const cardRight = buildMetalCard3D();
  act4Group.add(cardLeft);
  act4Group.add(cardRight);

  const sparkle1 = buildSparkle3D(0.46, matBrushedChrome);
  const sparkle2 = buildSparkle3D(0.34, matCrimsonGlow);
  const sparkle3 = buildSparkle3D(0.28, matBrushedChrome);
  act4Group.add(sparkle1, sparkle2, sparkle3);

  scene.add(act4Group);

  // --------------------------------------------------------------------------
  // ACT 5 GROUP: Sculpted 3D Brushed-Chrome & Obsidian-Glass TELES Emblem
  // --------------------------------------------------------------------------
  const act5Group = new T.Group();
  const emblemBaseShape = makeRoundedRectShape(1.95, 1.95, 0.46);
  const emblemBaseGeo = new T.ExtrudeGeometry(emblemBaseShape, {
    depth: 0.28,
    bevelEnabled: true,
    bevelThickness: 0.09,
    bevelSize: 0.08,
    bevelSegments: 6
  });
  emblemBaseGeo.center();
  const emblemBase = new T.Mesh(emblemBaseGeo, matObsidianChrome);
  act5Group.add(emblemBase);

  // Glowing sapphire inner bezel frame
  const bezelGeo = new T.TorusGeometry(1.18, 0.035, 20, 64);
  const bezel = new T.Mesh(bezelGeo, matSapphireGlass);
  bezel.position.z = 0.05;
  act5Group.add(bezel);

  // Raised gleaming brushed-chrome Telegram plane inside the obsidian squircle
  const emblemPlane = buildPaperPlane3D(0.62);
  emblemPlane.children[0].material = matBrushedChrome;
  emblemPlane.position.set(0.02, 0.02, 0.28);
  act5Group.add(emblemPlane);

  const outroSparkle1 = buildSparkle3D(0.30, matBrushedChrome);
  outroSparkle1.position.set(-1.55, 1.15, -0.3);
  const outroSparkle2 = buildSparkle3D(0.22, matSapphireGlass);
  outroSparkle2.position.set(1.58, -0.85, -0.2);
  act5Group.add(outroSparkle1, outroSparkle2);

  scene.add(act5Group);

  // Render helper for any Act
  function renderAct(act, t, params = {}) {
    act1Group.visible = act === 1;
    act2Group.visible = act === 2;
    act3Group.visible = act === 3;
    act4Group.visible = act === 4;
    act5Group.visible = act === 5;

    if (act === 1) {
      camera.fov = 34;
      camera.position.set(0, 1.3, 9.2);
      camera.lookAt(0, 0.3, 0);
      camera.updateProjectionMatrix();
      keyLight.color.setHex(0xfffcf5);
      keyLight.intensity = 2.8;
      keyLight.position.set(-4.2, 8.5, 6.2);
      rimLight.color.setHex(0xcce6ff);
      rimLight.intensity = 2.0;
      accentLight.intensity = 0.8;
      accentLight.color.setHex(0x38bdf8);

      const enter = easeOutExpo(clamp(t / 0.85));
      const panShift = (params.panY || 0) / 185;
      act1Group.position.set(0, panShift, 0);

      heroPlane.position.set(
        -0.06 + (1 - enter) * -2.2 + Math.sin(t * 1.9) * 0.10,
        1.52 + Math.sin(t * 2.4) * 0.08 + (1 - enter) * 0.55,
        0.12 + Math.cos(t * 1.7) * 0.08
      );
      heroPlane.rotation.set(
        0.22 + Math.sin(t * 2.1) * 0.07,
        -0.36 + Math.cos(t * 1.5) * 0.16 + (1 - enter) * 0.8,
        0.10 + Math.sin(t * 1.9) * 0.05
      );
      heroRing.position.set(0, 1.50, -0.25);
      heroRing.rotation.set(1.18 + Math.sin(t * 1.2) * 0.08, 0.25 + t * 0.32, 0.18);
      heroRing.scale.setScalar(0.85 + 0.15 * enter);

      const oa = t * 1.35 + 0.4;
      heroOrb.position.set(Math.cos(oa) * 1.12, 1.48 + Math.sin(oa) * 0.30, Math.sin(oa) * 0.65 - 0.1);
      heroGlassOrb.position.set(Math.cos(oa + 2.8) * 0.98, 1.58 + Math.sin(oa + 2.8) * 0.26, Math.sin(oa + 2.8) * 0.62);
    } else if (act === 2) {
      camera.fov = 34;
      camera.position.set(0.25, 1.45, 13.4);
      camera.lookAt(0, -0.15, 0);
      camera.updateProjectionMatrix();
      keyLight.color.setHex(0xfffaf0);
      keyLight.intensity = 2.9;
      keyLight.position.set(-4.5, 9.0, 6.5);
      rimLight.color.setHex(0xd8ecff);
      rimLight.intensity = 2.2;
      accentLight.intensity = 1.2;
      accentLight.color.setHex(0xf97316);

      const panShift = ((params.panY || 1920) - 1920) / 185;
      act2Group.position.set(0, panShift - 0.35, 0);
      act2Group.rotation.y = -0.14 + Math.sin((t - 3.2) * 0.8) * 0.07;

      const barsP = params.barsP || 0;
      for (let i = 0; i < 5; i++) {
        const localP = springPop(clamp((barsP - i * 0.085) / 0.56));
        const h = Math.max(0.04, barHeights[i] * localP);
        barMeshes[i].scale.set(1, h, 1);
      }

      // Trend curve & chrome sphere reveal
      const curveP = easeOutCubic(clamp((t - 4.45) / 0.85));
      trendGeo.setDrawRange(0, Math.floor(trendGeo.index.count * curveP));
      trendMesh.visible = curveP > 0.01;

      const orbT = clamp(curveP, 0.01, 0.99);
      const pt = trendCurve.getPoint(orbT);
      dataOrb.position.set(pt.x, pt.y + 0.35 + Math.sin(t * 3.5) * 0.06, pt.z + 0.15);
      dataOrb.scale.setScalar(0.3 + 0.7 * easeOutCubic(clamp((t - 3.5) / 0.6)));
    } else if (act === 3) {
      camera.fov = 34;
      camera.position.set(0, 0, 9.0);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
      keyLight.color.setHex(0xffffff);
      keyLight.intensity = 2.4;
      keyLight.position.set(-3, 6, 7);
      rimLight.color.setHex(0xbae6fd);
      rimLight.intensity = 2.2;
      accentLight.intensity = 1.6;
      accentLight.color.setHex(0x38bdf8);

      const dt = t - 6.75;
      act3GlassTile.position.set(1.92, 2.72 + Math.sin(dt * 1.8) * 0.12, -1.3);
      act3GlassTile.rotation.set(0.28 + Math.sin(dt * 1.3) * 0.12, -0.45 + dt * 0.25, 0.16);
      act3MiniOrb.position.set(-2.05, -2.55 + Math.cos(dt * 1.6) * 0.1, -1.6);
    } else if (act === 4) {
      camera.fov = 38;
      const dt = t - 10.82;
      const shakeP = (t >= 12.38 && t <= 12.74) ? (1 - (t - 12.38) / 0.36) : 0;
      const shX = Math.sin(t * 78) * 0.12 * shakeP;
      const shY = Math.cos(t * 64) * 0.10 * shakeP;
      camera.position.set(shX, 0.4 + shY, 8.8 - dt * 0.22);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();

      keyLight.color.setHex(0xffffff);
      keyLight.intensity = 1.9;
      keyLight.position.set(-4, 6, 5);
      rimLight.color.setHex(0xef4444);
      rimLight.intensity = 4.2 + (params.redP || 0) * 3.5;
      accentLight.color.setHex(0xef4444);
      accentLight.intensity = 2.8 + (params.redP || 0) * 5.0;
      accentLight.position.set(0, -0.5, 3.5);

      gridHelper.position.z = -2.0 + (dt * 1.2) % 0.85;

      // Two floating obsidian metallic cards banking in dark rim light (well inside 9:16 frame!)
      const enter = easeOutQuart(clamp(dt / 0.65));
      cardLeft.scale.setScalar(0.76);
      cardLeft.position.set(-1.28 + (1 - enter) * -1.2, 2.35 + Math.sin(dt * 1.7) * 0.10, -1.4);
      cardLeft.rotation.set(0.34 + Math.sin(dt * 1.4) * 0.08, 0.48 + dt * 0.14, -0.22);

      cardRight.scale.setScalar(0.76);
      cardRight.position.set(1.32 + (1 - enter) * 1.2, -2.18 + Math.cos(dt * 1.5) * 0.10, -1.3);
      cardRight.rotation.set(-0.24 + Math.cos(dt * 1.3) * 0.08, -0.50 - dt * 0.14, 0.22);

      sparkle1.position.set(1.35, 2.50 + Math.sin(dt * 2.4) * 0.10, -0.6);
      sparkle1.rotation.set(0.2, dt * 1.8, 0.15);
      sparkle2.position.set(-1.45, -2.15 + Math.cos(dt * 2.1) * 0.10, -0.4);
      sparkle2.rotation.set(-0.2, -dt * 1.6, 0.3);
      sparkle3.position.set(0.65, -2.75, -0.9);
      sparkle3.rotation.set(0.1, dt * 2.2, 0);
    } else if (act === 5) {
      camera.fov = 34;
      const dt = t - 13.22;
      camera.position.set(0, 0.3, 9.0);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();

      keyLight.color.setHex(0xffffff);
      keyLight.intensity = 2.6;
      keyLight.position.set(-3.5, 6.5, 6.5);
      rimLight.color.setHex(0x38bdf8);
      rimLight.intensity = 4.0;
      accentLight.color.setHex(0x0ea5e9);
      accentLight.intensity = 3.2;
      accentLight.position.set(0, 1.3, 3.8);

      const pop = springPop(clamp(dt / 0.58));
      act5Group.position.set(0, 1.35, 0);
      act5Group.scale.setScalar(0.42 + 0.32 * pop);
      act5Group.rotation.set(
        0.10 + Math.sin(dt * 2.0) * 0.05,
        -0.32 + dt * 0.45,
        Math.sin(dt * 1.6) * 0.03
      );
      outroSparkle1.rotation.y = dt * 2.2;
      outroSparkle2.rotation.y = -dt * 2.6;
    }

    renderer.render(scene, camera);
    return renderer.domElement;
  }

  return { renderAct };
}

// ============================================================================
// EDITORIAL STUDIO 2D HELPERS
// ============================================================================

// Studio-lit Architectural Grid + Soft Radial Spotlight + Sweeping Ribbon Arcs (Ref 1, 2, 3, 4)
function drawStudioArchCanvas(g, W, H, offsetY) {
  // Warm studio alabaster base with radial vignette (Ref 1 signature lighting)
  const bg = g.createRadialGradient(W * 0.5, H * 0.44, 80, W * 0.5, H * 0.5, H * 0.68);
  bg.addColorStop(0, '#FFFFFF');
  bg.addColorStop(0.58, '#F2F2EC');
  bg.addColorStop(1, '#D5D6CE');
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);

  // Subtle dashed architectural drafting grid (Ref 1 & Ref 4)
  const step = 68;
  const startY = ((offsetY % step) + step) % step;
  g.save();
  g.strokeStyle = 'rgba(20, 22, 28, 0.068)';
  g.lineWidth = 1.25;
  g.setLineDash([5, 6]);
  g.beginPath();
  for (let x = 28; x <= W; x += step) {
    g.moveTo(x + 0.5, 0);
    g.lineTo(x + 0.5, H);
  }
  for (let y = startY; y <= H; y += step) {
    g.moveTo(0, y + 0.5);
    g.lineTo(W, y + 0.5);
  }
  g.stroke();
  g.setLineDash([]);

  // Sweeping architectural translucent grey ribbon arc (Ref 2 & Ref 4 motif)
  g.strokeStyle = 'rgba(20, 24, 34, 0.065)';
  g.lineWidth = 46;
  g.lineCap = 'round';
  g.beginPath();
  g.arc(W * 1.18, H * 0.42 - offsetY * 0.35, 920, Math.PI * 0.68, Math.PI * 1.28);
  g.stroke();

  g.strokeStyle = 'rgba(20, 24, 34, 0.045)';
  g.lineWidth = 22;
  g.beginPath();
  g.arc(-W * 0.25, H * 1.05 - offsetY * 0.5, 860, -Math.PI * 0.35, Math.PI * 0.18);
  g.stroke();

  // Micro engineering registration marks at major grid intersections
  const major = 272;
  const my0 = ((offsetY % major) + major) % major;
  g.strokeStyle = 'rgba(20, 24, 34, 0.16)';
  g.lineWidth = 1.5;
  for (let x = 164; x < W; x += major) {
    for (let y = my0; y < H; y += major) {
      g.beginPath();
      g.moveTo(x - 6, y); g.lineTo(x + 6, y);
      g.moveTo(x, y - 6); g.lineTo(x, y + 6);
      g.stroke();
    }
  }
  g.restore();
}

// Realistic Soft-Focus Foreground Botanical Framing (Ref 1 & Ref 3!)
function drawForegroundBotanicals(g, W, H, t, offsetY = 0) {
  g.save();
  const sway = Math.sin(t * 1.65) * 0.032;
  g.filter = 'blur(6.5px)';
  g.fillStyle = 'rgba(14, 16, 20, 0.88)';

  // Top-left palm/botanical fan entering from corner
  g.save();
  g.translate(-22, -26 - offsetY * 0.15);
  g.rotate(0.18 + sway);
  const topLeaves = [
    { ang: 0.12, len: 295, w: 36 },
    { ang: 0.44, len: 335, w: 40 },
    { ang: 0.78, len: 280, w: 34 },
    { ang: 1.12, len: 235, w: 30 }
  ];
  for (const lf of topLeaves) {
    g.save();
    g.rotate(lf.ang);
    g.beginPath();
    g.moveTo(0, 0);
    g.bezierCurveTo(lf.len * 0.35, -lf.w, lf.len * 0.78, -lf.w * 0.8, lf.len, 0);
    g.bezierCurveTo(lf.len * 0.78, lf.w * 0.8, lf.len * 0.35, lf.w, 0, 0);
    g.fill();
    g.restore();
  }
  g.restore();

  // Bottom-right soft-focus botanical spray
  g.save();
  g.translate(W + 24, H + 28 - offsetY * 0.12);
  g.rotate(Math.PI + 0.14 - sway * 0.9);
  const botLeaves = [
    { ang: 0.15, len: 265, w: 32 },
    { ang: 0.48, len: 310, w: 38 },
    { ang: 0.84, len: 250, w: 30 }
  ];
  for (const lf of botLeaves) {
    g.save();
    g.rotate(lf.ang);
    g.beginPath();
    g.moveTo(0, 0);
    g.bezierCurveTo(lf.len * 0.35, -lf.w, lf.len * 0.78, -lf.w * 0.75, lf.len, 0);
    g.bezierCurveTo(lf.len * 0.78, lf.w * 0.75, lf.len * 0.35, lf.w, 0, 0);
    g.fill();
    g.restore();
  }
  g.restore();
  g.restore();
}

// True Masked Vertical Slot-Machine Rolling Odometer Digit Reel
function drawRollingOdometer(g, cx, cy, targetStr, progress, opts = {}) {
  const fontSize = opts.fontSize || 144;
  const fontWeight = opts.fontWeight || '900';
  const fontFamily = opts.fontFamily || '"Inter", "Plus Jakarta Sans", sans-serif';
  const colorTop = opts.colorTop || '#FF8A2B';
  const colorBot = opts.colorBot || '#EA580C';
  const letterSpacing = opts.letterSpacing || 0;
  const align = opts.align || 'center';

  g.save();
  g.font = fontWeight + ' ' + fontSize + 'px ' + fontFamily;
  g.textBaseline = 'middle';
  g.textAlign = 'center';

  const chars = targetStr.split('');
  const widths = chars.map((ch) => g.measureText(ch).width + letterSpacing);
  const totalW = widths.reduce((a, b) => a + b, 0);

  let startX = cx - totalW / 2;
  if (align === 'left') startX = cx;

  const lineH = fontSize * 1.08;
  const clipH = fontSize * 1.16;

  // Clip vertical window for crisp slot-machine roll
  g.save();
  g.beginPath();
  g.rect(startX - 40, cy - clipH / 2, totalW + 80, clipH);
  g.clip();

  const grad = g.createLinearGradient(0, cy - fontSize * 0.55, 0, cy + fontSize * 0.55);
  grad.addColorStop(0, colorTop);
  grad.addColorStop(1, colorBot);
  g.fillStyle = grad;

  if (opts.glowColor) {
    g.shadowColor = opts.glowColor;
    g.shadowBlur = opts.glowBlur || 24;
  }

  let curX = startX;
  const digitCount = chars.filter((c) => /[0-9]/.test(c)).length;
  let digitIdx = 0;

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const cw = widths[i];
    const charX = curX + cw / 2;

    if (/[0-9]/.test(ch)) {
      const targetDigit = parseInt(ch, 10);
      // Stagger each reel slightly from left to right; rightmost spins more revolutions
      const stagger = digitIdx * 0.08;
      const localP = easeOutQuart(clamp((progress - stagger) / Math.max(0.25, 1 - stagger * 0.7)));
      const spins = 1 + (digitCount - 1 - digitIdx);
      const totalSteps = spins * 10 + targetDigit;
      const val = totalSteps * localP;
      const baseDigit = Math.floor(val);
      const frac = val - baseDigit;
      const vel = (1 - localP) * spins;

      // Subtle motion-blur smear when spinning rapidly
      if (vel > 0.25) {
        g.save();
        g.globalAlpha = clamp(0.28 * Math.min(vel, 1.5), 0, 0.36);
        g.fillText(String((baseDigit + 1) % 10), charX, cy - frac * lineH - 12);
        g.fillText(String(baseDigit % 10), charX, cy + (1 - frac) * lineH + 12);
        g.restore();
      }

      // Draw current and next digit rolling upward
      g.fillText(String(baseDigit % 10), charX, cy - frac * lineH);
      if (frac > 0.001) {
        g.fillText(String((baseDigit + 1) % 10), charX, cy + (1 - frac) * lineH);
      }
      digitIdx++;
    } else {
      // Non-digit character (M, +, x, $, .) pops cleanly with the reel
      const popP = easeOutCubic(clamp((progress - 0.12) / 0.55));
      const offset = (1 - popP) * lineH * 0.65;
      g.save();
      g.globalAlpha = popP;
      g.fillText(ch, charX, cy + offset);
      g.restore();
    }
    curX += cw;
  }

  g.restore();
  g.restore();
}

// Apple/Wise-Grade Layered Elevation Card Helper
function drawAppleCard(g, x, y, w, h, r = 34) {
  g.save();
  // Ambient soft deep shadow
  g.shadowColor = 'rgba(15, 23, 42, 0.085)';
  g.shadowBlur = 52;
  g.shadowOffsetX = 0;
  g.shadowOffsetY = 24;
  roundRect(g, x, y, w, h, r);
  g.fillStyle = '#FFFFFF';
  g.fill();

  // Tight contact shadow
  g.shadowColor = 'rgba(15, 23, 42, 0.05)';
  g.shadowBlur = 10;
  g.shadowOffsetX = 0;
  g.shadowOffsetY = 3;
  g.fill();

  // Crisp hairline outer border
  g.shadowColor = 'transparent';
  g.strokeStyle = 'rgba(15, 23, 42, 0.08)';
  g.lineWidth = 1.5;
  g.stroke();

  // Subtle inner glass top specular edge
  g.save();
  roundRect(g, x + 1, y + 1, w - 2, h - 2, r - 1);
  g.clip();
  const topSheen = g.createLinearGradient(0, y, 0, y + 42);
  topSheen.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
  topSheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
  g.fillStyle = topSheen;
  g.fillRect(x, y, w, 42);
  g.restore();
  g.restore();
}

function drawTelegramPlane2D(g, cx, cy, size, fill = '#FFFFFF') {
  g.save();
  g.translate(cx, cy);
  const s = size / 100;
  g.scale(s, s);
  g.fillStyle = fill;
  g.beginPath();
  g.moveTo(46, -34);
  g.lineTo(-48, 2);
  g.lineTo(-14, 14);
  g.lineTo(30, -18);
  g.lineTo(-4, 20);
  g.lineTo(-2, 42);
  g.lineTo(14, 26);
  g.lineTo(34, 38);
  g.closePath();
  g.fill();
  g.restore();
}

function drawMacCursor(g, x, y, press = 0) {
  g.save();
  g.translate(x, y);
  const sc = 1 - press * 0.14;
  g.scale(sc, sc);
  g.shadowColor = 'rgba(15, 23, 42, 0.30)';
  g.shadowBlur = 18;
  g.shadowOffsetX = 4;
  g.shadowOffsetY = 9;
  g.beginPath();
  g.moveTo(0, 0);
  g.lineTo(0, 58);
  g.lineTo(15, 44);
  g.lineTo(27, 68);
  g.lineTo(37, 63);
  g.lineTo(25, 39);
  g.lineTo(44, 39);
  g.closePath();
  g.fillStyle = '#09090B';
  g.fill();
  g.lineWidth = 3.5;
  g.strokeStyle = '#FFFFFF';
  g.lineJoin = 'round';
  g.stroke();
  g.restore();
}

// Radial Emerald + Gold Sparkle Burst on Campaign Launch
function drawLaunchSparkles(g, cx, cy, p) {
  if (p <= 0 || p >= 1) return;
  g.save();
  const alpha = clamp(1 - Math.pow(p, 1.4));
  g.globalAlpha = alpha;
  const n = 12;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.18;
    const isLong = i % 2 === 0;
    const r0 = (isLong ? 62 : 48) + 46 * easeOutCubic(p);
    const r1 = r0 + (isLong ? 34 : 18) * (1 - p * 0.55);
    g.strokeStyle = isLong ? '#10B981' : '#38BDF8';
    g.lineWidth = (isLong ? 5 : 3.5) * (1 - p * 0.5);
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    g.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    g.stroke();
  }
  g.restore();
}

// Smooth Anti-Aliased Glowing Gradient-Fill Area Sparkline
function drawAreaSparkline(g, x, y, w, h, pts, p, strokeColor, fillTop, fillBot) {
  if (p <= 0.01) return;
  g.save();
  const totalSegs = pts.length - 1;
  const scaled = clamp(p) * totalSegs;
  const full = Math.floor(scaled);
  const frac = scaled - full;

  const px = (i) => x + (i / totalSegs) * w;
  const py = (v) => y + h - v * h;

  const drawn = [];
  for (let i = 0; i <= Math.min(full, totalSegs); i++) {
    drawn.push([px(i), py(pts[i])]);
  }
  if (full < totalSegs) {
    const x0 = px(full), y0 = py(pts[full]);
    const x1 = px(full + 1), y1 = py(pts[full + 1]);
    drawn.push([x0 + (x1 - x0) * frac, y0 + (y1 - y0) * frac]);
  }
  if (drawn.length < 2) { g.restore(); return; }

  // Gradient area fill beneath curve
  g.beginPath();
  g.moveTo(drawn[0][0], y + h);
  for (let i = 0; i < drawn.length; i++) g.lineTo(drawn[i][0], drawn[i][1]);
  g.lineTo(drawn[drawn.length - 1][0], y + h);
  g.closePath();
  const fg = g.createLinearGradient(0, y, 0, y + h);
  fg.addColorStop(0, fillTop);
  fg.addColorStop(1, fillBot);
  g.fillStyle = fg;
  g.fill();

  // Crisp glowing line
  g.beginPath();
  g.moveTo(drawn[0][0], drawn[0][1]);
  for (let i = 1; i < drawn.length; i++) g.lineTo(drawn[i][0], drawn[i][1]);
  g.strokeStyle = strokeColor;
  g.lineWidth = 5;
  g.lineCap = 'round';
  g.lineJoin = 'round';
  g.shadowColor = strokeColor;
  g.shadowBlur = 12;
  g.stroke();

  // Glowing endpoint dot
  const tip = drawn[drawn.length - 1];
  g.shadowBlur = 16;
  g.fillStyle = strokeColor;
  g.beginPath();
  g.arc(tip[0], tip[1], 7, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#FFFFFF';
  g.shadowBlur = 0;
  g.beginPath();
  g.arc(tip[0], tip[1], 3.2, 0, Math.PI * 2);
  g.fill();

  g.restore();
}

// ============================================================================
// FILM DEFINITION (15.0s, 1080x1920, 30fps, exact voiceover timing.json sync)
// ============================================================================
let STUDIO = null;

film({
  title: 'TELES ADS 15s Studio Reel v2',
  seconds: 15,
  stage: '2d',
  size: [1080, 1920],
  look: { light: 'day', floor: '#F2F2EC', accent: '#0284C7' },
  lens: { blur: 0.18, bloom: 0.12, exposure: 0.96, grain: 0.012, vignette: 0.14, saturation: 1.05 },
  follows: {
    'hook.spring': { of: 'hook.slam', swing: 1.5, damp: 0.24, gain: 14 },
    'card.settle': { of: 'bento.live', swing: 1.8, damp: 0.28, gain: 8 }
  },
  light: {
    key: [{ t: 0, v: 1.0 }, { t: 6.7, v: 1.0 }, { t: 10.8, v: 1.02 }, { t: 13.2, v: 1.0 }]
  },
  focus: [{ t: 0, on: 'hero' }],
  moves: {
    'hook.slam': [
      { t: 0, v: 0 },
      { t: 0.62, v: 0 },
      { t: 0.96, v: 1, ease: 'launch', pull: 0.08, sound: 'thud', db: -2 }
    ],
    'hook.sub': [
      { t: 0, v: 0 },
      { t: 1.38, v: 0 },
      { t: 1.78, v: 1, ease: 'out', sound: 'pop', db: -4 }
    ],
    'pan.y': [
      { t: 0, v: 0 },
      { t: 3.00, v: 0 },
      { t: 3.44, v: 1, ease: 'io', sound: 'whoosh-big', db: -2 }
    ],
    'data.count': [
      { t: 0, v: 0 },
      { t: 3.40, v: 0 },
      { t: 4.80, v: 1, ease: 'out', sound: 'pop', db: -5, at: 'land' }
    ],
    'data.bars': [
      { t: 0, v: 0 },
      { t: 4.05, v: 0 },
      { t: 5.30, v: 1, ease: 'out', sound: 'slide', db: -6 }
    ],
    'bento.wipe': [
      { t: 0, v: 0 },
      { t: 6.70, v: 0 },
      { t: 7.10, v: 1, ease: 'io', sound: 'whoosh', db: -3 }
    ],
    'cursor.move': [
      { t: 0, v: 0 },
      { t: 7.12, v: 0 },
      { t: 7.56, v: 1, ease: 'io', quiet: 'leads into click' }
    ],
    'cursor.click': [
      { t: 0, v: 0 },
      { t: 7.56, v: 0 },
      { t: 7.66, v: 1, ease: 'snap', sound: 'click', db: 0 },
      { t: 7.78, v: 0, ease: 'out', quiet: 'button release' }
    ],
    'bento.live': [
      { t: 0, v: 0 },
      { t: 7.68, v: 0 },
      { t: 8.08, v: 1, ease: 'out', sound: 'chime', db: -3 }
    ],
    'bento.kpi': [
      { t: 0, v: 0 },
      { t: 8.18, v: 0 },
      { t: 9.75, v: 1, ease: 'out', sound: 'pop', db: -4, at: 'land' }
    ],
    'climax.cut': [
      { t: 0, v: 0 },
      { t: 10.80, v: 0 },
      { t: 10.84, v: 1, ease: 'hold', sound: 'hit', db: 0 }
    ],
    'climax.red': [
      { t: 0, v: 0 },
      { t: 12.16, v: 0 },
      { t: 12.48, v: 1, ease: 'launch', pull: 0.12, sound: 'thud', db: 1 }
    ],
    'outro.in': [
      { t: 0, v: 0 },
      { t: 13.22, v: 0 },
      { t: 13.68, v: 1, ease: 'out', sound: 'chime', db: -2 }
    ]
  },
  camera: [
    { t: 0, pos: [540, 960], zoom: 1.0 },
    { t: 3.0, pos: [540, 960], zoom: 1.015 },
    { t: 6.7, pos: [540, 960], zoom: 1.0 },
    { t: 10.8, pos: [540, 960], zoom: 1.015 },
    { t: 13.2, pos: [540, 960], zoom: 1.025 },
    { t: 15.0, pos: [540, 960], zoom: 1.0 }
  ],
  sound: {
    bed: { s: 'air', db: -15 },
    hush: [[10.72, 10.86]],
    cues: [
      { t: 0.12, s: 'whoosh', db: -6, for: 'opening hook entrance' },
      { t: 3.65, s: 'tick', db: -7, pitch: 1.1, for: 'counter reel tick 1' },
      { t: 3.90, s: 'tick', db: -7, pitch: 1.2, for: 'counter reel tick 2' },
      { t: 4.15, s: 'tick', db: -7, pitch: 1.3, for: 'counter reel tick 3' },
      { t: 4.40, s: 'tick', db: -6, pitch: 1.4, for: 'counter reel tick 4' },
      { t: 5.45, s: 'pop', db: -6, pitch: 1.05, for: 'badge 1 Targeted' },
      { t: 5.65, s: 'pop', db: -6, pitch: 1.20, for: 'badge 2 Trackable' },
      { t: 5.85, s: 'pop', db: -5, pitch: 1.35, for: 'badge 3 Instant' },
      { t: 12.16, s: 'riser', db: -6, len: 0.55, for: 'riser into STRATEGY punch' }
    ]
  },
  setup(D) {
    D.mark('hero', [540, 960, 900, 1200]);
    STUDIO = createStudio3D(1080, 1920);
  },
  draw(t, m, D) {
    const W = 1080, H = 1920;

    // ========================================================================
    // ACTS 1 & 2: CONTINUOUS ARCHITECTURAL STUDIO CANVAS + REAL 3D PBR
    // ========================================================================
    if (t < 7.12) {
      const panY = m['pan.y'] * H;
      const panVel = (t > 3.00 && t < 3.44) ? Math.sin(clamp((t - 3.00) / 0.44) * Math.PI) : 0;

      // Layer 1: Architectural Drafting Studio Background
      D.layer(0, (g) => {
        drawStudioArchCanvas(g, W, H, panY);
      });

      // Layer 2: Act 1 & Act 2 Content (with vertical whip-pan offset)
      D.layer(1, (g) => {
        // ---------- ACT 1 (y: 0..1920) ----------
        if (panY < H * 0.98) {
          g.save();
          g.translate(0, -panY);

          // Top editorial studio brand micro-header (Ref 1 style)
          g.fillStyle = '#3F434D';
          g.font = '800 22px "Inter", "Plus Jakarta Sans", sans-serif';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText('TELES ADS  •  TELEGRAM GROWTH ENGINE', W / 2, 168);

          // Dotted architectural focus circle behind 3D hero plane (Ref 4 motif!)
          const ringP = easeOutCubic(clamp(t / 0.65));
          g.save();
          g.translate(W / 2, 625);
          g.rotate(t * 0.14);
          g.scale(0.85 + 0.15 * ringP, 0.85 + 0.15 * ringP);
          g.strokeStyle = 'rgba(20, 24, 34, 0.24)';
          g.lineWidth = 2.5;
          g.setLineDash([7, 9]);
          g.beginPath();
          g.arc(0, 0, 248, 0, Math.PI * 2);
          g.stroke();
          g.setLineDash([]);
          g.restore();

          // Real Three.js PBR 3D Obsidian-Chrome Telegram Jet + Cast Shadow!
          const glCanvas1 = STUDIO.renderAct(1, t, { panY: 0 });
          g.drawImage(glCanvas1, 0, 0, W, H);

          // Sleek dark obsidian pill: "STOP GUESSING" (Ref 1 charcoal pill craft!)
          const pillP = springPop(clamp((t - 0.10) / 0.42));
          if (pillP > 0.01) {
            g.save();
            g.translate(W / 2, 958);
            g.scale(pillP, pillP);
            g.shadowColor = 'rgba(9, 9, 11, 0.24)';
            g.shadowBlur = 28;
            g.shadowOffsetY = 12;
            roundRect(g, -206, -38, 412, 76, 38);
            const pg = g.createLinearGradient(0, -38, 0, 38);
            pg.addColorStop(0, '#27272A');
            pg.addColorStop(1, '#111114');
            g.fillStyle = pg;
            g.fill();
            g.shadowColor = 'transparent';
            g.strokeStyle = 'rgba(255, 255, 255, 0.14)';
            g.lineWidth = 1.5;
            g.stroke();

            // Luminous cyan pulse dot
            g.fillStyle = '#38BDF8';
            g.shadowColor = '#38BDF8';
            g.shadowBlur = 10;
            g.beginPath();
            g.arc(-154, 0, 7.5, 0, Math.PI * 2);
            g.fill();
            g.shadowColor = 'transparent';
            g.shadowBlur = 0;

            g.fillStyle = '#FAFAFA';
            g.font = '700 28px "Inter", "Plus Jakarta Sans", sans-serif';
            g.textAlign = 'center';
            g.textBaseline = 'middle';
            g.fillText('STOP GUESSING', 14, 1);
            g.restore();
          }

          // Hero Editorial Headline: "Telegram Ads" (massive tight Inter Black metallic fill)
          const slamP = m['hook.slam'];
          if (slamP > 0.01) {
            const slideY = (1 - slamP) * 90;
            const blurAlpha = clamp((1 - slamP) * 0.35, 0, 0.35);

            g.save();
            g.translate(W / 2, 1168 + slideY);
            g.font = '900 124px "Inter", "Plus Jakarta Sans", sans-serif';
            g.textAlign = 'center';
            g.textBaseline = 'middle';

            // Velocity motion-blur trail during slam
            if (blurAlpha > 0.02) {
              g.save();
              g.globalAlpha = blurAlpha;
              g.fillStyle = '#18181B';
              g.fillText('Telegram Ads', 0, -28);
              g.fillText('Telegram Ads', 0, 26);
              g.restore();
            }

            // Metallic obsidian gradient text fill (Ref 1 & Ref 4!)
            const tg = g.createLinearGradient(0, -68, 0, 62);
            tg.addColorStop(0, '#3F434D');
            tg.addColorStop(0.45, '#111318');
            tg.addColorStop(1, '#09090B');
            g.fillStyle = tg;
            g.globalAlpha = clamp(slamP * 1.4);
            g.shadowColor = 'rgba(0, 0, 0, 0.10)';
            g.shadowBlur = 18;
            g.shadowOffsetY = 8;
            g.fillText('Telegram Ads', 0, 0);
            g.restore();
          }

          // Editorial Italic Serif Pairing: "That Actually Scale." (Playfair Display Italic!)
          const subP = m['hook.sub'];
          if (subP > 0.01) {
            g.save();
            g.translate(W / 2, 1308 + (1 - subP) * 32);
            g.globalAlpha = subP;
            g.fillStyle = '#1E293B';
            g.font = 'italic 500 72px "Playfair Display", "Instrument Serif", Georgia, serif';
            g.textAlign = 'center';
            g.textBaseline = 'middle';
            g.fillText('That Actually Scale.', 0, 0);

            // Precision sapphire architectural underline drawing symmetrically from center
            const uw = 430 * easeOutCubic(subP);
            const ug = g.createLinearGradient(-uw / 2, 0, uw / 2, 0);
            ug.addColorStop(0, 'rgba(2, 132, 199, 0.15)');
            ug.addColorStop(0.5, '#0284C7');
            ug.addColorStop(1, 'rgba(2, 132, 199, 0.15)');
            g.fillStyle = ug;
            roundRect(g, -uw / 2, 54, uw, 5, 2.5);
            g.fill();
            g.restore();
          }

          // Subtle bottom editorial footnote
          const footP = easeOutCubic(clamp((t - 1.85) / 0.5));
          if (footP > 0.01) {
            g.save();
            g.globalAlpha = 0.65 * footP;
            g.fillStyle = '#334155';
            g.font = '600 26px "DM Mono", "Inter", monospace';
            g.textAlign = 'center';
            g.fillText('950M+ USERS   •   ZERO AD FATIGUE', W / 2, 1560);
            g.restore();
          }

          g.restore();
        }

        // ---------- ACT 2 (y: 1920..3840) ----------
        if (panY > H * 0.02) {
          g.save();
          g.translate(0, H - panY);

          // Kicker label
          g.fillStyle = '#475569';
          g.font = '800 24px "Inter", "Plus Jakarta Sans", sans-serif';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText('MASSIVE UNTOUCHED REACH', W / 2, 196);

          // True Masked Rolling Odometer Digit Reel: 0 -> 950M+
          drawRollingOdometer(g, W / 2, 336, '950M+', m['data.count'], {
            fontSize: 162,
            fontWeight: '900',
            fontFamily: '"Inter", "Plus Jakarta Sans", sans-serif',
            colorTop: '#FB923C',
            colorBot: '#EA580C',
            glowColor: 'rgba(234, 88, 12, 0.22)',
            glowBlur: 28
          });

          // Refined italic serif subtitle
          g.fillStyle = '#1E293B';
          g.font = 'italic 500 44px "Playfair Display", Georgia, serif';
          g.textAlign = 'center';
          g.fillText('Active Telegram Users Worldwide', W / 2, 464);

          // Real Three.js PBR 3D Sculpted Beveled Monolith Bars + Chrome Orb + 3D Trend Curve!
          const glCanvas2 = STUDIO.renderAct(2, t, { panY: H, barsP: m['data.bars'] });
          g.drawImage(glCanvas2, 0, 0, W, H);

          // Clean floating glass growth badge above the 3D bars
          const growthP = springPop(clamp((t - 4.75) / 0.42));
          if (growthP > 0.01) {
            g.save();
            g.translate(770, 588);
            g.scale(growthP, growthP);
            g.shadowColor = 'rgba(15, 23, 42, 0.12)';
            g.shadowBlur = 24;
            g.shadowOffsetY = 10;
            roundRect(g, -138, -32, 276, 64, 32);
            g.fillStyle = 'rgba(255, 255, 255, 0.92)';
            g.fill();
            g.shadowColor = 'transparent';
            g.strokeStyle = 'rgba(16, 185, 129, 0.35)';
            g.lineWidth = 2;
            g.stroke();
            g.fillStyle = '#059669';
            g.font = '800 28px "Inter", sans-serif';
            g.textAlign = 'center';
            g.textBaseline = 'middle';
            g.fillText('↑ +340% YoY', 0, 1);
            g.restore();
          }

          // Subtle baseline week labels under 3D monoliths
          const labelP = easeOutCubic(clamp((t - 4.25) / 0.5));
          if (labelP > 0.01) {
            g.save();
            g.globalAlpha = 0.72 * labelP;
            g.fillStyle = '#334155';
            g.font = '700 24px "DM Mono", monospace';
            g.textAlign = 'center';
            const xs = [258, 398, 540, 682, 822];
            ['W1', 'W2', 'W3', 'W4', 'W5'].forEach((lb, i) => g.fillText(lb, xs[i], 1388));
            g.restore();
          }

          // 3 Editorial Dashed Callout Pills: Targeted, Trackable, Instant
          const badges = [
            { text: 'Targeted', color: '#0284C7', t0: 5.38 },
            { text: 'Trackable', color: '#6366F1', t0: 5.58 },
            { text: 'Instant', color: '#10B981', t0: 5.78 }
          ];
          badges.forEach((b, i) => {
            const p = springPop(clamp((t - b.t0) / 0.38));
            if (p <= 0.01) return;
            const bx = 204 + i * 336;
            const by = 1560;
            g.save();
            g.translate(bx, by);
            g.scale(p, p);
            g.shadowColor = 'rgba(15, 23, 42, 0.09)';
            g.shadowBlur = 24;
            g.shadowOffsetY = 10;
            roundRect(g, -144, -46, 288, 92, 46);
            g.fillStyle = '#FFFFFF';
            g.fill();
            g.shadowColor = 'transparent';
            g.strokeStyle = b.color;
            g.lineWidth = 2.5;
            g.setLineDash([8, 7]);
            g.stroke();
            g.setLineDash([]);
            g.fillStyle = '#09090B';
            g.font = '800 32px "Inter", "Plus Jakarta Sans", sans-serif';
            g.textAlign = 'center';
            g.textBaseline = 'middle';
            g.fillText(b.text, 0, 1);
            g.restore();
          });

          g.restore();
        }
      });

      // Layer 3: Soft-Focus Foreground Botanical Framing (Depth of Field!)
      D.layer(1.3, (g) => {
        drawForegroundBotanicals(g, W, H, t, panY * 0.25);
      });

      // True Velocity-Driven Directional Vertical Motion Blur during Whip-Pan!
      if (panVel > 0.04) {
        D.layer(1.5, (g) => {
          g.save();
          const grad = g.createLinearGradient(0, 0, 0, H);
          grad.addColorStop(0, `rgba(242, 242, 236, ${0.32 * panVel})`);
          grad.addColorStop(0.5, `rgba(255, 255, 255, ${0.18 * panVel})`);
          grad.addColorStop(1, `rgba(213, 214, 206, ${0.32 * panVel})`);
          g.fillStyle = grad;
          g.fillRect(0, 0, W, H);

          // Fine high-speed directional optical streaks
          g.strokeStyle = `rgba(15, 23, 42, ${0.14 * panVel})`;
          g.lineWidth = 2.5;
          for (let i = 0; i < 24; i++) {
            const lx = 40 + D.rnd(i + 17) * 1000;
            const ly = D.rnd(i + 61) * H;
            const len = (140 + D.rnd(i + 91) * 260) * panVel;
            g.beginPath();
            g.moveTo(lx, ly - len);
            g.lineTo(lx, ly + len);
            g.stroke();
          }
          g.restore();
        });
      }
    }

    // ========================================================================
    // ACT 3: APPLE / WISE-GRADE FINTECH BENTO UI + 3D FROSTED GLASS (6.70–10.82s)
    // ========================================================================
    if (t >= 6.70 && t < 10.82) {
      const wp = easeInOutCubic(m['bento.wipe']);
      const slideInY = (1 - wp) * H;

      D.layer(2, (g) => {
        g.save();
        g.translate(0, slideInY);

        // Crisp Apple/iOS clean studio workspace (#FAFAFC with soft skylight)
        const bg = g.createRadialGradient(W * 0.5, H * 0.25, 100, W * 0.5, H * 0.5, H * 0.78);
        bg.addColorStop(0, '#FFFFFF');
        bg.addColorStop(0.65, '#F6F8FB');
        bg.addColorStop(1, '#EBF0F7');
        g.fillStyle = bg;
        g.fillRect(0, 0, W, H);

        // Ultra-refined hairline dot grid
        g.fillStyle = 'rgba(15, 23, 42, 0.08)';
        for (let x = 44; x < W; x += 54) {
          for (let y = 44; y < H; y += 54) {
            g.beginPath();
            g.arc(x, y, 1.5, 0, Math.PI * 2);
            g.fill();
          }
        }

        // Real Three.js PBR 3D Frosted-Glass Sapphire Accent Tile in background depth!
        const glCanvas3 = STUDIO.renderAct(3, t);
        g.drawImage(glCanvas3, 0, 0, W, H);

        // Top Clean Header Bar (iOS / Wise style)
        g.fillStyle = '#64748B';
        g.font = '700 24px "Inter", "Plus Jakarta Sans", sans-serif';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText('TELES ADS  •  CAMPAIGN CONSOLE', W / 2, 196);

        // ---------- HERO BENTO CARD: TELEGRAM CHANNEL BLAST ----------
        const cardPop = springPop(clamp((t - 6.80) / 0.42));
        const liveP = m['bento.live'];
        const isLive = liveP > 0.35;

        g.save();
        g.translate(W / 2, 540 + (m['card.settle'] || 0));
        g.scale(0.94 + 0.06 * cardPop, 0.94 + 0.06 * cardPop);

        drawAppleCard(g, -456, -252, 912, 504, 38);

        // Glossy Telegram App Icon Badge
        const iconGrad = g.createLinearGradient(-406, -200, -312, -106);
        iconGrad.addColorStop(0, '#38BDF8');
        iconGrad.addColorStop(1, '#0284C7');
        g.shadowColor = 'rgba(2, 132, 199, 0.32)';
        g.shadowBlur = 22;
        g.shadowOffsetY = 10;
        roundRect(g, -406, -200, 96, 96, 26);
        g.fillStyle = iconGrad;
        g.fill();
        g.shadowColor = 'transparent';
        drawTelegramPlane2D(g, -358, -152, 54, '#FFFFFF');

        // Card Title & Subtitle
        g.fillStyle = '#09090B';
        g.font = '800 38px "Inter", "Plus Jakarta Sans", sans-serif';
        g.textAlign = 'left';
        g.textBaseline = 'middle';
        g.fillText('Telegram Channel Blast', -284, -170);

        g.fillStyle = '#64748B';
        g.font = '500 25px "Inter", sans-serif';
        g.fillText('420 Verified Channels  •  Tier-1 Geo', -284, -124);

        // Right Status Pill (READY -> LIVE)
        roundRect(g, 268, -182, 140, 46, 23);
        g.fillStyle = isLive ? 'rgba(16, 185, 129, 0.14)' : '#F1F5F9';
        g.fill();
        g.fillStyle = isLive ? '#059669' : '#475569';
        g.beginPath();
        g.arc(294, -159, 6, 0, Math.PI * 2);
        g.fill();
        g.font = '700 22px "Inter", sans-serif';
        g.textAlign = 'left';
        g.fillText(isLive ? 'LIVE' : 'READY', 310, -158);

        // Subtle divider hairline
        g.fillStyle = '#F1F5F9';
        g.fillRect(-406, -74, 812, 2);

        // 3 Segmented Targeting Chips
        const chips = ['Crypto & Web3', 'SaaS Founders', 'EN / Global'];
        chips.forEach((ch, i) => {
          const cx = -406 + i * 276;
          roundRect(g, cx, -44, 258, 56, 16);
          g.fillStyle = '#F8FAFC';
          g.fill();
          g.strokeStyle = '#E2E8F0';
          g.lineWidth = 1.5;
          g.stroke();
          g.fillStyle = '#334155';
          g.font = '600 24px "Inter", sans-serif';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText(ch, cx + 129, -15);
        });

        // Primary Interactive CTA Button: "Launch Campaign ->" => "✓ Campaign Live"
        const clickPress = m['cursor.click'];
        const btnScale = 1 - clickPress * 0.045;
        g.save();
        g.translate(0, 124);
        g.scale(btnScale, btnScale);

        if (isLive) {
          const lg = g.createLinearGradient(-290, -48, 290, 48);
          lg.addColorStop(0, '#10B981');
          lg.addColorStop(1, '#059669');
          g.shadowColor = 'rgba(16, 185, 129, 0.36)';
          g.shadowBlur = 32;
          g.shadowOffsetY = 12;
          roundRect(g, -296, -50, 592, 100, 50);
          g.fillStyle = lg;
          g.fill();
          g.shadowColor = 'transparent';
          g.fillStyle = '#FFFFFF';
          g.font = '800 34px "Inter", sans-serif';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText('✓   Campaign Live', 0, 2);
        } else {
          const bgBtn = g.createLinearGradient(0, -50, 0, 50);
          bgBtn.addColorStop(0, '#1E2028');
          bgBtn.addColorStop(1, '#09090B');
          g.shadowColor = 'rgba(9, 9, 11, 0.28)';
          g.shadowBlur = 28;
          g.shadowOffsetY = 12;
          roundRect(g, -296, -50, 592, 100, 50);
          g.fillStyle = bgBtn;
          g.fill();
          g.shadowColor = 'transparent';
          g.fillStyle = '#FFFFFF';
          g.font = '800 34px "Inter", sans-serif';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText('Launch Campaign   →', 0, 2);
        }
        g.restore();

        // Sparkle burst on click!
        if (t >= 7.66 && t <= 8.45) {
          drawLaunchSparkles(g, 0, 124, (t - 7.66) / 0.78);
        }

        // Smooth macOS Cursor gliding onto Launch Campaign button
        const cm = easeInOutCubic(m['cursor.move']);
        if (t >= 7.06 && t <= 8.65) {
          const fadeOut = t > 8.15 ? clamp(1 - (t - 8.15) / 0.45) : 1;
          const cx = 360 - cm * 290;
          const cy = 290 - cm * 158;
          g.save();
          g.globalAlpha = fadeOut;
          drawMacCursor(g, cx, cy, clickPress);
          g.restore();
        }
        g.restore(); // end Hero Card

        // ---------- STACKED KPI CARD 1: AVERAGE ROAS (3.8x) ----------
        const kpi1Pop = springPop(clamp((t - 8.05) / 0.44));
        const kpiP = m['bento.kpi'];
        if (kpi1Pop > 0.01) {
          g.save();
          g.translate(W / 2, 1030 + (1 - kpi1Pop) * 65);
          g.scale(0.94 + 0.06 * kpi1Pop, 0.94 + 0.06 * kpi1Pop);
          drawAppleCard(g, -456, -164, 912, 328, 36);

          g.fillStyle = '#64748B';
          g.font = '700 24px "Inter", sans-serif';
          g.textAlign = 'left';
          g.textBaseline = 'middle';
          g.fillText('AVERAGE ROAS', -404, -106);

          // Rolling Odometer Reel -> 3.8x
          drawRollingOdometer(g, -404, -8, '3.8x', kpiP, {
            fontSize: 108,
            fontWeight: '900',
            colorTop: '#18181B',
            colorBot: '#09090B',
            align: 'left'
          });

          // Emerald Delta Pill
          roundRect(g, -404, 72, 266, 48, 24);
          g.fillStyle = 'rgba(16, 185, 129, 0.12)';
          g.fill();
          g.fillStyle = '#059669';
          g.font = '700 24px "Inter", sans-serif';
          g.fillText('↑ +142% vs Meta', -380, 97);

          // Smooth Glowing Emerald Area Sparkline
          drawAreaSparkline(
            g, 18, -96, 386, 206,
            [0.14, 0.22, 0.19, 0.38, 0.48, 0.62, 0.78, 0.94],
            easeOutCubic(clamp((t - 8.30) / 1.15)),
            '#10B981', 'rgba(16, 185, 129, 0.26)', 'rgba(16, 185, 129, 0.0)'
          );
          g.restore();
        }

        // ---------- STACKED KPI CARD 2: VERIFIED CPC ($0.02) ----------
        const kpi2Pop = springPop(clamp((t - 8.42) / 0.44));
        if (kpi2Pop > 0.01) {
          g.save();
          g.translate(W / 2, 1408 + (1 - kpi2Pop) * 65);
          g.scale(0.94 + 0.06 * kpi2Pop, 0.94 + 0.06 * kpi2Pop);
          drawAppleCard(g, -456, -164, 912, 328, 36);

          g.fillStyle = '#64748B';
          g.font = '700 24px "Inter", sans-serif';
          g.textAlign = 'left';
          g.textBaseline = 'middle';
          g.fillText('VERIFIED CPC', -404, -106);

          // Rolling Odometer Reel -> $0.02
          drawRollingOdometer(g, -404, -8, '$0.02', clamp((kpiP - 0.12) / 0.88), {
            fontSize: 108,
            fontWeight: '900',
            colorTop: '#0284C7',
            colorBot: '#0369A1',
            align: 'left'
          });

          // Sapphire Delta Pill
          roundRect(g, -404, 72, 266, 48, 24);
          g.fillStyle = 'rgba(2, 132, 199, 0.12)';
          g.fill();
          g.fillStyle = '#0284C7';
          g.font = '700 24px "Inter", sans-serif';
          g.fillText('↓ -86% Lower Cost', -380, 97);

          // Smooth Glowing Sapphire Area Sparkline
          drawAreaSparkline(
            g, 18, -96, 386, 206,
            [0.88, 0.76, 0.64, 0.52, 0.36, 0.24, 0.16, 0.12],
            easeOutCubic(clamp((t - 8.65) / 1.15)),
            '#0284C7', 'rgba(2, 132, 199, 0.24)', 'rgba(2, 132, 199, 0.0)'
          );
          g.restore();
        }

        g.restore();
      });
    }

    // ========================================================================
    // ACT 4: HIGH-CONTRAST OBSIDIAN 3D CLIMAX (10.82–13.24s)
    // ========================================================================
    if (t >= 10.82 && t < 13.24) {
      const redP = m['climax.red'];
      const shakeP = (t >= 12.38 && t <= 12.74) ? (1 - (t - 12.38) / 0.36) : 0;
      const sx = Math.sin(t * 92) * 14 * shakeP;
      const sy = Math.cos(t * 74) * 11 * shakeP;

      D.layer(3, (g) => {
        g.save();
        g.translate(sx, sy);

        // Stark obsidian studio backdrop with volumetric crimson glow on slam
        g.fillStyle = '#070709';
        g.fillRect(-30, -30, W + 60, H + 60);

        if (redP > 0.01) {
          const rg = g.createRadialGradient(W / 2, 1180, 30, W / 2, 1180, 680);
          rg.addColorStop(0, `rgba(239, 68, 68, ${0.38 * redP})`);
          rg.addColorStop(0.55, `rgba(185, 28, 28, ${0.14 * redP})`);
          rg.addColorStop(1, 'rgba(7, 7, 9, 0)');
          g.fillStyle = rg;
          g.fillRect(0, 0, W, H);
        }

        // Real Three.js PBR 3D Perspective Grid + 2 Tilted Metal Ad Cards + 3D Sparkles!
        const glCanvas4 = STUDIO.renderAct(4, t, { redP });
        g.drawImage(glCanvas4, 0, 0, W, H);

        // Word-by-word kinetic illumination: ZERO / WASTED / SPEND.
        const words = [
          { text: 'ZERO', y: 690, t0: 10.86 },
          { text: 'WASTED', y: 816, t0: 11.20 },
          { text: 'SPEND.', y: 942, t0: 11.70 }
        ];
        words.forEach((w) => {
          const wp = easeOutQuart(clamp((t - w.t0) / 0.28));
          if (wp <= 0.01) return;
          g.save();
          g.translate(W / 2, w.y + (1 - wp) * 32);
          g.globalAlpha = wp;
          g.font = '900 116px "Inter", "Plus Jakarta Sans", sans-serif';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.shadowColor = 'rgba(255, 255, 255, 0.28)';
          g.shadowBlur = 24;
          g.fillStyle = '#FFFFFF';
          g.fillText(w.text, 0, 0);
          g.restore();
        });

        // Italic Serif Lead-in: "Pure"
        const pureP = easeOutCubic(clamp((t - 12.10) / 0.26));
        if (pureP > 0.01) {
          g.save();
          g.translate(W / 2, 1086);
          g.globalAlpha = pureP;
          g.fillStyle = '#94A3B8';
          g.font = 'italic 500 66px "Playfair Display", Georgia, serif';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText('Pure', 0, 0);
          g.restore();
        }

        // Massive Crimson Impact Slam: "STRATEGY."
        if (redP > 0.01) {
          const sc = 1.32 - 0.32 * easeOutQuart(redP);
          g.save();
          g.translate(W / 2, 1214);
          g.scale(sc, sc);
          g.globalAlpha = clamp(redP * 1.5);
          g.font = '900 144px "Inter", "Anton", sans-serif';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.shadowColor = 'rgba(239, 68, 68, 0.72)';
          g.shadowBlur = 46;
          const cg = g.createLinearGradient(0, -72, 0, 72);
          cg.addColorStop(0, '#FF6B6B');
          cg.addColorStop(0.5, '#EF4444');
          cg.addColorStop(1, '#DC2626');
          g.fillStyle = cg;
          g.fillText('STRATEGY.', 0, 0);
          g.restore();
        }

        g.restore();
      });
    }

    // ========================================================================
    // ACT 5: SCULPTED 3D BRAND OUTRO (13.24–15.00s)
    // ========================================================================
    if (t >= 13.24) {
      const outP = easeOutCubic(m['outro.in']);

      D.layer(4, (g) => {
        // Deep obsidian studio with luminous sapphire radial spotlight
        const bg = g.createRadialGradient(W / 2, 740, 40, W / 2, 860, 1080);
        bg.addColorStop(0, '#0F1B2E');
        bg.addColorStop(0.45, '#080C14');
        bg.addColorStop(1, '#040508');
        g.fillStyle = bg;
        g.fillRect(0, 0, W, H);

        // Real Three.js PBR 3D Brushed-Chrome & Obsidian-Glass TELES Emblem!
        const glCanvas5 = STUDIO.renderAct(5, t);
        g.drawImage(glCanvas5, 0, 0, W, H);

        // Crisp Wordmark: TELES ADS
        g.save();
        g.globalAlpha = outP;
        g.translate(W / 2, 1046 + (1 - outP) * 28);
        g.fillStyle = '#FFFFFF';
        g.font = '900 108px "Inter", "Plus Jakarta Sans", sans-serif';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.shadowColor = 'rgba(56, 189, 248, 0.25)';
        g.shadowBlur = 24;
        g.fillText('TELES ADS', 0, 0);
        g.restore();

        // Editorial Serif Italic Tagline
        const tagP = easeOutCubic(clamp((t - 13.48) / 0.42));
        if (tagP > 0.01) {
          g.save();
          g.globalAlpha = tagP;
          g.translate(W / 2, 1148);
          g.fillStyle = '#CBD5E1';
          g.font = 'italic 400 44px "Playfair Display", Georgia, serif';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText('Scale Smarter on Telegram.', 0, 0);
          g.restore();
        }

        // Sleek Elevated CTA Pill: telesads.com
        const ctaP = springPop(clamp((t - 13.68) / 0.42));
        if (ctaP > 0.01) {
          g.save();
          g.translate(W / 2, 1296);
          g.scale(ctaP, ctaP);
          g.shadowColor = 'rgba(56, 189, 248, 0.35)';
          g.shadowBlur = 32;
          g.shadowOffsetY = 8;
          roundRect(g, -210, -48, 420, 96, 48);
          g.fillStyle = '#FFFFFF';
          g.fill();
          g.shadowColor = 'transparent';
          g.fillStyle = '#09090B';
          g.font = '800 36px "Inter", "Plus Jakarta Sans", sans-serif';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText('telesads.com', 0, 1);
          g.restore();
        }

        // X Handle: @TelesAdsx
        const hP = easeOutCubic(clamp((t - 13.92) / 0.38));
        if (hP > 0.01) {
          g.save();
          g.globalAlpha = hP;
          g.fillStyle = '#38BDF8';
          g.font = '700 30px "Inter", sans-serif';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText('@TelesAdsx', W / 2, 1418);
          g.restore();
        }
      });
    }
  }
});
