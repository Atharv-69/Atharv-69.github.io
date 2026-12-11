import * as THREE from "three";

/**
 * Atharv Patel — Three.js Cyber-Physical Robotics Lab Engine
 * - Procedural 3D Agricultural Rover with precision RPLIDAR turret & planar laser sweep
 * - Autonomous 3D Quadcopter Drone station (replacing generic wireframe mesh)
 * - Scroll-driven spatial camera fly-through across section waypoints
 */
(() => {
  "use strict";

  const mainCanvas = document.getElementById("webgl-canvas");
  if (!mainCanvas) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: mainCanvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
  } catch {
    document.documentElement.classList.add("no-webgl");
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x07080c, 0.028);

  const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 140);
  camera.position.set(4.6, 2.35, 6.9);

  // ---------- Studio Lighting ----------
  const ambientLight = new THREE.AmbientLight(0xdbe6ff, 0.42);
  scene.add(ambientLight);

  const hemiLight = new THREE.HemisphereLight(0xdbe6ff, 0x10131c, 0.48);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xdbe6ff, 2.05);
  keyLight.position.set(6, 9, 7);
  scene.add(keyLight);

  const backRim = new THREE.DirectionalLight(0x8fb0ff, 0.65);
  backRim.position.set(-5, 4, -6);
  scene.add(backRim);

  const cobaltRim = new THREE.PointLight(0x4f7df3, 7.5, 24, 1.6);
  cobaltRim.position.set(-4.5, 3.2, -3.5);
  scene.add(cobaltRim);

  const orangeRim = new THREE.PointLight(0xe85d2a, 7.5, 22, 1.6);
  orangeRim.position.set(4.8, 1.8, 3.6);
  scene.add(orangeRim);

  // ---------- Shared Materials (Satin Anodized & Ceramic Studio Finish) ----------
  const chassisMat = new THREE.MeshStandardMaterial({
    color: 0x1a1f2b,
    metalness: 0.62,
    roughness: 0.38
  });

  const darkTrimMat = new THREE.MeshStandardMaterial({
    color: 0x0e1118,
    metalness: 0.35,
    roughness: 0.58
  });

  const metalMat = new THREE.MeshStandardMaterial({
    color: 0x9aa9bf,
    metalness: 0.82,
    roughness: 0.32
  });

  const glassLensMat = new THREE.MeshPhysicalMaterial({
    color: 0x0d1526,
    metalness: 0.1,
    roughness: 0.08,
    transparent: true,
    opacity: 0.68
  });

  const cobaltGlowMat = new THREE.MeshStandardMaterial({
    color: 0x4f7df3,
    emissive: 0x4f7df3,
    emissiveIntensity: 0.62,
    metalness: 0.25,
    roughness: 0.32
  });

  const orangeGlowMat = new THREE.MeshStandardMaterial({
    color: 0xe85d2a,
    emissive: 0xe85d2a,
    emissiveIntensity: 0.68,
    metalness: 0.25,
    roughness: 0.32
  });

  // ---------- Atmospheric Particle Field ----------
  const particleCount = 420;
  const particleGeo = new THREE.BufferGeometry();
  const particlePos = new Float32Array(particleCount * 3);
  const particleColors = new Float32Array(particleCount * 3);
  const cCobalt = new THREE.Color(0x4f7df3);
  const cOrange = new THREE.Color(0xe85d2a);
  const cWhite = new THREE.Color(0xcbd6eb);

  for (let i = 0; i < particleCount; i++) {
    const spread = 38;
    particlePos[i * 3] = (Math.random() - 0.5) * spread;
    particlePos[i * 3 + 1] = (Math.random() - 0.32) * 26;
    particlePos[i * 3 + 2] = (Math.random() - 0.5) * 44 - 8;

    const pick = i % 9 === 0 ? cOrange : i % 3 === 0 ? cCobalt : cWhite;
    particleColors[i * 3] = pick.r;
    particleColors[i * 3 + 1] = pick.g;
    particleColors[i * 3 + 2] = pick.b;
  }

  particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePos, 3));
  particleGeo.setAttribute("color", new THREE.BufferAttribute(particleColors, 3));

  const particleMat = new THREE.PointsMaterial({
    size: 0.042,
    vertexColors: true,
    transparent: true,
    opacity: 0.42,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // ---------- Procedural 3D Autonomous Agricultural Rover ----------
  const roverRoot = new THREE.Group();
  roverRoot.position.set(1.55, -0.32, 0.4);
  scene.add(roverRoot);

  // 1. Main Chassis Frame
  const chassisGroup = new THREE.Group();
  const bodyMesh = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.44, 1.28), chassisMat);
  chassisGroup.add(bodyMesh);

  const topDeck = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.08, 1.18), darkTrimMat);
  topDeck.position.y = 0.25;
  chassisGroup.add(topDeck);

  // Front sensor bumper bar
  const frontBumper = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 1.32), metalMat);
  frontBumper.position.set(1.12, -0.08, 0);
  chassisGroup.add(frontBumper);

  // Accent light rails on sides
  const railGeo = new THREE.BoxGeometry(1.9, 0.04, 0.04);
  const railL = new THREE.Mesh(railGeo, orangeGlowMat);
  railL.position.set(0, 0.14, 0.65);
  const railR = new THREE.Mesh(railGeo, cobaltGlowMat);
  railR.position.set(0, 0.14, -0.65);
  chassisGroup.add(railL, railR);

  roverRoot.add(chassisGroup);

  // 2. Exposed Pixhawk Flight Controller Bay
  const pixhawkGroup = new THREE.Group();
  pixhawkGroup.position.set(0.06, 0.34, 0);
  const fcBoard = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.1, 0.42), darkTrimMat);
  const fcChip = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.04, 0.22), cobaltGlowMat);
  fcChip.position.y = 0.06;
  const fcLed = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 12), orangeGlowMat);
  fcLed.position.set(0.18, 0.06, 0.12);
  pixhawkGroup.add(fcBoard, fcChip, fcLed);
  roverRoot.add(pixhawkGroup);

  // 3. Fertilizer Hopper Module (Rear)
  const hopperGroup = new THREE.Group();
  hopperGroup.position.set(-0.68, 0.58, 0);
  const hopperMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.24, 0.54, 4), chassisMat);
  hopperMesh.rotation.y = Math.PI / 4;
  const hopperRim = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.05, 0.68), metalMat);
  hopperRim.position.y = 0.27;
  const spreaderDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.05, 16), orangeGlowMat);
  spreaderDisc.position.y = -0.32;
  hopperGroup.add(hopperMesh, hopperRim, spreaderDisc);
  roverRoot.add(hopperGroup);

  // 4. GPS Mast
  const gpsGroup = new THREE.Group();
  gpsGroup.position.set(-0.1, 0.66, 0.34);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.72, 12), metalMat);
  const gpsPuck = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.17, 0.08, 24), darkTrimMat);
  gpsPuck.position.y = 0.38;
  const gpsRing = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.015, 8, 24), cobaltGlowMat);
  gpsRing.rotation.x = Math.PI / 2;
  gpsRing.position.y = 0.38;
  gpsGroup.add(mast, gpsPuck, gpsRing);
  roverRoot.add(gpsGroup);

  // 5. Upgraded Precision RPLIDAR Turret + Planar 360° Laser Sweep
  const lidarGroup = new THREE.Group();
  lidarGroup.position.set(0.66, 0.34, 0);

  // Brushed aluminum mounting pedestal & corner bolts
  const lidarPlate = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.05, 0.48), metalMat);
  const lidarPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.23, 0.08, 28), darkTrimMat);
  lidarPedestal.position.y = 0.065;
  lidarGroup.add(lidarPlate, lidarPedestal);

  [
    [-0.19, -0.19],
    [0.19, -0.19],
    [-0.19, 0.19],
    [0.19, 0.19]
  ].forEach(([bx, bz]) => {
    const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.03, 8), cobaltGlowMat);
    bolt.position.set(bx, 0.035, bz);
    lidarGroup.add(bolt);
  });

  // Rotating optical turret inside dark glass window
  const lidarGlassWindow = new THREE.Mesh(new THREE.CylinderGeometry(0.195, 0.195, 0.14, 32), glassLensMat);
  lidarGlassWindow.position.y = 0.175;
  lidarGroup.add(lidarGlassWindow);

  const lidarRotor = new THREE.Group();
  lidarRotor.position.y = 0.175;

  const rotorCore = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.11, 24), chassisMat);
  const emitterEye = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.05, 16), cobaltGlowMat);
  emitterEye.rotation.z = Math.PI / 2;
  emitterEye.position.set(0.13, 0, 0);

  const emitterRing = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.008, 8, 20), orangeGlowMat);
  emitterRing.rotation.y = Math.PI / 2;
  emitterRing.position.set(0.155, 0, 0);

  // Flat horizontal LiDAR laser scan fan (aligned in XZ plane)
  const fanGeo = new THREE.RingGeometry(0.18, 2.75, 40, 1, -Math.PI * 0.18, Math.PI * 0.36);
  const fanMat = new THREE.MeshBasicMaterial({
    color: 0x4f7df3,
    transparent: true,
    opacity: 0.13,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const laserFan = new THREE.Mesh(fanGeo, fanMat);
  laserFan.rotation.x = -Math.PI / 2;

  // Crisp forward laser ray beam
  const rayGeo = new THREE.BoxGeometry(2.65, 0.012, 0.012);
  const rayMesh = new THREE.Mesh(
    rayGeo,
    new THREE.MeshBasicMaterial({ color: 0xe85d2a, transparent: true, opacity: 0.55 })
  );
  rayMesh.position.set(1.42, 0, 0);

  lidarRotor.add(rotorCore, emitterEye, emitterRing, laserFan, rayMesh);
  lidarGroup.add(lidarRotor);

  // Chamfered top cap & status ring
  const lidarCap = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.205, 0.06, 28), chassisMat);
  lidarCap.position.y = 0.275;
  const lidarTopHalo = new THREE.Mesh(new THREE.TorusGeometry(0.178, 0.012, 8, 28), cobaltGlowMat);
  lidarTopHalo.rotation.x = Math.PI / 2;
  lidarTopHalo.position.y = 0.248;
  lidarGroup.add(lidarCap, lidarTopHalo);

  // Subtle 360° LiDAR point-cloud ring around rover scan plane
  const lidarPtsCount = 72;
  const lidarPtsGeo = new THREE.BufferGeometry();
  const lidarPtsPos = new Float32Array(lidarPtsCount * 3);
  for (let i = 0; i < lidarPtsCount; i++) {
    const a = (i / lidarPtsCount) * Math.PI * 2;
    const rad = 2.55 + Math.sin(a * 5) * 0.16;
    lidarPtsPos[i * 3] = Math.cos(a) * rad;
    lidarPtsPos[i * 3 + 1] = 0.175;
    lidarPtsPos[i * 3 + 2] = Math.sin(a) * rad;
  }
  lidarPtsGeo.setAttribute("position", new THREE.BufferAttribute(lidarPtsPos, 3));
  const lidarPoints = new THREE.Points(
    lidarPtsGeo,
    new THREE.PointsMaterial({ color: 0x4f7df3, size: 0.04, transparent: true, opacity: 0.38 })
  );
  lidarGroup.add(lidarPoints);

  roverRoot.add(lidarGroup);

  // 6. Four Wheels + Suspension Arms
  const wheelMeshes = [];
  const wheelPositions = [
    { x: 0.78, z: 0.78, side: 1 },
    { x: 0.78, z: -0.78, side: -1 },
    { x: -0.78, z: 0.78, side: 1 },
    { x: -0.78, z: -0.78, side: -1 }
  ];

  wheelPositions.forEach(({ x, z, side }) => {
    const wheelGroup = new THREE.Group();
    wheelGroup.position.set(x, -0.44, z);
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.26, 24), darkTrimMat);
    tire.rotation.x = Math.PI / 2;
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.28, 12), metalMat);
    hub.rotation.x = Math.PI / 2;
    const rimRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.018, 8, 20), side > 0 ? orangeGlowMat : cobaltGlowMat);
    rimRing.position.z = side * 0.135;

    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.34, 0.12), metalMat);
    strut.position.set(0, 0.22, -side * 0.16);
    strut.rotation.x = side * 0.35;

    wheelGroup.add(tire, hub, rimRing, strut);
    roverRoot.add(wheelGroup);
    wheelMeshes.push(tire, hub);
  });

  // Ground Telemetry Rings beneath Rover
  const ring1 = new THREE.Mesh(
    new THREE.RingGeometry(1.75, 1.78, 64),
    new THREE.MeshBasicMaterial({ color: 0x4f7df3, transparent: true, opacity: 0.22, side: THREE.DoubleSide })
  );
  ring1.rotation.x = -Math.PI / 2;
  ring1.position.y = -0.82;

  const ring2 = new THREE.Mesh(
    new THREE.RingGeometry(2.35, 2.375, 64),
    new THREE.MeshBasicMaterial({ color: 0xe85d2a, transparent: true, opacity: 0.18, side: THREE.DoubleSide })
  );
  ring2.rotation.x = -Math.PI / 2;
  ring2.position.y = -0.82;
  roverRoot.add(ring1, ring2);

  // ---------- Station 2 (Closer Left): 3D Neural Network & Synaptic Light Pulses ----------
  // Camera flies through/past the Neural Network first as you scroll/zoom in
  const neuralStation = new THREE.Group();
  neuralStation.position.set(-1.6, 0.55, -10.6);
  neuralStation.rotation.y = 0.52;
  scene.add(neuralStation);

  const layerConfigs = [
    { x: -1.8, coords: [[-0.65, 0.2], [-0.22, -0.25], [0.22, 0.25], [0.65, -0.2]], color: "cobalt" },
    { x: -0.6, coords: [[-0.9, -0.15], [-0.45, 0.35], [0, -0.35], [0.45, 0.3], [0.9, -0.15]], color: "orange" },
    { x: 0.6, coords: [[-0.85, 0.25], [-0.4, -0.3], [0.05, 0.35], [0.48, -0.25], [0.88, 0.15]], color: "cobalt" },
    { x: 1.8, coords: [[-0.5, 0.1], [0, -0.25], [0.5, 0.18]], color: "orange" }
  ];

  const layerNodes = [];
  const neuronMeshes = [];

  layerConfigs.forEach((layer, lIdx) => {
    const currentLayer = [];
    layer.coords.forEach(([ny, nz], nIdx) => {
      const pos = new THREE.Vector3(layer.x, ny, nz);
      const isOrange = layer.color === "orange" || (lIdx + nIdx) % 3 === 0;
      const mat = isOrange ? orangeGlowMat : cobaltGlowMat;
      const nodeMesh = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 16), mat);
      nodeMesh.position.copy(pos);

      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(0.14, 0.008, 8, 24),
        new THREE.MeshBasicMaterial({
          color: isOrange ? 0xe85d2a : 0x4f7df3,
          transparent: true,
          opacity: 0.26
        })
      );
      halo.position.copy(pos);
      halo.rotation.y = Math.PI / 2;

      neuralStation.add(nodeMesh, halo);
      currentLayer.push(pos);
      neuronMeshes.push({ nodeMesh, halo, phase: lIdx * 0.8 + nIdx * 0.6 });
    });
    layerNodes.push(currentLayer);
  });

  // Build synaptic edge connections between adjacent layers
  const edgePairs = [];
  const linePositions = [];

  for (let l = 0; l < layerNodes.length - 1; l++) {
    const srcLayer = layerNodes[l];
    const dstLayer = layerNodes[l + 1];
    srcLayer.forEach((src, si) => {
      dstLayer.forEach((dst, di) => {
        // Keep graph crisp & readable by connecting dense-yet-clean subset
        if ((si + di) % 2 === 0 || Math.abs(si - di) <= 1) {
          edgePairs.push({ src, dst });
          linePositions.push(src.x, src.y, src.z, dst.x, dst.y, dst.z);
        }
      });
    });
  }

  const synapseGeo = new THREE.BufferGeometry();
  synapseGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
  const synapseLines = new THREE.LineSegments(
    synapseGeo,
    new THREE.LineBasicMaterial({ color: 0x4f7df3, transparent: true, opacity: 0.16 })
  );
  neuralStation.add(synapseLines);

  // Animated synaptic light pulses traveling along connections
  const pulsePackets = [];
  const pulseCount = Math.min(20, edgePairs.length);
  for (let i = 0; i < pulseCount; i++) {
    const edge = edgePairs[Math.floor((i / pulseCount) * edgePairs.length)];
    const isOrange = i % 3 === 0;
    const packet = new THREE.Mesh(
      new THREE.SphereGeometry(0.036, 10, 10),
      new THREE.MeshBasicMaterial({ color: isOrange ? 0xe85d2a : 0x7ba0f7 })
    );
    packet.position.copy(edge.src);
    neuralStation.add(packet);
    pulsePackets.push({
      mesh: packet,
      src: edge.src,
      dst: edge.dst,
      speed: 0.42 + (i % 4) * 0.12,
      offset: (i / pulseCount)
    });
  }

  // ---------- Station 3 (Deeper Right): 3D Autonomous Quadcopter Drone ----------
  // After passing through the Neural Network, camera zooms towards the hovering Drone
  const droneStation = new THREE.Group();
  droneStation.position.set(2.35, 0.38, -21.2);
  scene.add(droneStation);

  const droneBody = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.2, 0.82), chassisMat);
  const droneDome = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.36, 0.18, 16), darkTrimMat);
  droneDome.position.y = 0.17;
  const droneFcBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 12), orangeGlowMat);
  droneFcBeacon.position.y = 0.28;
  droneStation.add(droneBody, droneDome, droneFcBeacon);

  // Under-slung Edge-Vision Camera Gimbal
  const gimbalMount = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.15, 12), metalMat);
  gimbalMount.position.y = -0.16;
  const visionCam = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.19, 0.24), darkTrimMat);
  visionCam.position.set(0.06, -0.27, 0);
  const camLens = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.09, 16), cobaltGlowMat);
  camLens.rotation.z = Math.PI / 2;
  camLens.position.set(0.19, -0.27, 0);
  droneStation.add(gimbalMount, visionCam, camLens);

  // 4 X-Frame Arms + Motors + Spinning Propellers
  const droneProps = [];
  [
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1]
  ].forEach(([ax, az], idx) => {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.06, 0.085), metalMat);
    arm.position.set(ax * 0.58, 0, az * 0.58);
    arm.rotation.y = ax * az > 0 ? -Math.PI / 4 : Math.PI / 4;
    droneStation.add(arm);

    const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.13, 0.15, 16), darkTrimMat);
    motor.position.set(ax * 1.02, 0.075, az * 1.02);
    droneStation.add(motor);

    const navLed = new THREE.Mesh(
      new THREE.TorusGeometry(0.13, 0.016, 8, 20),
      idx < 2 ? orangeGlowMat : cobaltGlowMat
    );
    navLed.rotation.x = Math.PI / 2;
    navLed.position.set(ax * 1.02, 0.02, az * 1.02);
    droneStation.add(navLed);

    const propGroup = new THREE.Group();
    propGroup.position.set(ax * 1.02, 0.17, az * 1.02);
    const blade = new THREE.Mesh(
      new THREE.BoxGeometry(1.0, 0.014, 0.085),
      new THREE.MeshBasicMaterial({ color: 0xcbd6eb, transparent: true, opacity: 0.55 })
    );
    const propRing = new THREE.Mesh(
      new THREE.RingGeometry(0.47, 0.5, 28),
      new THREE.MeshBasicMaterial({ color: idx < 2 ? 0xe85d2a : 0x4f7df3, transparent: true, opacity: 0.24, side: THREE.DoubleSide })
    );
    propRing.rotation.x = -Math.PI / 2;
    propGroup.add(blade, propRing);
    droneStation.add(propGroup);
    droneProps.push(propGroup);
  });

  // ---------- Pointer & Scroll State ----------
  let pointerX = 0;
  let pointerY = 0;
  let manualSpinY = 0;
  let isDraggingHero = false;
  let lastDragX = 0;

  window.addEventListener("pointerdown", (e) => {
    if (window.scrollY < window.innerHeight * 0.85 && !e.target.closest("button, a, input, select, textarea, .modal-panel, .cert-modal-panel")) {
      isDraggingHero = true;
      lastDragX = e.clientX;
    }
  });

  window.addEventListener("pointermove", (e) => {
    pointerX = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    pointerY = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
    if (isDraggingHero) {
      const dx = e.clientX - lastDragX;
      lastDragX = e.clientX;
      manualSpinY += dx * 0.008;
    }
  }, { passive: true });

  window.addEventListener("pointerup", () => {
    isDraggingHero = false;
  });

  // ---------- Scroll-Driven Camera Waypoints ----------
  let scrollProgress = 0;
  const updateScrollProgress = () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
  };
  updateScrollProgress();
  window.addEventListener("scroll", updateScrollProgress, { passive: true });

  const camPosTarget = new THREE.Vector3();
  const camLookTarget = new THREE.Vector3();
  const currentLook = new THREE.Vector3(0.9, 0.1, 0);

  // ---------- Resize Handling ----------
  const handleResize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);

    if (w < 900) {
      roverRoot.position.set(0.25, -0.55, -0.5);
    } else {
      roverRoot.position.set(1.55, -0.32, 0.4);
    }
  };
  handleResize();
  window.addEventListener("resize", handleResize);

  // ---------- Main Animation Loop ----------
  const clock = new THREE.Clock();
  let isPaused = false;

  document.addEventListener("visibilitychange", () => {
    isPaused = document.hidden;
  });

  const animate = () => {
    requestAnimationFrame(animate);
    if (isPaused) return;

    const elapsed = clock.getElapsedTime();

    // 1. Rover & Planar RPLIDAR dynamics
    if (!reducedMotion) {
      lidarRotor.rotation.y = elapsed * 2.6;
      lidarPoints.rotation.y = -elapsed * 0.15;
      roverRoot.rotation.y = -0.45 + manualSpinY + Math.sin(elapsed * 0.35) * 0.14 + pointerX * 0.18;
      roverRoot.rotation.x = pointerY * 0.06;
      wheelMeshes.forEach((w) => {
        w.rotation.y = elapsed * 0.85;
      });
      ring1.rotation.z = elapsed * 0.2;
      ring2.rotation.z = -elapsed * 0.15;

      // 2. Neural Network (Station 2) & Drone (Station 3) dynamics
      neuralStation.position.y = 0.55 + Math.cos(elapsed * 0.9) * 0.14;
      neuralStation.rotation.y = 0.52 + Math.sin(elapsed * 0.35) * 0.18;
      neuronMeshes.forEach(({ nodeMesh, halo, phase }) => {
        const s = 1 + Math.sin(elapsed * 2.2 + phase) * 0.14;
        nodeMesh.scale.setScalar(s);
        halo.rotation.z = elapsed * 0.6 + phase;
      });
      pulsePackets.forEach((p) => {
        const t = (elapsed * p.speed + p.offset) % 1;
        p.mesh.position.lerpVectors(p.src, p.dst, t);
      });

      droneStation.position.y = 0.38 + Math.sin(elapsed * 1.4) * 0.16;
      droneStation.rotation.y = -0.55 + elapsed * 0.26;
      droneStation.rotation.z = Math.sin(elapsed * 0.9) * 0.06;
      droneProps.forEach((prop, i) => {
        prop.rotation.y = elapsed * (i % 2 === 0 ? 16 : -16);
      });

      particles.rotation.y = elapsed * 0.018;
    }

    // 3. Scroll-driven spatial camera fly-through:
    //    Rover (z=0.4) -> through Neural Network (z=-10.6) -> towards Drone (z=-21.2)
    const p = scrollProgress;
    const isNarrow = window.innerWidth < 900;
    const startX = isNarrow ? 0.4 : 4.2;
    const midX = isNarrow ? -0.4 : -0.8;
    const endX = isNarrow ? 0.5 : 0.7;

    let camX;
    let lookX;
    if (p < 0.5) {
      const k = p * 2;
      camX = startX + (midX - startX) * k;
      lookX = (isNarrow ? 0.1 : 0.7) * (1 - k) + (-1.2) * k;
    } else {
      const k = (p - 0.5) * 2;
      camX = midX + (endX - midX) * k;
      lookX = -1.2 * (1 - k) + 1.55 * k;
    }

    camPosTarget.set(
      camX + pointerX * 0.45,
      2.2 - p * 1.25 + pointerY * -0.28,
      6.9 - p * 23.9
    );
    camLookTarget.set(
      lookX,
      0.15 + Math.sin(p * Math.PI) * 0.25,
      0.2 - p * 21.8
    );

    camera.position.lerp(camPosTarget, 0.065);
    currentLook.lerp(camLookTarget, 0.065);
    camera.lookAt(currentLook);

    renderer.render(scene, camera);
  };

  animate();
})();
