(function (global) {
  "use strict";

  const Santa3D = (global.Santa3D = global.Santa3D || {});

  const NIGHTS = [
    {
      id: 1,
      name: "Pinewood Village",
      biome: "village",
      skyColor: 0x071024,
      fogColor: 0x09152b,
      fogDensity: 0.013,
      subtitle: "Climb snowy rooftops, deliver gifts to all 5 chimneys, and return to your Sleigh!",
      spawn: { x: 0, y: 0.2, z: 24 },
      sleighPos: { x: 0, y: 0, z: -34 },
      houses: [
        { x: -16, z: 10, w: 9, d: 8, h: 4.5, chimneyOffset: [2.2, 2.0], drum: [-10.2, 0, 10] },
        { x: 16, z: 10, w: 9, d: 8, h: 4.5, chimneyOffset: [-2.0, -1.8], drum: [10.2, 0, 10] },
        { x: -18, z: -12, w: 10, d: 9, h: 7.2, chimneyOffset: [2.5, -2.0], drum: [-11.5, 0, -12] },
        { x: 18, z: -12, w: 10, d: 9, h: 7.2, chimneyOffset: [-2.2, 2.0], drum: [11.5, 0, -12] },
        { x: 16, z: 24, w: 8, d: 7, h: 4.0, chimneyOffset: [0, 0], drum: [10.5, 0, 24] },
      ],
      bridges: [
        { x: 16, y: 4.15, z: 17, w: 2.4, d: 7.2 },
      ],
      movingPlatforms: [],
      stars: [
        { x: -18, y: 8.6, z: -12 },
        { x: 18, y: 8.6, z: -12 },
        { x: 0, y: 9.2, z: 0 },
      ],
      cookies: [
        { x: 0, y: 1.0, z: 16 }, { x: -6, y: 1.0, z: 10 }, { x: 6, y: 1.0, z: 10 },
        { x: -16, y: 5.7, z: 10 }, { x: 16, y: 5.7, z: 10 }, { x: 16, y: 5.4, z: 17 },
        { x: 16, y: 5.2, z: 24 }, { x: -10, y: 1.0, z: -4 }, { x: 10, y: 1.0, z: -4 },
        { x: -18, y: 8.4, z: -10 }, { x: 18, y: 8.4, z: -10 }, { x: 0, y: 1.0, z: -14 },
        { x: -5, y: 1.0, z: -24 }, { x: 5, y: 1.0, z: -24 }, { x: 0, y: 1.0, z: -28 },
      ],
      snowmen: [
        { x: -8, z: 16, axis: "z", range: 7, speed: 3.2 },
        { x: 8, z: 4, axis: "x", range: 6, speed: 3.5 },
        { x: -9, z: -18, axis: "x", range: 7, speed: 3.8 },
        { x: 8, z: -22, axis: "z", range: 6, speed: 3.8 },
      ],
    },
    {
      id: 2,
      name: "Frostpeak Sanctum",
      biome: "village",
      skyColor: 0x050b1c,
      fogColor: 0x081129,
      fogDensity: 0.014,
      subtitle: "Master tall snowy spires, deliver 6 gifts, and outsmart Grimfrost's guards!",
      spawn: { x: 0, y: 0.2, z: 28 },
      sleighPos: { x: 0, y: 0, z: -38 },
      houses: [
        { x: -17, z: 16, w: 9, d: 8, h: 5.0, chimneyOffset: [2, 1.5], drum: [-11, 0, 16] },
        { x: 17, z: 16, w: 9, d: 8, h: 5.0, chimneyOffset: [-2, 1.5], drum: [11, 0, 16] },
        { x: -18, z: -2, w: 10, d: 8, h: 7.5, chimneyOffset: [2.2, -1.5], drum: [-11.5, 0, -2] },
        { x: 18, z: -2, w: 10, d: 8, h: 7.5, chimneyOffset: [-2.2, -1.5], drum: [11.5, 0, -2] },
        { x: -15, z: -20, w: 9, d: 8, h: 8.0, chimneyOffset: [1.5, 1.5], drum: [-9, 0, -20] },
        { x: 15, z: -20, w: 9, d: 8, h: 8.0, chimneyOffset: [-1.5, 1.5], drum: [9, 0, -20] },
      ],
      bridges: [
        { x: -17.5, y: 7.45, z: -11, w: 2.6, d: 10.5 },
        { x: 16.5, y: 7.45, z: -11, w: 2.6, d: 10.5 },
      ],
      movingPlatforms: [],
      stars: [
        { x: -15, y: 9.4, z: -20 },
        { x: 15, y: 9.4, z: -20 },
        { x: 0, y: 9.4, z: 0 },
      ],
      cookies: [
        { x: 0, y: 1.0, z: 20 }, { x: -8, y: 1.0, z: 16 }, { x: 8, y: 1.0, z: 16 },
        { x: -17, y: 6.2, z: 16 }, { x: 17, y: 6.2, z: 16 }, { x: -18, y: 8.7, z: -2 },
        { x: 18, y: 8.7, z: -2 }, { x: -17.5, y: 8.7, z: -11 }, { x: 16.5, y: 8.7, z: -11 },
        { x: -15, y: 9.2, z: -20 }, { x: 15, y: 9.2, z: -20 }, { x: 0, y: 1.0, z: -10 },
        { x: -6, y: 1.0, z: -28 }, { x: 6, y: 1.0, z: -28 }, { x: 0, y: 1.0, z: -32 },
      ],
      snowmen: [
        { x: -7, z: 20, axis: "x", range: 6, speed: 4.0 },
        { x: 7, z: 10, axis: "z", range: 7, speed: 4.2 },
        { x: -8, z: -8, axis: "z", range: 7, speed: 4.4 },
        { x: 8, z: -8, axis: "x", range: 6, speed: 4.4 },
        { x: 0, z: -27, axis: "x", range: 9, speed: 5.0, boss: true },
      ],
    },
    {
      id: 3,
      name: "Candy Cane Harbor",
      biome: "harbor",
      skyColor: 0x041524,
      fogColor: 0x072138,
      fogDensity: 0.012,
      subtitle: "Cross frozen docks & cargo ships under the Christmas Lighthouse and deliver 5 gifts!",
      spawn: { x: 0, y: 0.6, z: 28 },
      sleighPos: { x: 0, y: 0.4, z: -35 },
      houses: [
        // Harbor Warehouses & Ship Cabins
        { x: -17, z: 14, w: 10, d: 8, h: 4.5, chimneyOffset: [2.0, -1.5], drum: [-10.8, 0, 14] },
        { x: 17, z: 14, w: 10, d: 8, h: 4.5, chimneyOffset: [-2.0, 1.5], drum: [10.8, 0, 14] },
        { x: -18, z: -6, w: 9, d: 11, h: 5.2, chimneyOffset: [0, 2.2], drum: [-11.5, 0, -6], ship: true },
        { x: 18, z: -6, w: 9, d: 11, h: 5.2, chimneyOffset: [0, -2.2], drum: [11.5, 0, -6], ship: true },
        { x: 0, z: -18, w: 8, d: 8, h: 6.2, chimneyOffset: [2.2, 2.2], drum: [6.0, 0, -18], lighthouse: true },
      ],
      bridges: [
        { x: -17.5, y: 4.7, z: 4, w: 2.6, d: 9.0 },
        { x: 17.5, y: 4.7, z: 4, w: 2.6, d: 9.0 },
      ],
      movingPlatforms: [
        { x: 0, y: 5.0, z: 2, w: 3.4, d: 3.4, dx: 7.5, dy: 0, dz: 0, speed: 1.2 },
      ],
      stars: [
        { x: -18, y: 6.8, z: -6 },
        { x: 18, y: 6.8, z: -6 },
        { x: 0, y: 12.8, z: -18 }, // Lighthouse upper gallery star
      ],
      cookies: [
        { x: 0, y: 1.4, z: 20 }, { x: -7, y: 1.0, z: 14 }, { x: 7, y: 1.0, z: 14 },
        { x: -17, y: 5.8, z: 14 }, { x: 17, y: 5.8, z: 14 }, { x: -17.5, y: 5.8, z: 4 },
        { x: 17.5, y: 5.8, z: 4 }, { x: -18, y: 6.4, z: -4 }, { x: 18, y: 6.4, z: -4 },
        { x: 0, y: 6.2, z: 2 }, { x: 0, y: 7.5, z: -15 }, { x: -5, y: 1.2, z: -26 },
        { x: 5, y: 1.2, z: -26 }, { x: 0, y: 1.2, z: -30 }, { x: -9, y: 1.0, z: -18 },
        { x: 9, y: 1.0, z: -18 },
      ],
      snowmen: [
        { x: -7, z: 20, axis: "x", range: 6, speed: 3.6 },
        { x: 7, z: 6, axis: "z", range: 7, speed: 3.8 },
        { x: -8, z: -12, axis: "x", range: 6, speed: 4.0 },
        { x: 8, z: -24, axis: "z", range: 6, speed: 4.2 },
      ],
    },
    {
      id: 4,
      name: "Gingerbread Factory",
      biome: "factory",
      skyColor: 0x1a0b24,
      fogColor: 0x220e2e,
      fogDensity: 0.012,
      subtitle: "Ride candy conveyors over sweet gingerbread roofs and deliver 6 gifts!",
      spawn: { x: 0, y: 0.2, z: 28 },
      sleighPos: { x: 0, y: 0, z: -38 },
      houses: [
        { x: -16, z: 16, w: 9, d: 8, h: 4.6, chimneyOffset: [2.0, 1.5], drum: [-10.0, 0, 16] },
        { x: 16, z: 16, w: 9, d: 8, h: 4.6, chimneyOffset: [-2.0, 1.5], drum: [10.0, 0, 16] },
        { x: -16, z: -2, w: 9, d: 8, h: 6.4, chimneyOffset: [2.0, -1.5], drum: [-10.0, 0, -2] },
        { x: 16, z: -2, w: 9, d: 8, h: 6.4, chimneyOffset: [-2.0, -1.5], drum: [10.0, 0, -2] },
        { x: -14, z: -20, w: 9, d: 8, h: 7.4, chimneyOffset: [1.5, 1.8], drum: [-8.5, 0, -20] },
        { x: 14, z: -20, w: 9, d: 8, h: 7.4, chimneyOffset: [-1.5, 1.8], drum: [8.5, 0, -20] },
      ],
      bridges: [
        { x: 0, y: 6.4, z: -2, w: 12.0, d: 2.8 },
      ],
      movingPlatforms: [
        { x: -16, y: 5.4, z: 7, w: 3.4, d: 3.4, dx: 0, dy: 1.0, dz: 3.8, speed: 1.3 },
        { x: 16, y: 5.4, z: 7, w: 3.4, d: 3.4, dx: 0, dy: 1.0, dz: -3.8, speed: 1.3 },
        { x: 0, y: 7.2, z: -11, w: 3.6, d: 3.2, dx: 6.5, dy: 0, dz: 0, speed: 1.4 },
      ],
      stars: [
        { x: 0, y: 7.9, z: -2 },
        { x: -14, y: 9.0, z: -20 },
        { x: 14, y: 9.0, z: -20 },
      ],
      cookies: [
        { x: 0, y: 1.0, z: 20 }, { x: -7, y: 1.0, z: 16 }, { x: 7, y: 1.0, z: 16 },
        { x: -16, y: 5.8, z: 16 }, { x: 16, y: 5.8, z: 16 }, { x: -16, y: 6.9, z: 7 },
        { x: 16, y: 6.9, z: 7 }, { x: -16, y: 7.6, z: -2 }, { x: 16, y: 7.6, z: -2 },
        { x: -4, y: 7.6, z: -2 }, { x: 4, y: 7.6, z: -2 }, { x: 0, y: 8.4, z: -11 },
        { x: -14, y: 8.6, z: -20 }, { x: 14, y: 8.6, z: -20 }, { x: 0, y: 1.0, z: -16 },
        { x: -5, y: 1.0, z: -28 }, { x: 5, y: 1.0, z: -28 }, { x: 0, y: 1.0, z: -32 },
      ],
      snowmen: [
        { x: -8, z: 22, axis: "x", range: 6, speed: 3.8 },
        { x: 8, z: 8, axis: "z", range: 7, speed: 4.2 },
        { x: -7, z: -11, axis: "x", range: 6, speed: 4.2 },
        { x: 7, z: -11, axis: "z", range: 6, speed: 4.5 },
        { x: 0, z: -27, axis: "x", range: 8, speed: 4.8 },
      ],
    },
    {
      id: 5,
      name: "Aurora Glacier Citadel",
      biome: "glacier",
      skyColor: 0x040a18,
      fogColor: 0x07152b,
      fogDensity: 0.011,
      subtitle: "Scale shimmering crystal towers, deliver all 7 royal gifts, and defeat King Grimfrost!",
      spawn: { x: 0, y: 0.2, z: 30 },
      sleighPos: { x: 0, y: 0, z: -40 },
      houses: [
        { x: -18, z: 18, w: 9, d: 8, h: 5.0, chimneyOffset: [2.0, 1.5], drum: [-11.5, 0, 18] },
        { x: 18, z: 18, w: 9, d: 8, h: 5.0, chimneyOffset: [-2.0, 1.5], drum: [11.5, 0, 18] },
        { x: -18, z: 0, w: 10, d: 8, h: 7.4, chimneyOffset: [2.0, -1.5], drum: [-11.5, 0, 0] },
        { x: 18, z: 0, w: 10, d: 8, h: 7.4, chimneyOffset: [-2.0, -1.5], drum: [11.5, 0, 0] },
        { x: -16, z: -19, w: 9, d: 8, h: 8.6, chimneyOffset: [1.5, 1.8], drum: [-9.5, 0, -19] },
        { x: 16, z: -19, w: 9, d: 8, h: 8.6, chimneyOffset: [-1.5, 1.8], drum: [9.5, 0, -19] },
        { x: 0, z: -10, w: 8, d: 8, h: 9.0, chimneyOffset: [0, -2.0], drum: [0, 0, -3.5] },
      ],
      bridges: [
        { x: -18, y: 7.6, z: -9.5, w: 2.6, d: 10.5 },
        { x: 18, y: 7.6, z: -9.5, w: 2.6, d: 10.5 },
      ],
      movingPlatforms: [
        { x: -8.5, y: 8.4, z: -10, w: 3.4, d: 3.2, dx: 2.6, dy: 0.6, dz: 0, speed: 1.5 },
        { x: 8.5, y: 8.4, z: -10, w: 3.4, d: 3.2, dx: -2.6, dy: 0.6, dz: 0, speed: 1.5 },
      ],
      stars: [
        { x: -16, y: 10.2, z: -19 },
        { x: 16, y: 10.2, z: -19 },
        { x: 0, y: 10.6, z: -10 },
      ],
      cookies: [
        { x: 0, y: 1.0, z: 22 }, { x: -8, y: 1.0, z: 18 }, { x: 8, y: 1.0, z: 18 },
        { x: -18, y: 6.2, z: 18 }, { x: 18, y: 6.2, z: 18 }, { x: -18, y: 8.6, z: 0 },
        { x: 18, y: 8.6, z: 0 }, { x: -18, y: 8.8, z: -9.5 }, { x: 18, y: 8.8, z: -9.5 },
        { x: -8.5, y: 9.8, z: -10 }, { x: 8.5, y: 9.8, z: -10 }, { x: 0, y: 10.2, z: -10 },
        { x: -16, y: 9.8, z: -19 }, { x: 16, y: 9.8, z: -19 }, { x: 0, y: 1.0, z: 6 },
        { x: -6, y: 1.0, z: -28 }, { x: 6, y: 1.0, z: -28 }, { x: 0, y: 1.0, z: -34 },
      ],
      snowmen: [
        { x: -8, z: 24, axis: "x", range: 7, speed: 4.2 },
        { x: 8, z: 10, axis: "z", range: 7, speed: 4.4 },
        { x: -8, z: -4, axis: "z", range: 7, speed: 4.6 },
        { x: 8, z: -4, axis: "x", range: 7, speed: 4.6 },
        { x: 0, z: -28, axis: "x", range: 10, speed: 5.4, boss: true },
      ],
    },
  ];

  function createSantaMesh() {
    const THREE = global.THREE;
    const root = new THREE.Group();

    const redMat = new THREE.MeshStandardMaterial({ color: 0xd92534, roughness: 0.65 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf7f9fc, roughness: 0.8 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xffd2b3, roughness: 0.6 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e1816, roughness: 0.5 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xffd25a, roughness: 0.3, metalness: 0.75 });
    const sackMat = new THREE.MeshStandardMaterial({ color: 0x8f582b, roughness: 0.85 });

    const legGeo = new THREE.CylinderGeometry(0.13, 0.12, 0.48, 10);
    const leftLeg = new THREE.Group();
    leftLeg.position.set(-0.18, 0.48, 0);
    const lLegMesh = new THREE.Mesh(legGeo, redMat);
    lLegMesh.position.y = -0.22;
    lLegMesh.castShadow = true;
    const bootGeo = new THREE.BoxGeometry(0.24, 0.16, 0.34);
    const lBoot = new THREE.Mesh(bootGeo, darkMat);
    lBoot.position.set(0, -0.42, 0.05);
    lBoot.castShadow = true;
    leftLeg.add(lLegMesh, lBoot);

    const rightLeg = new THREE.Group();
    rightLeg.position.set(0.18, 0.48, 0);
    const rLegMesh = new THREE.Mesh(legGeo, redMat);
    rLegMesh.position.y = -0.22;
    rLegMesh.castShadow = true;
    const rBoot = new THREE.Mesh(bootGeo, darkMat);
    rBoot.position.set(0, -0.42, 0.05);
    rBoot.castShadow = true;
    rightLeg.add(rLegMesh, rBoot);

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 0.72, 14), redMat);
    torso.position.y = 0.82;
    torso.castShadow = true;

    const hem = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.44, 0.14, 14), whiteMat);
    hem.position.y = 0.5;
    hem.castShadow = true;

    const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.39, 0.11, 14), darkMat);
    belt.position.y = 0.72;

    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.06), goldMat);
    buckle.position.set(0, 0.72, 0.38);

    const sack = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 12), sackMat);
    sack.scale.set(0.95, 1.2, 0.85);
    sack.position.set(0, 0.92, -0.38);
    sack.castShadow = true;

    const armGeo = new THREE.CylinderGeometry(0.1, 0.11, 0.52, 10);
    const leftArm = new THREE.Group();
    leftArm.position.set(-0.4, 1.06, 0);
    const lArmMesh = new THREE.Mesh(armGeo, redMat);
    lArmMesh.position.y = -0.22;
    lArmMesh.castShadow = true;
    leftArm.add(lArmMesh);

    const rightArm = new THREE.Group();
    rightArm.position.set(0.4, 1.06, 0);
    const rArmMesh = new THREE.Mesh(armGeo, redMat);
    rArmMesh.position.y = -0.22;
    rArmMesh.castShadow = true;
    rightArm.add(rArmMesh);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.27, 16, 14), skinMat);
    head.position.y = 1.38;
    head.castShadow = true;

    const beard = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.34, 12), whiteMat);
    beard.rotation.x = Math.PI;
    beard.position.set(0, 1.24, 0.16);

    const eyeGeo = new THREE.SphereGeometry(0.032, 8, 8);
    const eyeL = new THREE.Mesh(eyeGeo, darkMat);
    eyeL.position.set(-0.09, 1.42, 0.23);
    const eyeR = new THREE.Mesh(eyeGeo, darkMat);
    eyeR.position.set(0.09, 1.42, 0.23);

    const hatBrim = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.065, 10, 18), whiteMat);
    hatBrim.rotation.x = Math.PI / 2;
    hatBrim.position.y = 1.56;

    const hatCone = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.48, 14), redMat);
    hatCone.position.set(0, 1.78, -0.05);
    hatCone.rotation.x = -0.25;
    hatCone.castShadow = true;

    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 10), whiteMat);
    pom.position.set(0, 1.98, -0.16);

    const santaLight = new THREE.PointLight(0xffb961, 1.6, 16, 1.6);
    santaLight.position.set(0, 1.4, 0.4);

    root.add(
      leftLeg, rightLeg, torso, hem, belt, buckle, sack,
      leftArm, rightArm, head, beard, eyeL, eyeR, hatBrim, hatCone, pom, santaLight
    );

    return { root, leftLeg, rightLeg, leftArm, rightArm, pom, santaLight };
  }

  function buildWorld(scene, nightIdx, textures) {
    const THREE = global.THREE;
    const def = NIGHTS[nightIdx];
    const colliders = [];
    const movingPlatforms = [];
    const bounceDrums = [];
    const chimneys = [];
    const cookies = [];
    const stars = [];
    const snowmen = [];
    const rotators = [];

    const registerBox = (cx, minY, cz, w, h, d, kind = "solid") => {
      const box = {
        minX: cx - w / 2,
        maxX: cx + w / 2,
        minY,
        maxY: minY + h,
        minZ: cz - d / 2,
        maxZ: cz + d / 2,
        dx: 0,
        dy: 0,
        dz: 0,
        kind,
      };
      colliders.push(box);
      return box;
    };

    // Biome-specific ground & road
    let groundMat;
    if (def.biome === "harbor" || def.biome === "glacier") {
      groundMat = new THREE.MeshStandardMaterial({
        map: textures.iceMap,
        roughness: def.biome === "harbor" ? 0.28 : 0.35,
        metalness: 0.15,
      });
    } else if (def.biome === "factory") {
      groundMat = new THREE.MeshStandardMaterial({
        map: textures.snowMap,
        color: 0xffeef6,
        roughness: 0.85,
      });
    } else {
      groundMat = new THREE.MeshStandardMaterial({
        map: textures.snowMap,
        roughness: 0.88,
        metalness: 0.02,
      });
    }

    const ground = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Main Walkway / Pier / Glacier Avenue
    const woodMat = new THREE.MeshStandardMaterial({ map: textures.woodMap, roughness: 0.8 });
    const cobbleMat = new THREE.MeshStandardMaterial({ map: textures.cobbleMap, roughness: 0.78 });
    const candyMat = new THREE.MeshStandardMaterial({ map: textures.candyStripeMap, roughness: 0.5 });

    if (def.biome === "harbor") {
      // Raised wooden pier
      const pier = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.42, 86), woodMat);
      pier.position.set(0, 0.21, -4);
      pier.receiveShadow = true;
      scene.add(pier);
      registerBox(0, 0, -4, 7.2, 0.42, 86, "pier");
    } else {
      const roadMat = def.biome === "factory"
        ? new THREE.MeshStandardMaterial({ color: 0xb96c3b, roughness: 0.72 })
        : cobbleMat;
      const road = new THREE.Mesh(new THREE.BoxGeometry(6.5, 0.08, 90), roadMat);
      road.position.set(0, 0.02, -5);
      road.receiveShadow = true;
      scene.add(road);
    }

    // Shared building materials
    const brickMat = new THREE.MeshStandardMaterial({ map: textures.brickMap, roughness: 0.85 });
    const gingerMat = new THREE.MeshStandardMaterial({ map: textures.gingerbreadMap, roughness: 0.82 });
    const iceWallMat = new THREE.MeshStandardMaterial({
      map: textures.iceMap,
      color: 0x8ad8ff,
      roughness: 0.28,
      metalness: 0.2,
    });
    const roofMat = new THREE.MeshStandardMaterial({ map: textures.roofMap, roughness: 0.75 });
    const snowCapMat = new THREE.MeshStandardMaterial({ map: textures.snowMap, roughness: 0.8 });
    const winMat = new THREE.MeshStandardMaterial({
      map: textures.windowMap,
      emissive: def.biome === "glacier" ? 0x62e2ff : 0xffaa33,
      emissiveMap: textures.windowMap,
      emissiveIntensity: 1.15,
      roughness: 0.4,
    });

    // Houses / Ships / Warehouses / Gingerbread Buildings / Crystal Towers
    def.houses.forEach((h) => {
      const group = new THREE.Group();
      group.position.set(h.x, 0, h.z);

      let wallMat = brickMat;
      if (def.biome === "factory") wallMat = gingerMat;
      else if (def.biome === "glacier") wallMat = iceWallMat;
      else if (h.ship) wallMat = woodMat;

      const body = new THREE.Mesh(new THREE.BoxGeometry(h.w, h.h, h.d), wallMat);
      body.position.y = h.h / 2;
      body.castShadow = true;
      body.receiveShadow = true;
      group.add(body);

      // Harbor Ship details (bow + mast)
      if (h.ship) {
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 8.5, 10), woodMat);
        mast.position.set(0, h.h + 4.2, -1.8);
        mast.castShadow = true;
        const sail = new THREE.Mesh(
          new THREE.BoxGeometry(4.2, 3.2, 0.15),
          new THREE.MeshStandardMaterial({ color: 0xfff3e6, roughness: 0.85 })
        );
        sail.position.set(0, h.h + 5.6, -1.65);
        group.add(mast, sail);
      }

      // Harbor Lighthouse tower on top of center harbor house
      if (h.lighthouse) {
        const lhTower = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.75, 6.2, 16), candyMat);
        lhTower.position.set(0, h.h + 3.4, 0);
        lhTower.castShadow = true;
        const lhDeck = new THREE.Mesh(
          new THREE.CylinderGeometry(2.1, 2.1, 0.35, 16),
          snowCapMat
        );
        lhDeck.position.set(0, h.h + 6.4, 0);
        const lhLantern = new THREE.Mesh(
          new THREE.CylinderGeometry(0.95, 0.95, 1.2, 12),
          new THREE.MeshStandardMaterial({ color: 0xfff2a6, emissive: 0xffd25a, emissiveIntensity: 2.0 })
        );
        lhLantern.position.set(0, h.h + 7.2, 0);

        const beamGroup = new THREE.Group();
        beamGroup.position.set(0, h.h + 7.2, 0);
        const beamCone = new THREE.Mesh(
          new THREE.ConeGeometry(3.2, 18, 16, 1, true),
          new THREE.MeshBasicMaterial({ color: 0xffe89c, transparent: true, opacity: 0.14, depthWrite: false, side: THREE.DoubleSide })
        );
        beamCone.rotation.z = Math.PI / 2;
        beamCone.position.x = 9;
        beamGroup.add(beamCone);
        rotators.push(beamGroup);

        group.add(lhTower, lhDeck, lhLantern, beamGroup);
        registerBox(h.x, h.h + 0.54, h.z, 3.8, 6.1, 3.8, "lighthouse");
      }

      // Roof deck + snow/frosting cap
      const roofDeck = new THREE.Mesh(new THREE.BoxGeometry(h.w + 0.9, 0.45, h.d + 0.9), roofMat);
      roofDeck.position.y = h.h + 0.12;
      roofDeck.castShadow = true;
      roofDeck.receiveShadow = true;
      group.add(roofDeck);

      const capColor = def.biome === "factory" ? 0xfff3eb : 0xffffff;
      const capMat = new THREE.MeshStandardMaterial({ map: textures.snowMap, color: capColor, roughness: 0.8 });
      const snowRoof = new THREE.Mesh(new THREE.BoxGeometry(h.w + 0.96, 0.24, h.d + 0.96), capMat);
      snowRoof.position.y = h.h + 0.42;
      snowRoof.receiveShadow = true;
      group.add(snowRoof);

      // Glowing windows
      const winGeo = new THREE.PlaneGeometry(1.5, 1.7);
      [
        { x: -h.w * 0.24, y: 2.2, z: h.d / 2 + 0.03, ry: 0 },
        { x: h.w * 0.24, y: 2.2, z: h.d / 2 + 0.03, ry: 0 },
        { x: -h.w * 0.24, y: 2.2, z: -h.d / 2 - 0.03, ry: Math.PI },
        { x: h.w * 0.24, y: 2.2, z: -h.d / 2 - 0.03, ry: Math.PI },
        { x: h.w / 2 + 0.03, y: 2.2, z: 0, ry: Math.PI / 2 },
        { x: -h.w / 2 - 0.03, y: 2.2, z: 0, ry: -Math.PI / 2 },
      ].forEach((wp) => {
        const wMesh = new THREE.Mesh(winGeo, winMat);
        wMesh.position.set(wp.x, wp.y, wp.z);
        wMesh.rotation.y = wp.ry;
        group.add(wMesh);
      });

      const lightColor = def.biome === "glacier" ? 0x6ce8ff : 0xffb55a;
      const houseLight = new THREE.PointLight(lightColor, 1.2, 14, 1.7);
      houseLight.position.set(0, 2.4, h.x < 0 ? h.d / 2 + 1.8 : -h.d / 2 - 1.8);
      group.add(houseLight);

      const roofTop = h.h + 0.54;
      registerBox(h.x, 0, h.z, h.w + 0.9, roofTop, h.d + 0.9, "house");

      // Brick Chimney on roof
      const cx = h.x + h.chimneyOffset[0];
      const cz = h.z + h.chimneyOffset[1];
      const chimGroup = new THREE.Group();
      chimGroup.position.set(cx, roofTop, cz);

      const chimBase = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.5, 1.3), def.biome === "factory" ? candyMat : brickMat);
      chimBase.position.y = 0.75;
      chimBase.castShadow = true;
      const chimRim = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.24, 1.52), snowCapMat);
      chimRim.position.y = 1.55;

      const beaconMat = new THREE.MeshBasicMaterial({
        color: def.biome === "glacier" ? 0x7cf4ff : 0xffd25a,
        transparent: true,
        opacity: 0.25,
        depthWrite: false,
      });
      const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.55, 12, 12, 1, true), beaconMat);
      beacon.position.y = 7.2;

      const giftBox = new THREE.Group();
      giftBox.position.y = 1.9;
      giftBox.visible = false;
      const boxMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.85, 0.85, 0.85),
        new THREE.MeshStandardMaterial({ color: 0x26b864, roughness: 0.4 })
      );
      const rib1 = new THREE.Mesh(
        new THREE.BoxGeometry(0.9, 0.9, 0.18),
        new THREE.MeshStandardMaterial({ color: 0xffd859, roughness: 0.3 })
      );
      const rib2 = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.9, 0.9),
        new THREE.MeshStandardMaterial({ color: 0xffd859, roughness: 0.3 })
      );
      giftBox.add(boxMesh, rib1, rib2);

      chimGroup.add(chimBase, chimRim, beacon, giftBox);
      scene.add(chimGroup);
      chimneys.push({
        x: cx,
        y: roofTop + 1.6,
        z: cz,
        delivered: false,
        beacon,
        giftBox,
        group: chimGroup,
      });

      // Bounce Drum next to house
      if (h.drum) {
        const [dx, dy, dz] = h.drum;
        const drumGroup = new THREE.Group();
        drumGroup.position.set(dx, dy, dz);
        const drumBody = new THREE.Mesh(
          new THREE.CylinderGeometry(0.95, 1.0, 0.55, 16),
          new THREE.MeshStandardMaterial({ color: def.biome === "glacier" ? 0x2a88c9 : 0xd12636, roughness: 0.45 })
        );
        drumBody.position.y = 0.28;
        drumBody.castShadow = true;
        const drumTop = new THREE.Mesh(
          new THREE.CylinderGeometry(0.9, 0.9, 0.1, 16),
          new THREE.MeshStandardMaterial({ color: 0xfff0c2, emissive: 0xffc857, emissiveIntensity: 0.35 })
        );
        drumTop.position.y = 0.58;
        drumGroup.add(drumBody, drumTop);
        scene.add(drumGroup);

        const power = h.h > 7 ? 16.8 : h.h > 5.5 ? 15.2 : 13.0;
        bounceDrums.push({ x: dx, y: dy + 0.6, z: dz, radius: 1.3, power, mesh: drumGroup });
      }

      scene.add(group);
    });

    // Bridges (wooden or aurora crystal)
    const bridgeMat = def.biome === "glacier"
      ? new THREE.MeshStandardMaterial({ color: 0x62efff, emissive: 0x2692bd, emissiveIntensity: 0.45, roughness: 0.25 })
      : woodMat;
    (def.bridges || []).forEach((b) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(b.w, 0.3, b.d), bridgeMat);
      mesh.position.set(b.x, b.y, b.z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);
      registerBox(b.x, b.y - 0.15, b.z, b.w, 0.3, b.d, "bridge");
    });

    // Moving Platforms (Candy Conveyors / Harbor Floats / Ice Lifts)
    (def.movingPlatforms || []).forEach((mp) => {
      const mat = def.biome === "factory" ? candyMat : def.biome === "glacier" ? iceWallMat : woodMat;
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(mp.w, 0.36, mp.d), mat);
      mesh.position.set(mp.x, mp.y, mp.z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);

      const box = registerBox(mp.x, mp.y - 0.18, mp.z, mp.w, 0.36, mp.d, "moving");
      movingPlatforms.push({ ...mp, baseX: mp.x, baseY: mp.y, baseZ: mp.z, mesh, box });
    });

    // Centerpiece per Biome
    if (def.biome === "village") {
      const treeGroup = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.85, 2.2, 12), woodMat);
      trunk.position.y = 1.1;
      trunk.castShadow = true;
      treeGroup.add(trunk);

      const pineMat = new THREE.MeshStandardMaterial({ color: 0x185232, roughness: 0.8 });
      [{ y: 3.1, r: 3.4, h: 3.2 }, { y: 5.2, r: 2.5, h: 2.8 }, { y: 7.0, r: 1.6, h: 2.3 }].forEach((tier) => {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(tier.r, tier.h, 14), pineMat);
        cone.position.y = tier.y;
        cone.castShadow = true;
        treeGroup.add(cone);
      });

      const ornColors = [0xff4757, 0xffd32a, 0x37d2ff, 0xff6b81];
      for (let i = 0; i < 16; i++) {
        const ang = i * 1.4;
        const hFrac = i / 16;
        const y = 2.2 + hFrac * 5.2;
        const r = 3.1 * (1 - hFrac * 0.72);
        const orn = new THREE.Mesh(
          new THREE.SphereGeometry(0.18, 10, 10),
          new THREE.MeshStandardMaterial({
            color: ornColors[i % ornColors.length],
            emissive: ornColors[i % ornColors.length],
            emissiveIntensity: 0.65,
          })
        );
        orn.position.set(Math.cos(ang) * r, y, Math.sin(ang) * r);
        treeGroup.add(orn);
      }

      const treeLight = new THREE.PointLight(0xffd770, 2.2, 22, 1.5);
      treeLight.position.set(0, 5.5, 0);
      treeGroup.add(treeLight);
      scene.add(treeGroup);
      registerBox(0, 0, 0, 2.2, 2.2, 2.2, "tree");

      const cDrum = new THREE.Group();
      cDrum.position.set(0, 0, 5.2);
      const cdBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.95, 1.0, 0.55, 16),
        new THREE.MeshStandardMaterial({ color: 0xd12636, roughness: 0.45 })
      );
      cdBody.position.y = 0.28;
      const cdTop = new THREE.Mesh(
        new THREE.CylinderGeometry(0.9, 0.9, 0.1, 16),
        new THREE.MeshStandardMaterial({ color: 0xfff0c2, emissive: 0xffc857, emissiveIntensity: 0.4 })
      );
      cdTop.position.y = 0.58;
      cDrum.add(cdBody, cdTop);
      scene.add(cDrum);
      bounceDrums.push({ x: 0, y: 0.6, z: 5.2, radius: 1.25, power: 16.5, mesh: cDrum });
    }

    // Perimeter Props per Biome
    const pineMat = new THREE.MeshStandardMaterial({ color: 0x185232, roughness: 0.8 });
    const lolliColors = [0xff4d79, 0x4de6ff, 0xffd24d, 0x8dff7a];
    for (let i = 0; i < 36; i++) {
      const ang = (i / 36) * Math.PI * 2;
      const dist = 42 + (i % 3) * 6;
      const px = Math.cos(ang) * dist;
      const pz = Math.sin(ang) * dist;

      if (def.biome === "factory") {
        // Giant Lollipop & Candy Cane Props
        const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 4.5, 8), snowCapMat);
        stick.position.set(px, 2.25, pz);
        const head = new THREE.Mesh(
          new THREE.CylinderGeometry(1.4, 1.4, 0.45, 16),
          new THREE.MeshStandardMaterial({
            color: lolliColors[i % lolliColors.length],
            emissive: lolliColors[i % lolliColors.length],
            emissiveIntensity: 0.25,
          })
        );
        head.rotation.x = Math.PI / 2;
        head.position.set(px, 4.8, pz);
        scene.add(stick, head);
      } else if (def.biome === "glacier") {
        // Glowing Arctic Crystal Spires
        const spire = new THREE.Mesh(
          new THREE.ConeGeometry(1.4 + (i % 3) * 0.4, 6.5 + (i % 4) * 1.8, 6),
          new THREE.MeshStandardMaterial({
            color: i % 2 === 0 ? 0x62f2ff : 0x9b7cff,
            emissive: i % 2 === 0 ? 0x1d7ea6 : 0x45269c,
            emissiveIntensity: 0.45,
            roughness: 0.2,
          })
        );
        spire.position.set(px, 3.2, pz);
        scene.add(spire);
      } else {
        const t = new THREE.Group();
        t.position.set(px, 0, pz);
        t.scale.setScalar(1.1 + (i % 4) * 0.28);
        const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 1.6, 8), woodMat);
        tr.position.y = 0.8;
        const c1 = new THREE.Mesh(new THREE.ConeGeometry(2.1, 3.8, 9), pineMat);
        c1.position.y = 3.0;
        const c2 = new THREE.Mesh(new THREE.ConeGeometry(1.5, 3.0, 9), snowCapMat);
        c2.position.y = 4.5;
        t.add(tr, c1, c2);
        scene.add(t);
      }
    }

    // Street Lamp Posts
    const lampMat = new THREE.MeshStandardMaterial({ color: 0x1b212e, roughness: 0.5, metalness: 0.6 });
    const bulbMat = new THREE.MeshStandardMaterial({
      color: def.biome === "glacier" ? 0xb8fbff : 0xffe49e,
      emissive: def.biome === "glacier" ? 0x4de8ff : 0xffb845,
      emissiveIntensity: 1.8,
    });
    [-22, -10, 10, 22].forEach((lz) => {
      [-4.2, 4.2].forEach((lx) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 3.6, 8), lampMat);
        post.position.set(lx, 1.8, lz);
        post.castShadow = true;
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), bulbMat);
        bulb.position.set(lx, 3.7, lz);
        scene.add(post, bulb);
      });
    });

    // Cookies
    const cookieGeo = new THREE.CylinderGeometry(0.45, 0.45, 0.14, 16);
    const cookieMat = new THREE.MeshStandardMaterial({
      color: 0xd99043,
      emissive: 0x552908,
      emissiveIntensity: 0.4,
      roughness: 0.6,
    });
    def.cookies.forEach((c) => {
      const m = new THREE.Mesh(cookieGeo, cookieMat);
      m.position.set(c.x, c.y, c.z);
      m.rotation.z = Math.PI / 2;
      m.castShadow = true;
      scene.add(m);
      cookies.push({ x: c.x, y: c.y, z: c.z, collected: false, mesh: m });
    });

    // Golden Stars
    const starMat = new THREE.MeshStandardMaterial({
      color: 0xffdc5e,
      emissive: 0xffaa00,
      emissiveIntensity: 0.9,
      metalness: 0.6,
      roughness: 0.25,
    });
    def.stars.forEach((s) => {
      const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.65, 0), starMat);
      m.position.set(s.x, s.y, s.z);
      m.castShadow = true;
      scene.add(m);
      stars.push({ x: s.x, y: s.y, z: s.z, collected: false, mesh: m });
    });

    // Patrolling Snowmen / Guards
    def.snowmen.forEach((sm) => {
      const g = new THREE.Group();
      const scale = sm.boss ? 1.6 : 1.0;
      g.scale.setScalar(scale);
      g.position.set(sm.x, 0, sm.z);

      const sMat = new THREE.MeshStandardMaterial({
        color: sm.boss ? 0x7cd8ff : def.biome === "factory" ? 0xf5d7ba : 0xeef5fc,
        roughness: 0.72,
      });
      const b1 = new THREE.Mesh(new THREE.SphereGeometry(0.62, 12, 12), sMat);
      b1.position.y = 0.6;
      b1.castShadow = true;
      const b2 = new THREE.Mesh(new THREE.SphereGeometry(0.45, 12, 12), sMat);
      b2.position.y = 1.45;
      b2.castShadow = true;
      const b3 = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 12), sMat);
      b3.position.y = 2.08;
      b3.castShadow = true;

      const eyeMat = new THREE.MeshBasicMaterial({ color: sm.boss ? 0xff2e54 : 0xff4d6d });
      const eL = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), eyeMat);
      eL.position.set(-0.11, 2.12, 0.28);
      const eR = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), eyeMat);
      eR.position.set(0.11, 2.12, 0.28);

      const carrot = new THREE.Mesh(
        new THREE.ConeGeometry(0.06, 0.28, 8),
        new THREE.MeshStandardMaterial({ color: 0xff7b29 })
      );
      carrot.rotation.x = Math.PI / 2;
      carrot.position.set(0, 2.05, 0.4);

      g.add(b1, b2, b3, eL, eR, carrot);
      scene.add(g);

      snowmen.push({
        baseX: sm.x,
        baseZ: sm.z,
        x: sm.x,
        z: sm.z,
        axis: sm.axis,
        range: sm.range,
        speed: sm.speed,
        phase: Math.random() * Math.PI * 2,
        radius: 0.75 * scale,
        height: 2.4 * scale,
        alive: true,
        stunTimer: 0,
        boss: Boolean(sm.boss),
        mesh: g,
      });
    });

    // Grand Parked Santa Sleigh
    const sleighGroup = new THREE.Group();
    sleighGroup.position.set(def.sleighPos.x, def.sleighPos.y || 0, def.sleighPos.z);
    const sleighRed = new THREE.MeshStandardMaterial({ color: 0xc91e2e, roughness: 0.45, metalness: 0.2 });
    const sleighGold = new THREE.MeshStandardMaterial({ color: 0xffd25a, roughness: 0.25, metalness: 0.8 });

    const sBody = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.1, 3.6), sleighRed);
    sBody.position.y = 0.95;
    sBody.castShadow = true;
    const runnerL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 4.4), sleighGold);
    runnerL.position.set(-1.05, 0.14, 0);
    const runnerR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 4.4), sleighGold);
    runnerR.position.set(1.05, 0.14, 0);

    const sleighRingMat = new THREE.MeshBasicMaterial({
      color: 0x5ce8ff,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
    });
    const sleighRing = new THREE.Mesh(new THREE.RingGeometry(2.5, 3.1, 32), sleighRingMat);
    sleighRing.rotation.x = -Math.PI / 2;
    sleighRing.position.y = 0.08;

    const sleighLight = new THREE.PointLight(0x5ce8ff, 1.6, 18, 1.5);
    sleighLight.position.set(0, 2.5, 0);

    sleighGroup.add(sBody, runnerL, runnerR, sleighRing, sleighLight);
    scene.add(sleighGroup);

    // 3D Snowfall Particles
    const snowCount = 1800;
    const snowGeo = new THREE.BufferGeometry();
    const snowPositions = new Float32Array(snowCount * 3);
    for (let i = 0; i < snowCount; i++) {
      snowPositions[i * 3] = (Math.random() - 0.5) * 105;
      snowPositions[i * 3 + 1] = Math.random() * 26;
      snowPositions[i * 3 + 2] = (Math.random() - 0.5) * 105;
    }
    snowGeo.setAttribute("position", new THREE.BufferAttribute(snowPositions, 3));
    const snowPoints = new THREE.Points(
      snowGeo,
      new THREE.PointsMaterial({ color: 0xffffff, size: 0.24, transparent: true, opacity: 0.8 })
    );
    scene.add(snowPoints);

    return {
      def,
      colliders,
      movingPlatforms,
      rotators,
      bounceDrums,
      chimneys,
      cookies,
      stars,
      snowmen,
      sleigh: {
        x: def.sleighPos.x,
        z: def.sleighPos.z,
        ring: sleighRing,
        ringMat: sleighRingMat,
        light: sleighLight,
        unlocked: false,
      },
      snowPoints,
    };
  }

  Santa3D.NIGHTS = NIGHTS;
  Santa3D.createSantaMesh = createSantaMesh;
  Santa3D.buildWorld = buildWorld;
})(window);
