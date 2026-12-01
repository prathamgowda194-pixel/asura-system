import * as THREE from 'three';
import {
  createLimestoneTextures,
  createWoodTextures,
  createMarbleTexture,
  createRugTexture,
  createAbstractArtTexture,
  createLaptopScreenCanvas,
  createMonumentWordmarkTexture,
} from './materials3d.js';

/* ============================================================================
   SOLMERE 3D // COMPLETE REAL-SCALE ARCHITECTURAL RESORT & 4-ROOM SUITE
   - 4 Raycast-Selectable Lakeside Gabled Villas with Hover Outline & Door Rig
   - Giant 3D SOLMERE Monument Behind Roofs (Reflected Live in Mirror Lake!)
   - Interconnected 4-Room Interior Suite: Foyer -> Great Room -> Kitchen -> Study
   - Real 3D Glowing Study Laptop Mesh for Continuous Portal Zoom into Dossier
============================================================================ */

export const VILLA_CATALOG = [
  {
    index: 0,
    slug: 'aurora',
    name: 'THE AURORA',
    kicker: 'RESIDENCE 01 // WEST COVE',
    x: -19.5,
    area: '580 m²',
    suites: '4 Suites',
    guests: '10',
  },
  {
    index: 1,
    slug: 'lantern',
    name: 'THE LANTERN',
    kicker: 'RESIDENCE 02 // FLAGSHIP PENINSULA',
    x: -6.5,
    area: '685 m²',
    suites: '4 Suites',
    guests: '12',
  },
  {
    index: 2,
    slug: 'fjord',
    name: 'THE FJORD',
    kicker: 'RESIDENCE 03 // CENTRAL SHORE',
    x: 6.5,
    area: '620 m²',
    suites: '4 Suites',
    guests: '12',
  },
  {
    index: 3,
    slug: 'summit',
    name: 'THE SUMMIT',
    kicker: 'RESIDENCE 04 // EAST BLUFF',
    x: 19.5,
    area: '740 m²',
    suites: '5 Suites',
    guests: '14',
  },
];

