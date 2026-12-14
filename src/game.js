(function (global) {
  "use strict";

  const Santa3D = (global.Santa3D = global.Santa3D || {});
  const SAVE_KEY = "santa_3d_village_save_v1";

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${s < 10 ? "0" : ""}${s.toFixed(1)}`;
  }

  class Game3D {
    constructor() {
      this.THREE = global.THREE;
      this.viewport = document.getElementById("viewport");
      this.sound = new Santa3D.SoundEngine();

      this.els = {
        hud: document.getElementById("hud"),
        hearts: document.getElementById("hud-hearts"),
        cookies: document.getElementById("hud-cookies"),
        stars: document.getElementById("hud-stars"),
        gifts: document.getElementById("hud-gifts"),
        lightFill: document.getElementById("hud-light-fill"),
        levelBadge: document.getElementById("hud-level-badge"),
        timer: document.getElementById("hud-timer"),
        contextPrompt: document.getElementById("context-prompt"),
        toast: document.getElementById("toast-banner"),
        touchControls: document.getElementById("touch-controls"),
        btnTouchToggle: document.getElementById("btn-touch-toggle"),
        btnAudio: document.getElementById("btn-audio"),
        btnPause: document.getElementById("btn-pause"),
        overlayTitle: document.getElementById("overlay-title"),
        overlayPause: document.getElementById("overlay-pause"),
        overlayEnd: document.getElementById("overlay-end"),
        levelGrid: document.getElementById("level-select-grid"),
        btnPlayStart: document.getElementById("btn-play-start"),
        btnResume: document.getElementById("btn-resume"),
        btnRestart: document.getElementById("btn-restart"),
        btnMenu: document.getElementById("btn-menu"),
        endBadge: document.getElementById("end-badge"),
        endTitle: document.getElementById("end-title"),
        endDesc: document.getElementById("end-desc"),
        endStats: document.getElementById("end-stats"),
        btnNextLevel: document.getElementById("btn-next-level"),
        btnRetryLevel: document.getElementById("btn-retry-level"),
        btnEndMenu: document.getElementById("btn-end-menu"),
      };

      this.save = this.loadSave();
      this.selectedIdx = 0;
      this.mode = "menu";
      this.showTouch =
        "ontouchstart" in global ||
        (global.matchMedia && global.matchMedia("(pointer: coarse)").matches);

      this.keys = {};
      this.touch = { forward: false, backward: false, left: false, right: false };
      this.jumpQueued = false;
      this.dashQueued = false;
      this.giftQueued = false;

      this.camYaw = 0;
      this.camPitch = 0.36;
      this.dragging = false;
      this.dragMoved = false;
      this.lastMouse = { x: 0, y: 0 };

      this.toastTimer = 0;
      this.lastTime = 0;
      this.pulseRings = [];

      this.initThree();
      this.textures = Santa3D.createTextures();
      this.bindEvents();
      this.renderLevelSelect();
      this.loadNight(0, true);
      this.updateTouchVisibility();
      requestAnimationFrame((t) => this.loop(t));
    }

    loadSave() {
      try {
        const raw = global.localStorage.getItem(SAVE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          return { unlocked: Santa3D.NIGHTS.length, best: parsed.best || {} };
        }
      } catch (_) {}
      return { unlocked: Santa3D.NIGHTS.length, best: {} };
    }

    writeSave() {
      try {
        global.localStorage.setItem(SAVE_KEY, JSON.stringify(this.save));
      } catch (_) {}
    }

    initThree() {
      const THREE = this.THREE;
      this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
      this.renderer.setPixelRatio(Math.min(global.devicePixelRatio || 1, 2));
      this.renderer.setSize(this.viewport.clientWidth, this.viewport.clientHeight);
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.18;
      this.viewport.appendChild(this.renderer.domElement);

      this.camera = new THREE.PerspectiveCamera(
        58,
        this.viewport.clientWidth / Math.max(1, this.viewport.clientHeight),
        0.1,
        220
      );
    }

    bindEvents() {
      global.addEventListener("resize", () => {
        const w = this.viewport.clientWidth;
        const h = Math.max(1, this.viewport.clientHeight);
        this.camera.aspect = w / h;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(w, h);
      });

      global.addEventListener("blur", () => {
        this.keys = {};
        this.touch = { forward: false, backward: false, left: false, right: false };
      });

      global.addEventListener("keydown", (e) => {
        if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) {
          e.preventDefault();
        }
        this.sound.init();
        if (!this.keys[e.code]) {
          if (e.code === "Space") this.jumpQueued = true;
          if (e.code === "ShiftLeft" || e.code === "ShiftRight" || e.code === "KeyK") this.dashQueued = true;
          if (e.code === "KeyF" || e.code === "KeyG" || e.code === "KeyJ") this.giftQueued = true;
          if (e.code === "KeyP" || e.code === "Escape") {
            if (this.mode === "playing") this.pauseGame();
            else if (this.mode === "paused") this.resumeGame();
          }
          if (e.code === "KeyM") this.toggleAudio();
        }
        this.keys[e.code] = true;
      });

      global.addEventListener("keyup", (e) => {
        this.keys[e.code] = false;
      });

      // Mouse drag to orbit camera; quick click fires Gift Magic
      const dom = this.renderer.domElement;
      dom.addEventListener("pointerdown", (e) => {
        if (this.mode !== "playing") return;
        this.sound.init();
        this.dragging = true;
        this.dragMoved = false;
        this.lastMouse = { x: e.clientX, y: e.clientY };
      });
      global.addEventListener("pointermove", (e) => {
        if (!this.dragging) return;
        const dx = e.clientX - this.lastMouse.x;
        const dy = e.clientY - this.lastMouse.y;
        if (Math.hypot(dx, dy) > 4) this.dragMoved = true;
        this.camYaw -= dx * 0.006;
        this.camPitch = clamp(this.camPitch + dy * 0.005, 0.12, 1.05);
        this.lastMouse = { x: e.clientX, y: e.clientY };
      });
      global.addEventListener("pointerup", () => {
        if (this.dragging && !this.dragMoved && this.mode === "playing") {
          this.giftQueued = true;
        }
        this.dragging = false;
      });

      // Touch buttons
      document.querySelectorAll("[data-action]").forEach((btn) => {
        const act = btn.getAttribute("data-action");
        const start = (ev) => {
          ev.preventDefault();
          this.sound.init();
          btn.classList.add("active");
          if (act in this.touch) this.touch[act] = true;
          if (act === "jump") this.jumpQueued = true;
          if (act === "dash") this.dashQueued = true;
          if (act === "gift") this.giftQueued = true;
        };
        const end = (ev) => {
          ev.preventDefault();
          btn.classList.remove("active");
          if (act in this.touch) this.touch[act] = false;
        };
        btn.addEventListener("pointerdown", start);
        btn.addEventListener("pointerup", end);
        btn.addEventListener("pointercancel", end);
      });

      this.els.btnTouchToggle.addEventListener("click", () => {
        this.showTouch = !this.showTouch;
        this.updateTouchVisibility();
      });
      this.els.btnAudio.addEventListener("click", () => this.toggleAudio());
      this.els.btnPause.addEventListener("click", () => {
        if (this.mode === "playing") this.pauseGame();
        else if (this.mode === "paused") this.resumeGame();
      });

      this.els.btnPlayStart.addEventListener("click", () => {
        this.sound.init();
        this.startNight(this.selectedIdx);
      });
      this.els.btnResume.addEventListener("click", () => this.resumeGame());
      this.els.btnRestart.addEventListener("click", () => this.startNight(this.selectedIdx));
      this.els.btnMenu.addEventListener("click", () => this.showMenu());

      this.els.btnNextLevel.addEventListener("click", () => {
        const next = this.selectedIdx + 1;
        if (next < Santa3D.NIGHTS.length) this.startNight(next);
        else this.showMenu();
      });
      this.els.btnRetryLevel.addEventListener("click", () => this.startNight(this.selectedIdx));
      this.els.btnEndMenu.addEventListener("click", () => this.showMenu());
    }

    toggleAudio() {
      this.sound.init();
      this.sound.setMuted(!this.sound.muted);
      this.els.btnAudio.textContent = this.sound.muted ? "🔇" : "🔊";
    }

    updateTouchVisibility() {
      const visible = this.showTouch && this.mode === "playing";
      this.els.touchControls.classList.toggle("hidden", !visible);
      this.els.btnTouchToggle.style.opacity = this.showTouch ? "1" : "0.65";
    }

    renderLevelSelect() {
      this.els.levelGrid.innerHTML = "";
      Santa3D.NIGHTS.forEach((n, idx) => {
        const best = this.save.best[n.id] || { stars: 0, gifts: 0, bestTime: null };
        const tStr = best.bestTime != null ? ` • ⏱ ${formatTime(best.bestTime)}` : "";
        const cleared = best.bestTime != null ? " ✓" : "";
        const card = document.createElement("button");
        card.className = `level-card${idx === this.selectedIdx ? " selected" : ""}`;
        card.innerHTML = `
          <div class="level-card-num">MISSION ${n.id}${cleared}</div>
          <div class="level-card-name">${n.name}</div>
          <div class="level-card-meta">★ ${best.stars}/3 • 🎁 ${best.gifts}/${n.houses.length}${tStr}</div>
        `;
        card.addEventListener("click", () => {
          this.selectedIdx = idx;
          this.renderLevelSelect();
          this.loadNight(idx, true);
        });
        this.els.levelGrid.appendChild(card);
      });
    }

    loadNight(idx, preview = false) {
      const THREE = this.THREE;
      this.selectedIdx = idx;
      this.pulseRings = [];

      const def = Santa3D.NIGHTS[idx];
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(def.skyColor || 0x071024);
      scene.fog = new THREE.FogExp2(def.fogColor || 0x09152b, def.fogDensity || 0.013);

      // Ambient & Moonlight with real-time soft shadows
      const hemi = new THREE.HemisphereLight(0x9bc4ff, 0x26354d, 0.72);
      scene.add(hemi);

      const moonLight = new THREE.DirectionalLight(0xd9ebff, 1.15);
      moonLight.position.set(22, 34, 18);
      moonLight.castShadow = true;
      moonLight.shadow.mapSize.set(2048, 2048);
      moonLight.shadow.camera.near = 2;
      moonLight.shadow.camera.far = 95;
      moonLight.shadow.camera.left = -36;
      moonLight.shadow.camera.right = 36;
      moonLight.shadow.camera.top = 36;
      moonLight.shadow.camera.bottom = -36;
      moonLight.shadow.bias = -0.0005;
      scene.add(moonLight);
      scene.add(moonLight.target);

      const world = Santa3D.buildWorld(scene, idx, this.textures);
      const santa = Santa3D.createSantaMesh();
      santa.root.position.set(world.def.spawn.x, world.def.spawn.y, world.def.spawn.z);
      scene.add(santa.root);

      this.scene = scene;
      this.moonLight = moonLight;
      this.world = world;
      this.santa = santa;

      this.camYaw = 0;
      this.camPitch = 0.36;

      this.player = {
        x: world.def.spawn.x,
        y: world.def.spawn.y,
        z: world.def.spawn.z,
        vx: 0,
        vy: 0,
        vz: 0,
        facingYaw: Math.PI,
        radius: 0.45,
        height: 1.78,
        onGround: true,
        standingBox: null,
        jumpsUsed: 0,
        dashTimer: 0,
        dashCooldown: 0,
        pulseCooldown: 0,
        invuln: 0,
        hp: 3,
        maxHp: 3,
        magic: 100,
        cookieCount: 0,
        starCount: 0,
        deliveredCount: 0,
      };

      this.runTime = 0;
      this.simTime = 0;
      this.els.levelBadge.textContent = `Night ${world.def.id} • ${world.def.name}`;
      if (!preview) this.showToast(`Night ${world.def.id}: Deliver gifts to all ${world.chimneys.length} chimneys!`);
      this.syncHud();
    }

    startNight(idx) {
      this.loadNight(idx, false);
      this.mode = "playing";
      this.els.overlayTitle.classList.add("hidden");
      this.els.overlayPause.classList.add("hidden");
      this.els.overlayEnd.classList.add("hidden");
      this.els.hud.classList.remove("hidden");
      this.updateTouchVisibility();
    }

    pauseGame() {
      if (this.mode !== "playing") return;
      this.mode = "paused";
      this.els.overlayPause.classList.remove("hidden");
      this.updateTouchVisibility();
    }

    resumeGame() {
      if (this.mode !== "paused") return;
      this.mode = "playing";
      this.els.overlayPause.classList.add("hidden");
      this.updateTouchVisibility();
    }

    showMenu() {
      this.mode = "menu";
      this.els.hud.classList.add("hidden");
      this.els.contextPrompt.classList.add("hidden");
      this.els.overlayPause.classList.add("hidden");
      this.els.overlayEnd.classList.add("hidden");
      this.els.overlayTitle.classList.remove("hidden");
      this.updateTouchVisibility();
      this.renderLevelSelect();
    }

    endNight(won) {
      this.mode = "ended";
      this.els.contextPrompt.classList.add("hidden");
      this.updateTouchVisibility();

      const p = this.player;
      const def = this.world.def;
      if (won) {
        this.sound.victory();
        if (def.id >= this.save.unlocked && def.id < Santa3D.NIGHTS.length) {
          this.save.unlocked = def.id + 1;
        }
        const prev = this.save.best[def.id] || { stars: 0, gifts: 0, bestTime: null };
        this.save.best[def.id] = {
          stars: Math.max(prev.stars, p.starCount),
          gifts: Math.max(prev.gifts, p.deliveredCount),
          bestTime: prev.bestTime == null ? this.runTime : Math.min(prev.bestTime, this.runTime),
        };
        this.writeSave();

        const isFinal = def.id === Santa3D.NIGHTS.length;
        this.els.endBadge.textContent = isFinal ? "CHRISTMAS SAVED" : "VILLAGE COMPLETE";
        this.els.endTitle.textContent = isFinal ? "Merry Christmas! Dawn Arrives" : `${def.name} Complete!`;
        this.els.endDesc.textContent = isFinal
          ? "Every home in the 3D winter realm received its presents in time for Christmas morning!"
          : def.subtitle;
        this.els.btnNextLevel.classList.toggle("hidden", isFinal);
      } else {
        this.sound.gameOver();
        this.els.endBadge.textContent = "SLEIGH GROUNDED";
        this.els.endTitle.textContent = "Winter Storm Prevails";
        this.els.endDesc.textContent = "Use Gift Magic (F) to freeze snowmen and collect cookies to keep Santa warm!";
        this.els.btnNextLevel.classList.add("hidden");
      }

      this.els.endStats.innerHTML = `
        <div class="end-stat-box"><div class="end-stat-val">🍪 ${p.cookieCount}</div><div class="end-stat-lbl">Cookies</div></div>
        <div class="end-stat-box"><div class="end-stat-val">★ ${p.starCount}/3</div><div class="end-stat-lbl">Stars</div></div>
        <div class="end-stat-box"><div class="end-stat-val">🎁 ${p.deliveredCount}/${this.world.chimneys.length}</div><div class="end-stat-lbl">Chimneys</div></div>
        <div class="end-stat-box"><div class="end-stat-val">⏱ ${formatTime(this.runTime)}</div><div class="end-stat-lbl">Time</div></div>
      `;
      this.els.overlayEnd.classList.remove("hidden");
    }

    showToast(text) {
      this.els.toast.textContent = text;
      this.els.toast.classList.remove("hidden");
      this.toastTimer = 2.8;
    }

    spawnPulseRing(x, y, z) {
      const THREE = this.THREE;
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffd859,
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(new THREE.RingGeometry(0.4, 0.9, 28), mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(x, y + 0.35, z);
      this.scene.add(mesh);
      this.pulseRings.push({ mesh, mat, life: 0.45, maxLife: 0.45 });
    }

    deliverChimney(ch) {
      if (ch.delivered) return;
      ch.delivered = true;
      ch.beacon.visible = false;
      ch.giftBox.visible = true;

      const p = this.player;
      p.deliveredCount++;
      p.cookieCount += 3;
      p.magic = Math.min(100, p.magic + 30);
      if (p.hp < p.maxHp) p.hp++;

      this.sound.deliver();
      const total = this.world.chimneys.length;
      if (p.deliveredCount >= total) {
        this.world.sleigh.unlocked = true;
        this.world.sleigh.ringMat.color.setHex(0xffd859);
        this.world.sleigh.light.color.setHex(0xffd859);
        this.showToast("All gifts delivered! Return to your golden Sleigh!");
      } else {
        this.showToast(`🎁 Gift Delivered! (${p.deliveredCount}/${total})`);
      }
    }

    loop(ts) {
      if (!this.lastTime) this.lastTime = ts;
      const dt = Math.min(0.04, (ts - this.lastTime) / 1000);
      this.lastTime = ts;

      if (this.mode === "playing") {
        this.update(dt);
      } else {
        this.simTime += dt;
        // Cinematic slow orbit around village on menu/end
        this.camYaw += dt * 0.14;
        this.updateWorldAnimations(dt);
        this.updateCamera();
      }

      this.renderer.render(this.scene, this.camera);
      this.jumpQueued = false;
      this.dashQueued = false;
      this.giftQueued = false;
      requestAnimationFrame((t) => this.loop(t));
    }

    update(dt) {
      this.simTime += dt;
      this.runTime += dt;
      if (this.toastTimer > 0) {
        this.toastTimer -= dt;
        if (this.toastTimer <= 0) this.els.toast.classList.add("hidden");
      }

      this.updatePlayer(dt);
      this.updateWorldAnimations(dt);
      this.updateSnowmen(dt);
      this.updatePulseRings(dt);
      this.updateCamera();
      this.syncHud();
    }

    updatePlayer(dt) {
      const p = this.player;

      // Carry Santa along if standing on a moving platform
      if (p.onGround && p.standingBox && p.standingBox.kind === "moving") {
        p.x += p.standingBox.dx || 0;
        p.y += p.standingBox.dy || 0;
        p.z += p.standingBox.dz || 0;
      }

      // Keyboard camera rotation (Q / E)
      if (this.keys["KeyQ"]) this.camYaw += 2.0 * dt;
      if (this.keys["KeyE"]) this.camYaw -= 2.0 * dt;

      p.dashCooldown = Math.max(0, p.dashCooldown - dt);
      p.pulseCooldown = Math.max(0, p.pulseCooldown - dt);
      p.invuln = Math.max(0, p.invuln - dt);

      // Gentle Magic drain
      p.magic = Math.max(0, p.magic - 1.0 * dt);
      if (p.magic <= 0) {
        this.damagePlayer(1);
        p.magic = 65;
      }

      const fwd = (this.keys["KeyW"] || this.keys["ArrowUp"] || this.touch.forward ? 1 : 0) -
                  (this.keys["KeyS"] || this.keys["ArrowDown"] || this.touch.backward ? 1 : 0);
      const strafe = (this.keys["KeyD"] || this.keys["ArrowRight"] || this.touch.right ? 1 : 0) -
                     (this.keys["KeyA"] || this.keys["ArrowLeft"] || this.touch.left ? 1 : 0);

      // Move direction relative to camera yaw
      const sinY = Math.sin(this.camYaw);
      const cosY = Math.cos(this.camYaw);
      let mx = -sinY * fwd + cosY * strafe;
      let mz = -cosY * fwd - sinY * strafe;
      const mLen = Math.hypot(mx, mz);
      if (mLen > 0.01) {
        mx /= mLen;
        mz /= mLen;
        p.facingYaw = Math.atan2(mx, mz);
      }

      // Dash
      if (this.dashQueued && p.dashCooldown <= 0 && p.dashTimer <= 0) {
        p.dashTimer = 0.18;
        p.dashCooldown = 0.7;
        const dx = mLen > 0.01 ? mx : Math.sin(p.facingYaw);
        const dz = mLen > 0.01 ? mz : Math.cos(p.facingYaw);
        p.vx = dx * 18;
        p.vz = dz * 18;
        p.vy = Math.max(p.vy, 1.5);
        this.sound.dash();
      }

      if (p.dashTimer > 0) {
        p.dashTimer -= dt;
      } else {
        const speed = 8.4;
        p.vx = mx * speed;
        p.vz = mz * speed;

        if (this.jumpQueued && (p.onGround || p.jumpsUsed < 2)) {
          p.vy = p.onGround ? 11.4 : 10.2;
          p.jumpsUsed = p.onGround ? 1 : p.jumpsUsed + 1;
          p.onGround = false;
          if (p.jumpsUsed === 1) this.sound.jump();
          else this.sound.doubleJump();
        }
        p.vy -= 28 * dt;
      }

      // Gift Magic Pulse & Chimney Drop
      if (this.giftQueued && p.pulseCooldown <= 0) {
        p.pulseCooldown = 0.65;
        this.sound.pulse();
        this.spawnPulseRing(p.x, p.y, p.z);

        // Freeze nearby snowmen
        for (const sm of this.world.snowmen) {
          if (!sm.alive) continue;
          if (Math.hypot(sm.x - p.x, sm.z - p.z) < 6.5) {
            sm.stunTimer = 4.2;
          }
        }
        // Drop gift in nearby chimney
        for (const ch of this.world.chimneys) {
          if (!ch.delivered && Math.hypot(ch.x - p.x, ch.z - p.z) < 4.5 && Math.abs(ch.y - p.y) < 3.5) {
            this.deliverChimney(ch);
          }
        }
      }

      // Resolve Y movement against ground & house/bridge colliders
      const prevY = p.y;
      p.y += p.vy * dt;
      p.onGround = false;
      p.standingBox = null;

      if (p.y <= 0) {
        p.y = 0;
        p.vy = 0;
        p.onGround = true;
        p.jumpsUsed = 0;
      }

      for (const box of this.world.colliders) {
        if (
          p.x + p.radius > box.minX &&
          p.x - p.radius < box.maxX &&
          p.z + p.radius > box.minZ &&
          p.z - p.radius < box.maxZ
        ) {
          if (p.vy <= 0 && prevY >= box.maxY - 0.4 && p.y <= box.maxY) {
            p.y = box.maxY;
            p.vy = 0;
            p.onGround = true;
            p.standingBox = box;
            p.jumpsUsed = 0;
          } else if (p.vy > 0 && prevY + p.height <= box.minY + 0.3 && p.y + p.height > box.minY) {
            p.y = box.minY - p.height;
            p.vy = 0;
          }
        }
      }

      // Resolve X & Z with smooth push-out
      p.x = clamp(p.x + p.vx * dt, -46, 46);
      p.z = clamp(p.z + p.vz * dt, -46, 46);
      for (const box of this.world.colliders) {
        if (p.y + 0.45 >= box.maxY || p.y + p.height <= box.minY) continue;
        if (
          p.x + p.radius > box.minX &&
          p.x - p.radius < box.maxX &&
          p.z + p.radius > box.minZ &&
          p.z - p.radius < box.maxZ
        ) {
          const penLeft = p.x + p.radius - box.minX;
          const penRight = box.maxX - (p.x - p.radius);
          const penFront = p.z + p.radius - box.minZ;
          const penBack = box.maxZ - (p.z - p.radius);
          const minPen = Math.min(penLeft, penRight, penFront, penBack);
          if (minPen === penLeft) p.x = box.minX - p.radius;
          else if (minPen === penRight) p.x = box.maxX + p.radius;
          else if (minPen === penFront) p.z = box.minZ - p.radius;
          else p.z = box.maxZ + p.radius;
        }
      }

      // Bounce Drums
      for (const d of this.world.bounceDrums) {
        if (Math.hypot(p.x - d.x, p.z - d.z) < d.radius && Math.abs(p.y - d.y) < 1.1 && p.vy <= 1) {
          p.vy = d.power;
          p.onGround = false;
          p.jumpsUsed = 1;
          this.sound.bounce();
        }
      }

      // Cookies
      for (const c of this.world.cookies) {
        if (c.collected) continue;
        if (Math.hypot(p.x - c.x, p.z - c.z) < 1.2 && Math.abs(p.y + 0.9 - c.y) < 1.3) {
          c.collected = true;
          c.mesh.visible = false;
          p.cookieCount++;
          p.magic = Math.min(100, p.magic + 20);
          this.sound.cookie();
        }
      }

      // Golden Stars
      for (const s of this.world.stars) {
        if (s.collected) continue;
        if (Math.hypot(p.x - s.x, p.z - s.z) < 1.35 && Math.abs(p.y + 0.9 - s.y) < 1.5) {
          s.collected = true;
          s.mesh.visible = false;
          p.starCount++;
          p.magic = Math.min(100, p.magic + 25);
          this.sound.star();
          this.showToast(`★ Golden Star Collected! (${p.starCount}/3)`);
        }
      }

      // Chimney Proximity Prompt + Auto-deliver if standing right on chimney rim
      let nearUndelivered = false;
      for (const ch of this.world.chimneys) {
        if (ch.delivered) continue;
        const d = Math.hypot(ch.x - p.x, ch.z - p.z);
        if (d < 4.5 && Math.abs(ch.y - p.y) < 3.2) {
          nearUndelivered = true;
          if (d < 1.8 && Math.abs(ch.y - p.y) < 1.8) {
            this.deliverChimney(ch);
          }
        }
      }
      this.els.contextPrompt.classList.toggle("hidden", !nearUndelivered);

      // Sleigh Goal
      const sleighDist = Math.hypot(p.x - this.world.sleigh.x, p.z - this.world.sleigh.z);
      if (sleighDist < 3.2 && p.y < 2.2) {
        if (this.world.sleigh.unlocked) {
          this.endNight(true);
        } else if (this.toastTimer <= 0) {
          const left = this.world.chimneys.length - p.deliveredCount;
          this.showToast(`Deliver ${left} more gift${left > 1 ? "s" : ""} before takeoff!`);
        }
      }

      // Update Santa 3D Mesh + Limb Animation
      this.santa.root.position.set(p.x, p.y, p.z);
      this.santa.root.rotation.y = p.facingYaw;
      if (p.invuln > 0) {
        this.santa.root.visible = Math.floor(this.simTime * 18) % 2 === 0;
      } else {
        this.santa.root.visible = true;
      }

      const moving = Math.hypot(p.vx, p.vz) > 0.5;
      const swing = moving && p.onGround ? Math.sin(this.simTime * 12) * 0.65 : 0;
      this.santa.leftLeg.rotation.x = swing;
      this.santa.rightLeg.rotation.x = -swing;
      this.santa.leftArm.rotation.x = -swing * 0.8;
      this.santa.rightArm.rotation.x = swing * 0.8;
      this.santa.pom.position.x = Math.sin(this.simTime * 8) * 0.04;

      // Keep shadow camera centered near Santa
      this.moonLight.position.set(p.x + 22, 34, p.z + 18);
      this.moonLight.target.position.set(p.x, 0, p.z);
      this.moonLight.target.updateMatrixWorld();
    }

    updateSnowmen(dt) {
      const p = this.player;
      for (const sm of this.world.snowmen) {
        if (!sm.alive) continue;
        if (sm.stunTimer > 0) {
          sm.stunTimer -= dt;
          sm.mesh.rotation.y += dt * 6;
        } else {
          sm.phase += dt * (sm.speed / sm.range);
          const offset = Math.sin(sm.phase) * sm.range;
          if (sm.axis === "x") sm.x = sm.baseX + offset;
          else sm.z = sm.baseZ + offset;
          sm.mesh.position.set(sm.x, 0, sm.z);
        }

        const dist = Math.hypot(p.x - sm.x, p.z - sm.z);
        if (dist < sm.radius + p.radius && p.y < sm.height) {
          const isStomp = p.vy < -1 && p.y > sm.height * 0.55;
          if (isStomp || sm.stunTimer > 0) {
            sm.alive = false;
            sm.mesh.visible = false;
            p.vy = 9.5;
            p.jumpsUsed = 1;
            this.sound.stomp();
          } else {
            this.damagePlayer(1);
            p.vy = 6.5;
          }
        }
      }
    }

    damagePlayer(amt) {
      const p = this.player;
      if (p.invuln > 0 || this.mode !== "playing") return;
      p.hp = Math.max(0, p.hp - amt);
      p.invuln = 1.4;
      this.sound.hurt();
      if (p.hp <= 0) {
        this.syncHud();
        this.endNight(false);
      }
    }

    updatePulseRings(dt) {
      for (let i = this.pulseRings.length - 1; i >= 0; i--) {
        const r = this.pulseRings[i];
        r.life -= dt;
        const prog = 1 - r.life / r.maxLife;
        const s = 1 + prog * 7.5;
        r.mesh.scale.set(s, s, 1);
        r.mat.opacity = (1 - prog) * 0.85;
        if (r.life <= 0) {
          this.scene.remove(r.mesh);
          this.pulseRings.splice(i, 1);
        }
      }
    }

    updateWorldAnimations(dt) {
      const t = this.simTime;
      for (const c of this.world.cookies) {
        if (!c.collected) {
          c.mesh.rotation.y += dt * 2.4;
          c.mesh.position.y = c.y + Math.sin(t * 3 + c.x) * 0.18;
        }
      }
      for (const s of this.world.stars) {
        if (!s.collected) {
          s.mesh.rotation.y += dt * 2.0;
          s.mesh.position.y = s.y + Math.sin(t * 2.5 + s.z) * 0.22;
        }
      }
      for (const ch of this.world.chimneys) {
        if (!ch.delivered) {
          ch.beacon.material.opacity = 0.16 + 0.1 * Math.sin(t * 3 + ch.x);
        }
      }
      this.world.sleigh.ring.rotation.z += dt * 0.8;

      // Rotating lighthouse beacons & moving platforms
      for (const rot of this.world.rotators || []) {
        rot.rotation.y += dt * 0.9;
      }
      for (const mp of this.world.movingPlatforms || []) {
        const wave = (Math.sin(t * mp.speed) + 1) * 0.5;
        const nx = mp.baseX + mp.dx * wave;
        const ny = mp.baseY + mp.dy * wave;
        const nz = mp.baseZ + mp.dz * wave;
        mp.box.dx = nx - mp.mesh.position.x;
        mp.box.dy = ny - mp.mesh.position.y;
        mp.box.dz = nz - mp.mesh.position.z;
        mp.mesh.position.set(nx, ny, nz);
        mp.box.minX = nx - mp.w / 2;
        mp.box.maxX = nx + mp.w / 2;
        mp.box.minY = ny - 0.18;
        mp.box.maxY = ny + 0.18;
        mp.box.minZ = nz - mp.d / 2;
        mp.box.maxZ = nz + mp.d / 2;
      }

      // Snowfall motion
      const pos = this.world.snowPoints.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        let y = pos.getY(i) - dt * 3.2;
        let x = pos.getX(i) + Math.sin(t + i) * dt * 0.45;
        if (y < 0) y = 26;
        pos.setXY(i, x, y);
      }
      pos.needsUpdate = true;
    }

    updateCamera() {
      const p = this.player;
      const dist = 9.8;
      const cx = p.x + Math.sin(this.camYaw) * Math.cos(this.camPitch) * dist;
      const cy = Math.max(1.2, p.y + 1.5 + Math.sin(this.camPitch) * dist);
      const cz = p.z + Math.cos(this.camYaw) * Math.cos(this.camPitch) * dist;

      this.camera.position.lerp(new this.THREE.Vector3(cx, cy, cz), 0.18);
      this.camera.lookAt(p.x, p.y + 1.35, p.z);
    }

    syncHud() {
      const p = this.player;
      let hearts = "";
      for (let i = 0; i < p.maxHp; i++) {
        hearts += `<span class="heart-icon ${i < p.hp ? "full" : "empty"}">♥</span>`;
      }
      this.els.hearts.innerHTML = hearts;
      this.els.cookies.textContent = String(p.cookieCount);
      this.els.stars.textContent = `${p.starCount}/3`;
      this.els.gifts.textContent = `${p.deliveredCount}/${this.world.chimneys.length}`;
      this.els.lightFill.style.width = `${Math.round(p.magic)}%`;
      this.els.timer.textContent = formatTime(this.runTime);
    }
  }

  global.addEventListener("DOMContentLoaded", () => {
    Santa3D.instance = new Game3D();
  });
})(window);
