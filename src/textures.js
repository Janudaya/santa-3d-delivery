(function (global) {
  "use strict";

  const Santa3D = (global.Santa3D = global.Santa3D || {});

  function makeCanvas(size = 256) {
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    return [c, c.getContext("2d")];
  }

  function createTextures() {
    const THREE = global.THREE;

    // 1. Snow albedo + micro bump
    const [snowC, sctx] = makeCanvas(256);
    sctx.fillStyle = "#eaf2fb";
    sctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 2400; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 256;
      const shade = 228 + Math.floor(Math.random() * 27);
      sctx.fillStyle = `rgb(${shade}, ${shade + 4}, 255)`;
      sctx.fillRect(x, y, 2, 2);
    }
    const snowMap = new THREE.CanvasTexture(snowC);
    snowMap.wrapS = snowMap.wrapT = THREE.RepeatWrapping;
    snowMap.repeat.set(16, 16);

    // 2. Cottage Brick + Mortar
    const [brickC, bctx] = makeCanvas(256);
    bctx.fillStyle = "#5d2e28";
    bctx.fillRect(0, 0, 256, 256);
    bctx.strokeStyle = "#331a16";
    bctx.lineWidth = 3;
    const rowH = 32;
    const colW = 64;
    for (let r = 0; r < 8; r++) {
      const y = r * rowH;
      const offset = (r % 2) * (colW / 2);
      for (let x = -colW; x < 256 + colW; x += colW) {
        const tone = 78 + Math.floor(Math.random() * 28);
        bctx.fillStyle = `rgb(${tone + 26}, ${Math.floor(tone * 0.52)}, ${Math.floor(tone * 0.44)})`;
        bctx.fillRect(x + offset + 2, y + 2, colW - 4, rowH - 4);
      }
      bctx.beginPath();
      bctx.moveTo(0, y);
      bctx.lineTo(256, y);
      bctx.stroke();
    }
    const brickMap = new THREE.CanvasTexture(brickC);
    brickMap.wrapS = brickMap.wrapT = THREE.RepeatWrapping;
    brickMap.repeat.set(2, 2);

    // 3. Slate Roof Shingles
    const [roofC, rctx] = makeCanvas(256);
    rctx.fillStyle = "#263144";
    rctx.fillRect(0, 0, 256, 256);
    for (let r = 0; r < 8; r++) {
      const y = r * 32;
      const offset = (r % 2) * 16;
      for (let x = -32; x < 256 + 32; x += 32) {
        const v = 36 + Math.floor(Math.random() * 18);
        rctx.fillStyle = `rgb(${v}, ${v + 10}, ${v + 24})`;
        rctx.fillRect(x + offset + 1, y + 1, 30, 30);
      }
      // Subtle snow dust along shingle lip
      rctx.fillStyle = "rgba(235, 246, 255, 0.22)";
      rctx.fillRect(0, y + 28, 256, 3);
    }
    const roofMap = new THREE.CanvasTexture(roofC);
    roofMap.wrapS = roofMap.wrapT = THREE.RepeatWrapping;
    roofMap.repeat.set(3, 2);

    // 4. Timber / Wood Planks
    const [woodC, wctx] = makeCanvas(256);
    wctx.fillStyle = "#6e462a";
    wctx.fillRect(0, 0, 256, 256);
    for (let r = 0; r < 8; r++) {
      const y = r * 32;
      const v = 90 + Math.floor(Math.random() * 24);
      wctx.fillStyle = `rgb(${v + 22}, ${Math.floor(v * 0.65)}, ${Math.floor(v * 0.36)})`;
      wctx.fillRect(0, y + 1, 256, 30);
      wctx.fillStyle = "#3f2412";
      wctx.fillRect(0, y, 256, 2);
    }
    const woodMap = new THREE.CanvasTexture(woodC);
    woodMap.wrapS = woodMap.wrapT = THREE.RepeatWrapping;

    // 5. Cobblestone Path
    const [cobC, cctx] = makeCanvas(256);
    cctx.fillStyle = "#334157";
    cctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 32) {
      for (let x = 0; x < 256; x += 32) {
        const g = 75 + Math.floor(Math.random() * 35);
        cctx.fillStyle = `rgb(${g}, ${g + 8}, ${g + 18})`;
        cctx.beginPath();
        cctx.roundRect(x + 2, y + 2, 28, 28, 6);
        cctx.fill();
      }
    }
    const cobbleMap = new THREE.CanvasTexture(cobC);
    cobbleMap.wrapS = cobbleMap.wrapT = THREE.RepeatWrapping;
    cobbleMap.repeat.set(2, 16);

    // 6. Warm Glowing Cottage Window
    const [winC, winctx] = makeCanvas(128);
    winctx.fillStyle = "#3b2316";
    winctx.fillRect(0, 0, 128, 128);
    const grad = winctx.createRadialGradient(64, 64, 10, 64, 64, 70);
    grad.addColorStop(0, "#fff5bf");
    grad.addColorStop(0.6, "#ffbe55");
    grad.addColorStop(1, "#c46d1f");
    winctx.fillStyle = grad;
    winctx.fillRect(10, 10, 108, 108);
    winctx.fillStyle = "#3b2316";
    winctx.fillRect(60, 0, 8, 128);
    winctx.fillRect(0, 60, 128, 8);
    const windowMap = new THREE.CanvasTexture(winC);

    // 7. Frozen Sea / Glacier Ice Texture
    const [iceC, ictx] = makeCanvas(256);
    ictx.fillStyle = "#194366";
    ictx.fillRect(0, 0, 256, 256);
    ictx.strokeStyle = "rgba(180, 235, 255, 0.25)";
    ictx.lineWidth = 2;
    for (let i = 0; i < 24; i++) {
      ictx.beginPath();
      ictx.moveTo(Math.random() * 256, Math.random() * 256);
      ictx.lineTo(Math.random() * 256, Math.random() * 256);
      ictx.stroke();
    }
    const iceMap = new THREE.CanvasTexture(iceC);
    iceMap.wrapS = iceMap.wrapT = THREE.RepeatWrapping;
    iceMap.repeat.set(14, 14);

    // 8. Gingerbread Wall with Icing Trim
    const [gingC, gctx] = makeCanvas(256);
    gctx.fillStyle = "#8c4e27";
    gctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 900; i++) {
      gctx.fillStyle = i % 2 === 0 ? "rgba(110, 56, 24, 0.35)" : "rgba(170, 102, 52, 0.28)";
      gctx.fillRect(Math.random() * 256, Math.random() * 256, 3, 3);
    }
    gctx.fillStyle = "#fff5eb";
    gctx.fillRect(0, 0, 256, 16);
    for (let x = 16; x < 256; x += 32) {
      gctx.beginPath();
      gctx.arc(x, 16, 10, 0, Math.PI);
      gctx.fill();
    }
    const gingerbreadMap = new THREE.CanvasTexture(gingC);
    gingerbreadMap.wrapS = gingerbreadMap.wrapT = THREE.RepeatWrapping;
    gingerbreadMap.repeat.set(2, 2);

    // 9. Peppermint / Candy-Cane Diagonal Stripes
    const [canC, cantx] = makeCanvas(128);
    cantx.fillStyle = "#fff7f5";
    cantx.fillRect(0, 0, 128, 128);
    cantx.strokeStyle = "#d92534";
    cantx.lineWidth = 22;
    for (let x = -128; x < 256; x += 48) {
      cantx.beginPath();
      cantx.moveTo(x, 0);
      cantx.lineTo(x + 128, 128);
      cantx.stroke();
    }
    const candyStripeMap = new THREE.CanvasTexture(canC);
    candyStripeMap.wrapS = candyStripeMap.wrapT = THREE.RepeatWrapping;
    candyStripeMap.repeat.set(2, 4);

    return {
      snowMap,
      brickMap,
      roofMap,
      woodMap,
      cobbleMap,
      windowMap,
      iceMap,
      gingerbreadMap,
      candyStripeMap,
    };
  }

  Santa3D.createTextures = createTextures;
})(window);