export function buildSolmere3DWorld(scene) {
  const texLoader = new THREE.TextureLoader();
  const loadSRGB = (url) => {
    const t = texLoader.load(url);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };

  // Load Nano Banana twilight alpine vistas for 3D window backdrops & laptop dossier preview
  const vistaMountainsTex = loadSRGB('assets/lantern_hero.jpg');
  const vistaFoyerTex = loadSRGB('assets/room_foyer.jpg');
  const vistaGreatTex = loadSRGB('assets/room_great.jpg');
  const vistaKitchenTex = loadSRGB('assets/room_kitchen.jpg');
  const vistaStudyTex = loadSRGB('assets/room_study.jpg');

  // Shared PBR Materials
  const stoneTex = createLimestoneTextures(3, 2);
  const stoneWallTex = createLimestoneTextures(4, 3);
  const cedarTex = createWoodTextures('cedar', 3, 3);
  const oakTex = createWoodTextures('oak', 2, 2);
  const walnutTex = createWoodTextures('walnut', 2, 2);
  const darkBeamTex = createWoodTextures('darkBeam', 1, 2);
  const marbleMap = createMarbleTexture();
  const sisalMap = createRugTexture('sisal');
  const studyRugMap = createRugTexture('diamond');
  const sumiArtMap = createAbstractArtTexture();

  const mats = {
    limestone: new THREE.MeshStandardMaterial({
      map: stoneWallTex.map,
      bumpMap: stoneWallTex.bumpMap,
      bumpScale: 0.03,
      roughness: 0.72,
      metalness: 0.04,
    }),
    limestoneFloor: new THREE.MeshStandardMaterial({
      map: stoneTex.map,
      bumpMap: stoneTex.bumpMap,
      bumpScale: 0.012,
      roughness: 0.34,
      metalness: 0.08,
    }),
    cedar: new THREE.MeshStandardMaterial({
      map: cedarTex.map,
      bumpMap: cedarTex.bumpMap,
      bumpScale: 0.025,
      roughness: 0.62,
      metalness: 0.05,
    }),
    oak: new THREE.MeshStandardMaterial({
      map: oakTex.map,
      bumpMap: oakTex.bumpMap,
      bumpScale: 0.015,
      roughness: 0.45,
      metalness: 0.06,
    }),
    walnut: new THREE.MeshStandardMaterial({
      map: walnutTex.map,
      bumpMap: walnutTex.bumpMap,
      bumpScale: 0.018,
      roughness: 0.42,
      metalness: 0.08,
    }),
    darkBeam: new THREE.MeshStandardMaterial({
      map: darkBeamTex.map,
      roughness: 0.78,
      metalness: 0.05,
    }),
    slateRoof: new THREE.MeshStandardMaterial({
      color: 0x151c24,
      roughness: 0.48,
      metalness: 0.32,
    }),
    blackSteel: new THREE.MeshStandardMaterial({
      color: 0x12161b,
      roughness: 0.32,
      metalness: 0.78,
    }),
    bronze: new THREE.MeshStandardMaterial({
      color: 0x9c7e5e,
      roughness: 0.28,
      metalness: 0.85,
    }),
    glass: new THREE.MeshPhysicalMaterial({
      color: 0x9ec8e8,
      transparent: true,
      opacity: 0.22,
      roughness: 0.06,
      metalness: 0.1,
      reflectivity: 0.9,
      depthWrite: false,
    }),
    marble: new THREE.MeshStandardMaterial({
      map: marbleMap,
      roughness: 0.18,
      metalness: 0.08,
    }),
    boucle: new THREE.MeshStandardMaterial({
      color: 0xf1ece2,
      roughness: 0.92,
      metalness: 0.0,
    }),
    warmGlow: new THREE.MeshBasicMaterial({ color: 0xffd79b }),
    poolGlow: new THREE.MeshStandardMaterial({
      color: 0x1ee3cf,
      emissive: 0x0ea59a,
      emissiveIntensity: 1.35,
      roughness: 0.12,
      metalness: 0.15,
    }),
    boulder: new THREE.MeshStandardMaterial({
      color: 0x242e2c,
      roughness: 0.88,
      metalness: 0.06,
      flatShading: true,
    }),
    moss: new THREE.MeshStandardMaterial({
      color: 0x1e3326,
      roughness: 0.95,
      flatShading: true,
    }),
    cobaltDoor: new THREE.MeshStandardMaterial({
      color: 0x0b4fd6,
      emissive: 0x062a78,
      emissiveIntensity: 0.55,
      roughness: 0.35,
    }),
  };

  /* ==========================================================================
     1. SKY DOME, TWILIGHT MOUNTAIN RANGE, PINES & GIANT 3D SOLMERE MONUMENT
  ========================================================================== */

  const exteriorGroup = new THREE.Group();
  scene.add(exteriorGroup);

  // Twilight gradient sky dome
  const skyGeo = new THREE.SphereGeometry(165, 32, 20);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {},
    vertexShader: `
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      varying vec3 vWorld;
      void main() {
        float h = clamp((vWorld.y + 8.0) / 88.0, 0.0, 1.0);
        vec3 horizon = vec3(0.16, 0.30, 0.52);
        vec3 midSky  = vec3(0.05, 0.13, 0.28);
        vec3 zenith  = vec3(0.02, 0.05, 0.13);
        vec3 col = mix(horizon, midSky, smoothstep(0.0, 0.42, h));
        col = mix(col, zenith, smoothstep(0.38, 1.0, h));
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  exteriorGroup.add(new THREE.Mesh(skyGeo, skyMat));

  // Distant twilight alpine mountain silhouettes (z = -58)
  const mountainShape = new THREE.Shape();
  mountainShape.moveTo(-120, 0);
  const peaks = [
    [-105, 16], [-84, 28], [-64, 19], [-44, 34], [-22, 22],
    [0, 31], [24, 21], [46, 36], [68, 23], [90, 30], [120, 14],
  ];
  for (const [px, py] of peaks) mountainShape.lineTo(px, py);
  mountainShape.lineTo(120, 0);
  mountainShape.closePath();
  const mtnMesh = new THREE.Mesh(
    new THREE.ShapeGeometry(mountainShape),
    new THREE.MeshBasicMaterial({ color: 0x0a182d })
  );
  mtnMesh.position.set(0, -0.5, -58);
  exteriorGroup.add(mtnMesh);

  // Giant 3D SOLMERE Monument Plane standing STRICTLY BEHIND the 4 Villa Gables!
  // Reflected automatically upside-down in our real-time Planar Lake Mirror!
  const wordmark = createMonumentWordmarkTexture('SOLMERE');
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => wordmark.redraw());
  }
  const monumentMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(60, 10.6),
    new THREE.MeshBasicMaterial({
      map: wordmark.tex,
      transparent: true,
      alphaTest: 0.04,
      side: THREE.DoubleSide,
    })
  );
  monumentMesh.position.set(0, 8.35, -13.5);
  exteriorGroup.add(monumentMesh);

  // Sculpted Mossy Granite Shoreline Shelf & Boulders (z = -22 .. +4.6)
  const shoreBase = new THREE.Mesh(new THREE.BoxGeometry(88, 2.2, 32), mats.moss);
  shoreBase.position.set(0, 0.5, -11.5);
  exteriorGroup.add(shoreBase);

  const boulderGeo = new THREE.DodecahedronGeometry(1.0, 1);
  const boulderInst = new THREE.InstancedMesh(boulderGeo, mats.boulder, 68);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 68; i++) {
    const bx = -34 + (i / 67) * 68 + Math.sin(i * 7.3) * 0.9;
    const bz = 2.6 + Math.cos(i * 4.1) * 1.65;
    const by = 0.45 + Math.abs(Math.sin(i * 3.7)) * 0.55;
    dummy.position.set(bx, by, bz);
    dummy.scale.set(1.2 + (i % 4) * 0.45, 0.65 + (i % 3) * 0.28, 1.1 + (i % 5) * 0.35);
    dummy.rotation.set(i * 0.4, i * 1.1, i * 0.2);
    dummy.updateMatrix();
    boulderInst.setMatrixAt(i, dummy.matrix);
  }
  exteriorGroup.add(boulderInst);

  // Flanking Alpine Pine Forest (Left x < -25, Right x > +25, plus backdrop trees)
  const pineConeGeo = new THREE.ConeGeometry(1.35, 4.2, 7);
  const pineMat = new THREE.MeshStandardMaterial({ color: 0x0b1c1c, roughness: 0.92, flatShading: true });
  const pineCoords = [];
  for (let i = 0; i < 22; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const px = side * (26.2 + ((i * 3.7) % 16));
    const pz = -1.5 - ((i * 5.3) % 18);
    pineCoords.push([px, pz, 0.85 + (i % 4) * 0.28]);
  }
  const pineInst = new THREE.InstancedMesh(pineConeGeo, pineMat, pineCoords.length * 3);
  let pIdx = 0;
  for (const [px, pz, sc] of pineCoords) {
    for (let tier = 0; tier < 3; tier++) {
      dummy.position.set(px, 2.8 + tier * 2.1 * sc, pz);
      const tsc = sc * (1 - tier * 0.22);
      dummy.scale.set(tsc, sc, tsc);
      dummy.rotation.set(0, px * 0.5, 0);
      dummy.updateMatrix();
      pineInst.setMatrixAt(pIdx++, dummy.matrix);
    }
  }
  exteriorGroup.add(pineInst);

  // Ambient Exterior + Interior Balanced PBR Rig (1 Hemisphere + 1 Key + 1 Dynamic Following PointLight = Instant <20ms Shader Compile!)
  scene.add(new THREE.HemisphereLight(0x9bc2f0, 0x4b3826, 1.95));
  const moonKey = new THREE.DirectionalLight(0xdbeafe, 1.45);
  moonKey.position.set(-18, 28, 24);
  scene.add(moonKey);

  // Single Dynamic Practical PointLight that smoothly follows the camera from Lakefront -> Foyer -> Hearth -> Kitchen -> Study!
  const dynamicRoomLight = new THREE.PointLight(0xffcf8c, 32, 28, 1.35);
  dynamicRoomLight.position.set(-6.5, 5.2, 2.0);
  scene.add(dynamicRoomLight);

  /* ==========================================================================
     2. BUILD THE 4 INTERACTIVE RAYCAST-SELECTABLE 3D GABLED LAKESIDE VILLAS
  ========================================================================== */

  const villaControllers = [];
  const raycastTargets = [];
  const animatedFlames = [];

  // Shared Gable Roof Extrusion Geometry (Width 10.6m, Eave Y=0, Peak Y=4.3m, Depth 13.4m)
  const roofShape = new THREE.Shape();
  roofShape.moveTo(-5.55, 0);
  roofShape.lineTo(0, 4.35);
  roofShape.lineTo(5.55, 0);
  roofShape.lineTo(4.95, 0);
  roofShape.lineTo(0, 3.82);
  roofShape.lineTo(-4.95, 0);
  roofShape.closePath();
  const roofExtrudeGeo = new THREE.ExtrudeGeometry(roofShape, { depth: 13.6, bevelEnabled: false });
  roofExtrudeGeo.translate(0, 0, -12.8);

  // Warm cedar underside soffit triangle/ceiling shell for exterior villas
  const soffitShape = new THREE.Shape();
  soffitShape.moveTo(-4.95, 0);
  soffitShape.lineTo(0, 3.8);
  soffitShape.lineTo(4.95, 0);
  soffitShape.closePath();

  VILLA_CATALOG.forEach((cfg, idx) => {
    const vGroup = new THREE.Group();
    vGroup.position.set(cfg.x, 1.6, 0.8);
    exteriorGroup.add(vGroup);

    // Terrace Limestone Plinth & Illuminated Steps down to Lake
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(11.6, 1.6, 16.8), mats.limestone);
    plinth.position.set(0, -0.8, -4.8);
    vGroup.add(plinth);

    for (let s = 0; s < 5; s++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.28, 0.52), mats.limestone);
      step.position.set(3.8, -0.2 - s * 0.28, 3.6 + s * 0.45);
      vGroup.add(step);
    }

    // Cantilevered Heated Turquoise Infinity Pool (left terrace)
    const poolBasin = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.9, 2.7), mats.limestone);
    poolBasin.position.set(-1.3, -0.38, 2.25);
    vGroup.add(poolBasin);

    const poolWaterMat = mats.poolGlow.clone();
    const poolWater = new THREE.Mesh(new THREE.BoxGeometry(5.85, 0.72, 2.38), poolWaterMat);
    poolWater.position.set(-1.3, -0.22, 2.32);
    vGroup.add(poolWater);

    // Carved Stone Fire Bowl + Live Flickering 3D Flame Cones (right terrace)
    const fireBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.46, 0.46, 16), mats.limestone);
    fireBowl.position.set(3.15, 0.23, 2.45);
    vGroup.add(fireBowl);

    for (let f = 0; f < 4; f++) {
      const flame = new THREE.Mesh(
        new THREE.ConeGeometry(0.16, 0.58, 6),
        new THREE.MeshBasicMaterial({ color: f % 2 === 0 ? 0xff9a2e : 0xffe082 })
      );
      flame.position.set(3.15 + (f - 1.5) * 0.11, 0.58, 2.45 + ((f % 2) - 0.5) * 0.1);
      vGroup.add(flame);
      animatedFlames.push({ mesh: flame, baseY: 0.58, phase: idx * 2.1 + f * 1.4 });
    }

    // Left & Right Quarried Limestone Columns
    const colL = new THREE.Mesh(new THREE.BoxGeometry(0.95, 6.2, 12.6), mats.limestone);
    colL.position.set(-4.65, 3.1, -6.0);
    vGroup.add(colL);

    const colR = new THREE.Mesh(new THREE.BoxGeometry(0.95, 6.2, 12.6), mats.limestone);
    colR.position.set(4.65, 3.1, -6.0);
    vGroup.add(colR);

    // Pitched Standing-Seam Dark Slate Gable Roof
    const roof = new THREE.Mesh(roofExtrudeGeo, mats.slateRoof);
    roof.position.set(0, 6.15, 0);
    vGroup.add(roof);

    // Black Steel A-Frame Facade Mullions (leaving center 3.0m x 4.6m portal clear for swinging doors!)
    const horizBeam = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.22, 0.24), mats.blackSteel);
    horizBeam.position.set(0, 4.65, 0);
    vGroup.add(horizBeam);

    const mullionL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 7.6, 0.22), mats.blackSteel);
    mullionL.position.set(-1.55, 3.8, 0);
    vGroup.add(mullionL);

    const mullionR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 7.6, 0.22), mats.blackSteel);
    mullionR.position.set(1.55, 3.8, 0);
    vGroup.add(mullionR);

    // Animated Swinging Double-Height Front Glass Doors!
    const doorPivotL = new THREE.Group();
    doorPivotL.position.set(-1.52, 0, 0);
    const doorFrameL = new THREE.Mesh(new THREE.BoxGeometry(1.5, 4.55, 0.08), mats.glass);
    doorFrameL.position.set(0.75, 2.28, 0);
    const doorHandleL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.1, 0.14), mats.bronze);
    doorHandleL.position.set(1.4, 2.1, 0.05);
    doorPivotL.add(doorFrameL, doorHandleL);
    vGroup.add(doorPivotL);

    const doorPivotR = new THREE.Group();
    doorPivotR.position.set(1.52, 0, 0);
    const doorFrameR = new THREE.Mesh(new THREE.BoxGeometry(1.5, 4.55, 0.08), mats.glass);
    doorFrameR.position.set(-0.75, 2.28, 0);
    const doorHandleR = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.1, 0.14), mats.bronze);
    doorHandleR.position.set(-1.4, 2.1, 0.05);
    doorPivotR.add(doorFrameR, doorHandleR);
    vGroup.add(doorPivotR);

    // Warm Golden Proxy Interior Shell (visible from outside when ANOTHER villa holds the full 4-room suite!)
    const proxyInterior = new THREE.Group();
    const proxyMat = new THREE.MeshStandardMaterial({
      color: 0xf4c886,
      emissive: 0xd98a36,
      emissiveIntensity: 1.05,
      roughness: 0.6,
    });
    const proxyBack = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 6.2), proxyMat);
    proxyBack.position.set(0, 3.1, -9.5);
    const proxyGable = new THREE.Mesh(new THREE.ShapeGeometry(soffitShape), proxyMat);
    proxyGable.position.set(0, 6.15, -9.4);
    const proxyFloor = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 10.5), mats.limestoneFloor);
    proxyFloor.rotation.x = -Math.PI * 0.5;
    proxyFloor.position.set(0, 0.02, -5.0);
    proxyInterior.add(proxyBack, proxyGable, proxyFloor);
    vGroup.add(proxyInterior);

    // Champagne-Gold 3D Architectural Hover Outline Rig!
    const highlightMat = new THREE.MeshBasicMaterial({
      color: 0xffe4a8,
      transparent: true,
      opacity: 0.0,
    });
    const hlGroup = new THREE.Group();
    const hlPts = [
      new THREE.Vector3(-5.35, 0, 0.18),
      new THREE.Vector3(-5.35, 6.2, 0.18),
      new THREE.Vector3(0, 10.55, 0.18),
      new THREE.Vector3(5.35, 6.2, 0.18),
      new THREE.Vector3(5.35, 0, 0.18),
    ];
    for (let k = 0; k < hlPts.length - 1; k++) {
      const a = hlPts[k];
      const b = hlPts[k + 1];
      const len = a.distanceTo(b);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, len), highlightMat);
      bar.position.copy(a).lerp(b, 0.5);
      bar.lookAt(b);
      hlGroup.add(bar);
    }
    const poolRimHl = new THREE.Mesh(new THREE.BoxGeometry(6.35, 0.12, 2.85), highlightMat);
    poolRimHl.position.set(-1.3, 0.18, 2.28);
    hlGroup.add(poolRimHl);
    vGroup.add(hlGroup);

    // Invisible generous 3D Raycast Hitbox covering the villa + terrace pool
    const hitBox = new THREE.Mesh(
      new THREE.BoxGeometry(11.8, 11.2, 14.5),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitBox.position.set(0, 4.8, -3.5);
    hitBox.userData.villaIndex = idx;
    vGroup.add(hitBox);
    raycastTargets.push(hitBox);

    villaControllers.push({
      index: idx,
      cfg,
      group: vGroup,
      doorPivotL,
      doorPivotR,
      proxyInterior,
      proxyMat,
      poolWaterMat,
      highlightMat,
      hoverMix: 0,
    });
  });

  /* ==========================================================================
     3. COMPLETE INTERCONNECTED 4-ROOM 3D INTERIOR SUITE (inside active villa!)
     Room 1: THE FRONT DOOR  (x: -5.2..+5.2, z: 0..-12.0)
     Room 2: THE GREAT ROOM  (x: -5.2..-17.0, z: -1.2..-13.8)
     Room 3: THE KITCHEN     (x: +5.2..+17.0, z: -1.2..-13.8)
     Room 4: THE STUDY       (x: +7.2..+15.8, z: -13.8..-22.6)
  ========================================================================== */

  const interiorRoot = new THREE.Group();
  scene.add(interiorRoot);

  // Continuous Honed Limestone Floor spanning Foyer, Great Room & Kitchen
  const mainFloor = new THREE.Mesh(new THREE.PlaneGeometry(36, 26), mats.limestoneFloor);
  mainFloor.rotation.x = -Math.PI * 0.5;
  mainFloor.position.set(0, 0.01, -11.5);
  interiorRoot.add(mainFloor);

  // Helper to add architectural box segments cleanly
  const addBox = (parent, w, h, d, x, y, z, mat) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  };

  /* ---- ROOM 1: THE FRONT DOOR (FOYER) ---- */
  const foyer = new THREE.Group();
  interiorRoot.add(foyer);

  // Slatted Cedar Ceiling (y = 7.2 .. 9.8 pitched/flat gallery)
  const foyerCeil = new THREE.Mesh(new THREE.PlaneGeometry(10.6, 12.6), mats.cedar);
  foyerCeil.rotation.x = Math.PI * 0.5;
  foyerCeil.position.set(0, 7.2, -6.0);
  foyer.add(foyerCeil);

  // Left & Right Travertine Walls WITH wide open 6.0m portals (z = -3.8 .. -9.8, height 4.8m)!
  // Left wall piers + lintel above Great Room portal
  addBox(foyer, 0.45, 7.2, 3.8, -5.0, 3.6, -1.9, mats.limestone);
  addBox(foyer, 0.45, 7.2, 2.4, -5.0, 3.6, -11.0, mats.limestone);
  addBox(foyer, 0.45, 2.4, 6.0, -5.0, 6.0, -6.8, mats.limestone);

  // Right wall piers + lintel above Kitchen portal
  addBox(foyer, 0.45, 7.2, 3.8, 5.0, 3.6, -1.9, mats.limestone);
  addBox(foyer, 0.45, 7.2, 2.4, 5.0, 3.6, -11.0, mats.limestone);
  addBox(foyer, 0.45, 2.4, 6.0, 5.0, 6.0, -6.8, mats.limestone);

  // Far Foyer Wall + Mezzanine Balcony + Vivid Cobalt Blue Upper Doorway (00:09-00:10 iconic detail!)
  addBox(foyer, 10.4, 7.2, 0.4, 0, 3.6, -12.1, mats.limestone);
  addBox(foyer, 10.0, 0.32, 2.4, 0, 3.75, -10.8, mats.limestone); // Mezzanine bridge slab
  const mezzGlass = addBox(foyer, 9.8, 1.08, 0.06, 0, 4.45, -9.65, mats.glass);
  addBox(foyer, 9.8, 0.06, 0.08, 0, 5.0, -9.65, mats.blackSteel); // Handrail
  // Vivid Cobalt Upper Doorway + warm frame halo
  addBox(foyer, 1.52, 2.75, 0.08, 0, 5.28, -11.86, mats.warmGlow);
  addBox(foyer, 1.38, 2.62, 0.12, 0, 5.22, -11.82, mats.cobaltDoor);
  // Lower dark framed garden glass portal under mezzanine
  addBox(foyer, 2.2, 3.1, 0.12, 0, 1.55, -11.85, mats.blackSteel);
  addBox(foyer, 1.95, 2.9, 0.14, 0, 1.55, -11.83, new THREE.MeshBasicMaterial({ map: vistaFoyerTex }));

  // Floating Open-Riser Oak & Glass Staircase along Right Foyer Wall
  for (let s = 0; s < 14; s++) {
    const sy = 0.26 + s * 0.26;
    const sz = -1.8 - s * 0.56;
    addBox(foyer, 1.35, 0.08, 0.36, 3.95, sy, sz, mats.oak);
  }
  const stairStringer = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.18, 8.4), mats.blackSteel);
  stairStringer.position.set(3.95, 1.95, -5.5);
  stairStringer.rotation.x = Math.atan2(3.64, 7.84);
  foyer.add(stairStringer);

  const stairGlass = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.05, 8.2), mats.glass);
  stairGlass.position.set(3.28, 2.45, -5.5);
  stairGlass.rotation.x = Math.atan2(3.64, 7.84);
  foyer.add(stairGlass);

  // Suspended Glowing Circular Halo Chandelier
  const haloRing = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.045, 12, 64), mats.warmGlow);
  haloRing.rotation.x = Math.PI * 0.5;
  haloRing.position.set(0, 5.65, -5.6);
  foyer.add(haloRing);

  // Woven Sisal Runner Rug
  const runner = new THREE.Mesh(
    new THREE.PlaneGeometry(2.3, 7.6),
    new THREE.MeshStandardMaterial({ map: sisalMap, roughness: 0.92 })
  );
  runner.rotation.x = -Math.PI * 0.5;
  runner.position.set(0, 0.02, -5.6);
  foyer.add(runner);

  /* ---- ROOM 2: THE GREAT ROOM (WEST HEARTH SALON) ---- */
  const greatRoom = new THREE.Group();
  interiorRoot.add(greatRoom);

  // Walls & Sloped Cedar Beam Ceiling
  addBox(greatRoom, 12.2, 7.2, 0.4, -11.1, 3.6, -1.2, mats.limestone);
  addBox(greatRoom, 12.2, 7.2, 0.4, -11.1, 3.6, -13.6, mats.limestone);
  addBox(greatRoom, 0.4, 7.2, 12.8, -17.0, 3.6, -7.4, mats.limestone);

  const grCeil = new THREE.Mesh(new THREE.PlaneGeometry(12.2, 12.8), mats.cedar);
  grCeil.rotation.x = Math.PI * 0.5;
  grCeil.position.set(-11.1, 7.2, -7.4);
  greatRoom.add(grCeil);

  for (let b = 0; b < 5; b++) {
    addBox(greatRoom, 12.0, 0.34, 0.24, -11.1, 7.02, -2.6 - b * 2.4, mats.oak);
  }

  // Monumental Honed Limestone Chimney Breast (Centered at z = -7.4 on West Wall x = -16.4)
  addBox(greatRoom, 1.1, 7.2, 4.5, -16.35, 3.6, -7.4, mats.limestone);
  addBox(greatRoom, 1.45, 0.45, 5.2, -16.2, 0.225, -7.4, mats.limestone); // Hearth bench
  addBox(greatRoom, 0.65, 0.78, 3.2, -15.95, 0.92, -7.4, mats.blackSteel); // Recessed firebox

  // Live Flickering Linear Ribbon Flames inside Great Room Fireplace!
  for (let f = 0; f < 12; f++) {
    const fl = new THREE.Mesh(
      new THREE.ConeGeometry(0.11, 0.42, 5),
      new THREE.MeshBasicMaterial({ color: f % 3 === 0 ? 0xffe28a : 0xff8a24 })
    );
    const fz = -8.75 + (f / 11) * 2.7;
    fl.position.set(-15.75, 0.78, fz);
    greatRoom.add(fl);
    animatedFlames.push({ mesh: fl, baseY: 0.78, phase: f * 0.85 });
  }

  // Twin Towering Twilight Alpine Peak Picture Windows flanking Fireplace (00:13-00:14!)
  const winMat = new THREE.MeshBasicMaterial({ map: vistaGreatTex });
  for (const wz of [-3.45, -11.35]) {
    const vista = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 5.6), winMat);
    vista.rotation.y = Math.PI * 0.5;
    vista.position.set(-16.76, 3.2, wz);
    greatRoom.add(vista);
    // Black steel window mullions
    addBox(greatRoom, 0.12, 5.7, 0.12, -16.7, 3.2, wz - 1.55, mats.blackSteel);
    addBox(greatRoom, 0.12, 5.7, 0.12, -16.7, 3.2, wz, mats.blackSteel);
    addBox(greatRoom, 0.12, 5.7, 0.12, -16.7, 3.2, wz + 1.55, mats.blackSteel);
    addBox(greatRoom, 0.12, 0.12, 3.2, -16.7, 3.4, wz, mats.blackSteel);
  }

  // Framed Minimalist Black-Ink Sumi Abstract Artwork on Right side of Chimney Breast!
  addBox(greatRoom, 0.08, 2.25, 1.68, -15.78, 3.25, -6.15, mats.blackSteel);
  const artPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(1.56, 2.12),
    new THREE.MeshStandardMaterial({ map: sumiArtMap, roughness: 0.65 })
  );
  artPlane.rotation.y = Math.PI * 0.5;
  artPlane.position.set(-15.72, 3.25, -6.15);
  greatRoom.add(artPlane);

  // Curved Ivory Bouclé Sofas & Honed Travertine Oval Coffee Table
  const grRug = new THREE.Mesh(
    new THREE.PlaneGeometry(6.8, 7.6),
    new THREE.MeshStandardMaterial({ color: 0xdad2c4, roughness: 0.95 })
  );
  grRug.rotation.x = -Math.PI * 0.5;
  grRug.position.set(-12.2, 0.02, -7.4);
  greatRoom.add(grRug);

  // Left & Right Curved Bouclé Loungers + Center Travertine Coffee Table
  for (const sz of [-5.0, -9.8]) {
    const sofaSeat = new THREE.Mesh(new THREE.CapsuleGeometry(0.48, 2.3, 8, 16), mats.boucle);
    sofaSeat.rotation.z = Math.PI * 0.5;
    sofaSeat.position.set(-12.4, 0.42, sz);
    const sofaBack = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 2.3, 8, 16), mats.boucle);
    sofaBack.rotation.z = Math.PI * 0.5;
    sofaBack.position.set(-12.4, 0.78, sz + (sz > -7.4 ? 0.36 : -0.36));
    greatRoom.add(sofaSeat, sofaBack);
  }

  const coffeeTop = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.08, 32), mats.limestone);
  coffeeTop.scale.set(0.75, 1, 1.35);
  coffeeTop.position.set(-12.5, 0.44, -7.4);
  const coffeeLeg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.42, 16), mats.limestone);
  coffeeLeg1.position.set(-12.5, 0.21, -6.85);
  const coffeeLeg2 = coffeeLeg1.clone();
  coffeeLeg2.position.set(-12.5, 0.21, -7.95);
  greatRoom.add(coffeeTop, coffeeLeg1, coffeeLeg2);

  /* ---- ROOM 3: THE KITCHEN & DINING (EAST CULINARY HALL) ---- */
  const kitchen = new THREE.Group();
  interiorRoot.add(kitchen);

  addBox(kitchen, 12.2, 7.2, 0.4, 11.1, 3.6, -1.2, mats.limestone);
  addBox(kitchen, 0.4, 7.2, 12.8, 17.0, 3.6, -7.4, mats.limestone);
  // North wall between Kitchen & Study WITH wide 4.4m open walnut portal at x = +11.5 (x = 9.3..13.7)!
  addBox(kitchen, 4.1, 7.2, 0.45, 7.25, 3.6, -13.6, mats.limestone);
  addBox(kitchen, 3.3, 7.2, 0.45, 15.35, 3.6, -13.6, mats.limestone);
  addBox(kitchen, 4.4, 2.6, 0.45, 11.5, 5.9, -13.6, mats.limestone);

  const kitCeil = new THREE.Mesh(new THREE.PlaneGeometry(12.2, 12.8), mats.darkBeam);
  kitCeil.rotation.x = Math.PI * 0.5;
  kitCeil.position.set(11.1, 6.8, -7.4);
  kitchen.add(kitCeil);

  // Exposed Dark-Stained Timber Ceiling Trusses
  for (let b = 0; b < 5; b++) {
    addBox(kitchen, 12.0, 0.38, 0.28, 11.1, 6.55, -2.6 - b * 2.4, mats.darkBeam);
  }

  // Monolithic Veined Calacatta Marble Waterfall Island (x = +12.8, z = -8.4)
  addBox(kitchen, 1.45, 0.96, 4.2, 12.9, 0.48, -8.4, mats.marble);
  addBox(kitchen, 1.48, 0.04, 4.24, 12.9, 0.88, -8.4, mats.bronze); // Brushed bronze shadow reveal

  // Back Dark Walnut Cabinetry along East-South / Counter Run
  addBox(kitchen, 0.85, 4.2, 4.6, 16.3, 2.1, -3.9, mats.walnut);
  addBox(kitchen, 0.9, 0.94, 4.8, 15.6, 0.47, -8.6, mats.marble);

  // Twilight Alpine Evergreens Picture Window on East Wall (x = +16.75, z = -8.6)
  const kitWin = new THREE.Mesh(
    new THREE.PlaneGeometry(5.2, 3.8),
    new THREE.MeshBasicMaterial({ map: vistaKitchenTex })
  );
  kitWin.rotation.y = -Math.PI * 0.5;
  kitWin.position.set(16.76, 3.1, -8.6);
  kitchen.add(kitWin);
  addBox(kitchen, 0.12, 3.9, 0.12, 16.7, 3.1, -8.6, mats.blackSteel);
  addBox(kitchen, 0.12, 3.9, 0.12, 16.7, 3.1, -6.9, mats.blackSteel);
  addBox(kitchen, 0.12, 3.9, 0.12, 16.7, 3.1, -10.3, mats.blackSteel);

  // Cluster of 9 Glowing Frosted-Glass Globe Pendants above Marble Island!
  for (let g = 0; g < 9; g++) {
    const gx = 12.65 + ((g % 3) - 1) * 0.32;
    const gz = -7.0 - Math.floor(g / 3) * 1.25 + (g % 2) * 0.2;
    const gy = 3.25 + (g % 3) * 0.24;
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 6.6 - gy, 6), mats.bronze);
    cord.position.set(gx, gy + (6.6 - gy) * 0.5, gz);
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), mats.warmGlow);
    orb.position.set(gx, gy, gz);
    kitchen.add(cord, orb);
  }

  // Sculpted Solid Oak Dining Table & 6 Walnut Chairs (Foreground-Left of Kitchen)
  addBox(kitchen, 1.15, 0.07, 3.5, 9.2, 0.76, -6.2, mats.oak);
  addBox(kitchen, 0.65, 0.74, 0.22, 9.2, 0.37, -5.0, mats.oak);
  addBox(kitchen, 0.65, 0.74, 0.22, 9.2, 0.37, -7.4, mats.oak);
  for (let c = 0; c < 3; c++) {
    const cz = -5.1 - c * 1.1;
    addBox(kitchen, 0.46, 0.06, 0.46, 8.35, 0.46, cz, mats.walnut);
    addBox(kitchen, 0.06, 0.42, 0.46, 8.14, 0.66, cz, mats.walnut);
    addBox(kitchen, 0.46, 0.06, 0.46, 10.05, 0.46, cz, mats.walnut);
    addBox(kitchen, 0.06, 0.42, 0.46, 10.26, 0.66, cz, mats.walnut);
  }

  /* ---- ROOM 4: THE STUDY (SYMMETRICAL ALPINE LIBRARY + 3D GLOWING LAPTOP!) ---- */
  const study = new THREE.Group();
  interiorRoot.add(study);

  // Oak Study Floor & Coffered Walnut Ceiling
  const studyFloor = new THREE.Mesh(new THREE.PlaneGeometry(9.2, 9.6), mats.oak);
  studyFloor.rotation.x = -Math.PI * 0.5;
  studyFloor.position.set(11.5, 0.015, -18.2);
  study.add(studyFloor);

  const studyCeil = new THREE.Mesh(new THREE.PlaneGeometry(9.2, 9.6), mats.walnut);
  studyCeil.rotation.x = Math.PI * 0.5;
  studyCeil.position.set(11.5, 4.6, -18.2);
  study.add(studyCeil);

  addBox(study, 0.4, 4.6, 9.2, 7.1, 2.3, -18.2, mats.walnut);
  addBox(study, 0.4, 4.6, 9.2, 15.9, 2.3, -18.2, mats.walnut);
  addBox(study, 9.2, 4.6, 0.4, 11.5, 2.3, -22.7, mats.limestone);

  // Massive Panoramic Twilight Snow-Peak Window Dead-Center behind Study Desk!
  const studyWin = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 3.6),
    new THREE.MeshBasicMaterial({ map: vistaStudyTex })
  );
  studyWin.position.set(11.5, 2.25, -22.46);
  study.add(studyWin);
  for (const mx of [9.65, 11.5, 13.35]) {
    addBox(study, 0.09, 3.7, 0.1, mx, 2.25, -22.42, mats.blackSteel);
  }
  addBox(study, 5.7, 0.09, 0.1, 11.5, 3.15, -22.42, mats.blackSteel);
  addBox(study, 5.7, 0.09, 0.1, 11.5, 1.35, -22.42, mats.blackSteel);

  // Symmetrical Floor-to-Ceiling Warm-Backlit Dark Walnut Bookshelves (Left x=7.65, Right x=15.35)
  for (const side of [-1, 1]) {
    const bx = 11.5 + side * 3.85;
    // Back warm LED glow strip panel
    addBox(study, 0.06, 4.1, 7.2, bx + side * 0.22, 2.15, -18.1, mats.warmGlow);
    addBox(study, 0.08, 4.2, 7.3, bx + side * 0.28, 2.15, -18.1, mats.walnut);
    // Horizontal shelves
    for (let sh = 0; sh < 6; sh++) {
      addBox(study, 0.52, 0.06, 7.2, bx, 0.42 + sh * 0.72, -18.1, mats.walnut);
    }
    // Vertical dividers
    for (let dv = 0; dv < 5; dv++) {
      addBox(study, 0.52, 4.2, 0.07, bx, 2.15, -14.7 - dv * 1.7, mats.walnut);
    }
  }

  // 160 Instanced 3D Architectural Hardcover Books on Study Shelves!
  const bookGeo = new THREE.BoxGeometry(0.28, 0.36, 0.065);
  const bookMat = new THREE.MeshStandardMaterial({ roughness: 0.75 });
  const bookInst = new THREE.InstancedMesh(bookGeo, bookMat, 160);
  const bookPalette = [0xd8cfc0, 0x8b6f52, 0x2a3540, 0xb8a992, 0x4d3a2c, 0xeae4d8];
  const cTmp = new THREE.Color();
  for (let i = 0; i < 160; i++) {
    const side = i < 80 ? -1 : 1;
    const localI = i % 80;
    const shelf = Math.floor(localI / 16);
    const slot = localI % 16;
    const bx = 11.5 + side * 3.82;
    const by = 0.63 + shelf * 0.72;
    const bz = -15.0 - slot * 0.4 + ((i * 7) % 3) * 0.03;
    dummy.position.set(bx, by, bz);
    dummy.scale.set(1, 0.82 + (i % 5) * 0.08, 0.9 + (i % 3) * 0.25);
    dummy.rotation.set((i % 7 === 0 ? 0.14 : 0), 0, 0);
    dummy.updateMatrix();
    bookInst.setMatrixAt(i, dummy.matrix);
    cTmp.setHex(bookPalette[i % bookPalette.length]);
    bookInst.setColorAt(i, cTmp);
  }
  study.add(bookInst);

  // Geometric Diamond Study Rug + Sleek Dark Walnut Desk (Centered at x = +11.5, z = -19.5)
  const sRug = new THREE.Mesh(
    new THREE.PlaneGeometry(4.2, 4.2),
    new THREE.MeshStandardMaterial({ map: studyRugMap, roughness: 0.92 })
  );
  sRug.rotation.x = -Math.PI * 0.5;
  sRug.position.set(11.5, 0.025, -19.2);
  study.add(sRug);

  // Dark Walnut Study Desk (height = 0.76m)
  addBox(study, 2.05, 0.065, 0.96, 11.5, 0.74, -19.5, mats.walnut);
  for (const [lx, lz] of [[10.56, -19.08], [12.44, -19.08], [10.56, -19.92], [12.44, -19.92]]) {
    addBox(study, 0.075, 0.74, 0.075, lx, 0.37, lz, mats.walnut);
  }

  // Warm Ivory-Shaded Brass Table Lamp on Right Side of Study Desk (x = +12.18, z = -19.55)
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.03, 16), mats.bronze);
  lampBase.position.set(12.18, 0.785, -19.55);
  const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.42, 10), mats.bronze);
  lampStem.position.set(12.18, 0.99, -19.55);
  const lampShade = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.19, 0.25, 24), mats.warmGlow);
  lampShade.position.set(12.18, 1.24, -19.55);
  study.add(lampBase, lampStem, lampShade);

  /* ---- THE REAL 3D GLOWING OPEN LAPTOP ON THE STUDY DESK ---- */
  const laptopScreen = createLaptopScreenCanvas();
  const laptopBgImg = new Image();
  laptopBgImg.crossOrigin = 'anonymous';
  laptopBgImg.src = 'assets/lantern_hero.jpg';

  const laptopGroup = new THREE.Group();
  // Exact desk center: (11.5, 0.775, -19.48)
  laptopGroup.position.set(11.5, 0.775, -19.48);
  study.add(laptopGroup);

  const aluMat = new THREE.MeshStandardMaterial({ color: 0x8e959e, roughness: 0.26, metalness: 0.86 });
  const bezelMat = new THREE.MeshStandardMaterial({ color: 0x11151a, roughness: 0.25, metalness: 0.4 });

  // Aluminum keyboard deck
  addBox(laptopGroup, 0.58, 0.014, 0.38, 0, 0.007, 0.18, aluMat);
  addBox(laptopGroup, 0.48, 0.004, 0.20, 0, 0.015, 0.15, bezelMat); // Recessed black keyboard

  // Vertical / slightly raked 16:10 LCD Lid (width 0.58m, height 0.365m; active LCD = 0.552m x 0.345m)
  // Screen center in interiorRoot space = (11.5, 0.775 + 0.195 = 0.970, -19.48)
  const lidBack = addBox(laptopGroup, 0.58, 0.368, 0.012, 0, 0.195, -0.006, aluMat);
  const lidBezel = addBox(laptopGroup, 0.574, 0.362, 0.006, 0, 0.195, 0.001, bezelMat);
  const lcdPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.552, 0.345),
    new THREE.MeshBasicMaterial({ map: laptopScreen.tex })
  );
  lcdPlane.position.set(0, 0.195, 0.005);
  laptopGroup.add(lcdPlane);

  /* ==========================================================================
     4. ACTIVE VILLA SELECTION CONTROLLER
  ========================================================================== */

  let selectedVillaIdx = 1; // Default: Villa 1 (THE LANTERN)

  function selectVilla(idx) {
    selectedVillaIdx = Math.max(0, Math.min(3, idx));
    const chosen = villaControllers[selectedVillaIdx];

    // Snap the entire interconnected 4-room interior suite inside the chosen villa!
    interiorRoot.position.set(chosen.cfg.x, 1.6, 0.8);

    // Hide proxy flat interior on the active villa so you walk cleanly through its open front doors!
    villaControllers.forEach((vc, i) => {
      vc.proxyInterior.visible = i !== selectedVillaIdx;
    });

    // Redraw 3D study laptop screen with the chosen villa's live title & specs!
    laptopScreen.draw(chosen.cfg, laptopBgImg);
    return chosen.cfg;
  }

  laptopBgImg.onload = () => {
    laptopScreen.draw(VILLA_CATALOG[selectedVillaIdx], laptopBgImg);
  };
  selectVilla(1);

  function updateWorldAnimations(timeSec, hoveredIdx, doorOpenMix, camWorldPos, progress = 0) {
    // 1. Animate terrace fire-bowl & Great Room linear fireplace flames
    for (const f of animatedFlames) {
      const s = 0.84 + 0.24 * Math.sin(timeSec * 9.5 + f.phase) + 0.12 * Math.cos(timeSec * 15.2 + f.phase);
      f.mesh.scale.set(1, s, 1);
      f.mesh.position.y = f.baseY + (s - 1) * 0.12;
    }

    // 2. Smoothly glide our single warm architectural PointLight with the active villa / camera room!
    if (progress < 0.18) {
      const focusIdx = hoveredIdx !== -1 ? hoveredIdx : selectedVillaIdx;
      const fx = VILLA_CATALOG[focusIdx].x;
      dynamicRoomLight.position.lerp(new THREE.Vector3(fx, 5.2, 2.4), 0.12);
      dynamicRoomLight.intensity = hoveredIdx !== -1 ? 42 : 28;
    } else if (camWorldPos) {
      dynamicRoomLight.position.set(camWorldPos.x, camWorldPos.y + 1.8, camWorldPos.z - 1.5);
      dynamicRoomLight.intensity = 30;
    }

    // 3. Smoothly animate 4-Villa Hover Highlight Outlines, Interior Radiance & Swinging Doors!
    villaControllers.forEach((vc, i) => {
      const isHovered = i === hoveredIdx;
      const isSelected = i === selectedVillaIdx;
      const targetHover = isHovered ? 1.0 : 0.0;
      vc.hoverMix += (targetHover - vc.hoverMix) * 0.14;

      vc.highlightMat.opacity = vc.hoverMix * 0.92;
      vc.proxyMat.emissiveIntensity = 1.05 + vc.hoverMix * 0.85;
      vc.poolWaterMat.emissiveIntensity = 1.35 + vc.hoverMix * 0.85;

      // Swing open the selected villa's double-height glass front doors as camera approaches!
      const openAngle = isSelected ? doorOpenMix * 1.42 : 0;
      vc.doorPivotL.rotation.y = -openAngle;
      vc.doorPivotR.rotation.y = openAngle;
    });
  }

  return {
    exteriorGroup,
    interiorRoot,
    monumentMesh,
    villaControllers,
    raycastTargets,
    selectVilla,
    getSelectedVilla: () => VILLA_CATALOG[selectedVillaIdx],
    updateWorldAnimations,
  };
}
