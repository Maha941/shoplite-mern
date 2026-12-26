import { addToStylingBag, readBag, showBagToast } from '../utils/stylingBag';

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const wrapN = (v, n) => ((v % n) + n) % n;

export function defineRunwayElement() {
  if (customElements.get('runway-section')) return;

  class RunwaySection extends HTMLElement {
    connectedCallback() {
      if (this._booted) return;
      this._booted = true;

      this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.stage = this.querySelector('[data-rw-stage]');
      this.actorsEl = this.querySelector('[data-rw-actors]');
      this.heroesEl = this.querySelector('[data-rw-heroes]');
      this.cursorEl = this.querySelector('[data-rw-cursor]');
      this.liveEl = this.querySelector('[data-rw-live]');
      this.piecesEl = this.querySelector('[data-rw-pieces]');
      this.autoBtn = this.querySelector('[data-rw-auto]');
      this.lbEl = this.querySelector('[data-rw-lb]');
      this.lbStage = this.querySelector('[data-rw-lb-stage]');
      this.lbKicker = this.querySelector('[data-rw-lb-kicker]');
      this.lbName = this.querySelector('[data-rw-lb-name]');
      this.lbClose = this.querySelector('[data-rw-zoom-close]');
      this.panelEl = this.querySelector('.rw__panel');
      this.ticks = Array.from(this.querySelectorAll('[data-rw-tick]'));
      this.heroes = Array.from(this.querySelectorAll('[data-rw-hero]'));
      this.panels = Array.from(this.querySelectorAll('[data-rw-panel]'));

      this.n = this.heroes.length;
      if (!this.stage || !this.n) return;

      this.speed = Math.max(1500, Number(this.dataset.speed) || 5000);
      this.autoCfg = this.dataset.autoplay === 'true';
      this.useBlur = this.dataset.blur !== 'false';
      this.msgChoose = this.dataset.msgChoose || 'Pick a size for: [items]';
      this.msgError = this.dataset.msgError || 'Couldn’t add to bag. Please try again.';
      this.msgSoldout = this.dataset.msgSoldout || 'Sold out';
      this.mHeightVh = clamp(Number(this.dataset.mheightVh) || 109, 50, 120);

      // Build N = 12 bodies (6 originals + 6 clones)
      const origBodies = Array.from(this.actorsEl.querySelectorAll('[data-rw-model]'));
      this.bodies = [];
      const copies = Math.ceil(8 / this.n);
      for (let c = 0; c < copies; c++) {
        origBodies.forEach((orig, idx) => {
          const el = c === 0 ? orig : orig.cloneNode(true);
          if (c > 0) {
            el.setAttribute('data-rw-clone', '');
            el.querySelectorAll('img[data-model-image]').forEach((img) => {
              img.setAttribute('loading', 'lazy');
            });
            this.actorsEl.appendChild(el);
          }
          const a = c * this.n + idx;
          this.bodies.push({
            el,
            a,
            look: idx,
            w: 280,
            hit: el.querySelector('.rw__hit'),
            x: a,
            g: a,
            vel: 0,
            trip: false,
            from: a,
            goal: a,
            blur: -1,
          });
        });
      }
      this.N = this.bodies.length;

      // State
      this.K = 95;
      this.C = 2 * Math.sqrt(this.K);
      this.index = 0;
      this.target = 0;
      const startOff = this.reduced ? 0 : 1.15;
      this.cur = -startOff;
      this.vel = 0;
      this.bodies.forEach((b) => {
        b.x = b.a + startOff;
        b.g = b.a + startOff;
      });
      this.still = false;
      this.playing = false;
      this.engaged = false;
      this.panelHover = false;
      this.zoomed = false;
      this.dragging = false;
      this.visible = true;
      this.W = 800;
      this.H = 600;
      this.vh = window.innerHeight;
      this.vw = window.innerWidth;
      this.isPhone = window.innerWidth <= 749;
      this.modelH = 560;
      this.fs = 1.08;
      this.unit = 240;
      this.lastTime = 0;
      this.rafId = 0;
      this.autoTimer = 0;
      this.wheelAcc = 0;
      this.wheelLock = 0;
      this.suppressClickUntil = 0;
      this.sheetHost = null;
      this.openSheetPicker = null;
      this.openSheetCard = null;
      this.openSheetTrigger = null;
      this.lbModel = null;
      this.lbCloseTimer = 0;
      this.cursorRAF = 0;
      this.cursorX = 0;
      this.cursorY = 0;
      this.cursorTX = 0;
      this.cursorTY = 0;

      // Decode all model images (and ensure visible immediately when ready)
      this.querySelectorAll('img[data-model-image]').forEach((img) => {
        img.classList.add('is-decoded');
        this._decodeImg(img);
      });

      // Init intro reveal
      this.classList.add('rw--js');
      if (this.reduced) {
        this.classList.add('is-revealed');
      } else {
        this._revealIO = new IntersectionObserver(
          (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
              requestAnimationFrame(() =>
                requestAnimationFrame(() => this.classList.add('is-revealed'))
              );
              this._revealIO?.disconnect();
            }
          },
          { threshold: 0, rootMargin: '0px 0px -15% 0px' }
        );
        this._revealIO.observe(this);
      }

      // Visibility IO
      this._visIO = new IntersectionObserver(
        (entries) => {
          this.visible = entries.some((e) => e.isIntersecting);
          if (this.visible) this._kick();
        },
        { threshold: 0 }
      );
      this._visIO.observe(this);

      // Feet detection
      this._probeFeet();

      // Custom cursor (desktop hover fine pointer only)
      const fineHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      if (fineHover && this.cursorEl) {
        this.classList.add('rw--cursor');
        this._onCursorMove = (e) => {
          if (e.pointerType !== 'mouse') return;
          const r = this.stage.getBoundingClientRect();
          this.cursorTX = e.clientX - r.left;
          this.cursorTY = e.clientY - r.top;
          if (!this.cursorEl.classList.contains('is-on')) {
            this.cursorX = this.cursorTX;
            this.cursorY = this.cursorTY;
            this.cursorEl.classList.add('is-on');
          }
          const t = e.target;
          const overZoom = !this.dragging && !!t.closest?.('[data-rw-zoom]');
          const overLink =
            !this.dragging && !!(t.closest?.('[data-rw-pin]') || t.closest?.('[data-rw-go]'));
          this.cursorEl.classList.toggle('is-view', overZoom);
          this.cursorEl.classList.toggle('is-link', overLink);
          this._kickCursor();
        };
        this._onCursorLeave = () => {
          this.cursorEl.classList.remove('is-on', 'is-link', 'is-view');
        };
        this.stage.addEventListener('pointermove', this._onCursorMove);
        this.stage.addEventListener('pointerleave', this._onCursorLeave);
      } else if (this.cursorEl) {
        this.cursorEl.remove();
        this.cursorEl = null;
      }

      // Bind listeners
      this._onResize = () => {
        clearTimeout(this._resizeTimer);
        this._resizeTimer = setTimeout(() => this._measure(), 120);
      };
      window.addEventListener('resize', this._onResize);

      this._ro = new ResizeObserver(() => this._measure());
      this._ro.observe(this.stage);

      this._onDocVis = () => {
        if (!document.hidden && this.visible) this._kick();
      };
      document.addEventListener('visibilitychange', this._onDocVis);

      // Click delegation
      this._onClick = (e) => {
        if (Date.now() < this.suppressClickUntil) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }
        this._routeClick(e);
      };
      this.addEventListener('click', this._onClick, true);

      // Changes inside panel
      this._onChange = (e) => {
        if (e.target.closest?.('.rw__picker')) {
          this._engage();
          this._updatePickerState(e.target.closest('.rw__picker'), true);
        }
      };
      this.addEventListener('change', this._onChange);

      // Panel hover pause + hot link
      if (this.panelEl) {
        this._onPanelEnter = (e) => {
          if (e.pointerType === 'mouse') this.panelHover = true;
        };
        this._onPanelLeave = (e) => {
          if (e.pointerType === 'mouse') {
            this.panelHover = false;
            this._restartAuto();
          }
        };
        this._onPanelOver = (e) => {
          if (e.pointerType !== 'mouse') return;
          const card = e.target.closest?.('[data-rw-card]');
          if (card) this._hot(card.dataset.rwCard, false);
        };
        this._onPanelOut = (e) => {
          const card = e.target.closest?.('[data-rw-card]');
          if (card && !card.contains(e.relatedTarget)) this._clearHot();
        };
        this.panelEl.addEventListener('pointerenter', this._onPanelEnter);
        this.panelEl.addEventListener('pointerleave', this._onPanelLeave);
        this.panelEl.addEventListener('pointerover', this._onPanelOver);
        this.panelEl.addEventListener('pointerout', this._onPanelOut);
      }

      // Pointer drag on stage
      this._onPtrDown = (e) => this._ptrDown(e);
      this._onPtrMove = (e) => this._ptrMove(e);
      this._onPtrUp = (e) => this._ptrUp(e);
      this.stage.addEventListener('pointerdown', this._onPtrDown);
      window.addEventListener('pointermove', this._onPtrMove);
      window.addEventListener('pointerup', this._onPtrUp);
      window.addEventListener('pointercancel', this._onPtrUp);

      // Trackpad horizontal wheel
      this._onWheel = (e) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
        e.preventDefault();
        if (Date.now() < this.wheelLock) return;
        this.wheelAcc += e.deltaX;
        if (Math.abs(this.wheelAcc) > 45) {
          if (this.wheelAcc > 0) this.next();
          else this.prev();
          this.wheelAcc = 0;
          this.wheelLock = Date.now() + 520;
        }
      };
      this.stage.addEventListener('wheel', this._onWheel, { passive: false });

      // Keyboard navigation
      this._onKeyDown = (e) => {
        if (e.key === 'Escape') {
          if (this.openSheetPicker) {
            this._closeSheet(true);
            return;
          }
          if (this.zoomed) {
            this._closeZoom();
            return;
          }
        }
        if (e.target === this.stage || this.stage.contains(e.target)) {
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            this.next();
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            this.prev();
          }
        }
      };
      this.addEventListener('keydown', this._onKeyDown);

      // Initialize pickers' variant state
      this.querySelectorAll('.rw__picker').forEach((picker) => {
        this._updatePickerState(picker, false);
      });

      // Keep checkmarks & "Full look in your bag" strictly synced with real cart
      this._onBagSync = () => this._syncAddedStates();
      window.addEventListener('runway:bag-change', this._onBagSync);
      this._syncAddedStates();

      // Measure & initial silent index
      this._measure();
      this._setIndex(0, true);
      if (this.autoCfg && !this.reduced) {
        this.play(true);
      }
      this._kick();
    }

    disconnectedCallback() {
      cancelAnimationFrame(this.rafId);
      cancelAnimationFrame(this.cursorRAF);
      clearTimeout(this.autoTimer);
      clearTimeout(this._resizeTimer);
      clearTimeout(this.lbCloseTimer);
      this._revealIO?.disconnect();
      this._visIO?.disconnect();
      this._ro?.disconnect();
      window.removeEventListener('resize', this._onResize);
      document.removeEventListener('visibilitychange', this._onDocVis);
      window.removeEventListener('pointermove', this._onPtrMove);
      window.removeEventListener('pointerup', this._onPtrUp);
      window.removeEventListener('pointercancel', this._onPtrUp);
      if (this._onBagSync) window.removeEventListener('runway:bag-change', this._onBagSync);
      if (this.openSheetPicker) this._closeSheet(false);
      this.sheetHost?.remove();
      this._booted = false;
    }

    _decodeImg(img) {
      if (!img) return;
      const done = () => img.classList.add('is-decoded');
      if (img.complete && img.naturalWidth > 0) {
        if (typeof img.decode === 'function') {
          img.decode().then(done).catch(done);
        } else {
          done();
        }
        return;
      }
      img.addEventListener(
        'load',
        () => {
          if (typeof img.decode === 'function') {
            img.decode().then(done).catch(done);
          } else {
            done();
          }
        },
        { once: true }
      );
      img.addEventListener('error', done, { once: true });
    }

    _probeFeet() {
      this.heroes.forEach((hero, lookIdx) => {
        const url = hero.dataset.probe;
        if (!url) return;
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          try {
            const w = 48;
            const h = Math.max(1, Math.round((img.naturalHeight / img.naturalWidth) * w));
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, w, h);
            const data = ctx.getImageData(0, 0, w, h).data;
            let lastRow = h - 1;
            outer: for (let y = h - 1; y >= 0; y--) {
              for (let x = 0; x < w; x++) {
                if (data[(y * w + x) * 4 + 3] > 40) {
                  lastRow = y;
                  break outer;
                }
              }
            }
            const foot = clamp((h - 1 - lastRow) / h, 0, 0.4).toFixed(4);
            hero.style.setProperty('--rw-foot', foot);
            this.bodies
              .filter((b) => b.look === lookIdx)
              .forEach((b) => b.el.style.setProperty('--rw-foot', foot));
          } catch {
            // Tainted canvas — keep offset 0
          }
        };
        img.src = url;
      });
    }

    _measure() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (w !== this.vw || Math.abs(h - this.vh) >= 160) {
        this.vw = w;
        this.vh = h;
      }
      const wasPhone = this.isPhone;
      this.isPhone = w <= 749;

      if (wasPhone && !this.isPhone && this.openSheetPicker) {
        this._closeSheet(false);
      }

      if (this.isPhone) {
        const frameH = Math.round(this.vh * (this.mHeightVh / 100));
        this.style.setProperty('--rw-frame-h', `${frameH}px`);
      } else {
        let headerH = 0;
        document
          .querySelectorAll('.shopify-section-group-header-group, #shopify-section-header, #shopify-section-announcement-bar')
          .forEach((el) => {
            if (!el.contains(this) && el.offsetParent !== null) {
              headerH += el.getBoundingClientRect().height;
            }
          });
        const frameH = Math.max(460, Math.round(window.innerHeight - headerH));
        this.style.setProperty('--rw-frame-h', `${frameH}px`);
      }

      const rect = this.stage.getBoundingClientRect();
      this.W = Math.max(100, rect.width);
      this.H = Math.max(180, rect.height);

      if (!this.isPhone) {
        this.fs = 1.08;
        this.modelH = Math.max(200, Math.round((this.H - 34 - 18) / this.fs));
        this.unit = Math.max(120, 0.3 * this.W);
        this.stage.style.setProperty('--rw-hx', `${0.5 * this.W}px`);
        this.stage.style.setProperty('--rw-hy', '34px');
        this.style.setProperty('--rw-ax', '50%');
      } else {
        this.fs = 1;
        this.modelH = Math.max(200, Math.round(this.H - 24 - 18));
        this.unit = Math.max(90, this.W * 0.32 * 1.6);
        this.stage.style.setProperty('--rw-hx', `${0.3 * this.W}px`);
        this.stage.style.setProperty('--rw-hy', '22px');
        this.style.setProperty('--rw-ax', '30%');
      }

      this.stage.style.setProperty('--rw-model-h', `${this.modelH}px`);
      this.stage.style.setProperty('--rw-fs', String(this.fs));

      this.bodies.forEach((b) => {
        b.w = b.el.offsetWidth || Math.round(this.modelH * 0.5625);
      });

      this._renderAll();
      this._kick();
    }

    _kick() {
      if (this.rafId || !this.visible || document.hidden) return;
      this.lastTime = 0;
      this.rafId = requestAnimationFrame((t) => this._tick(t));
    }

    _kickCursor() {
      if (this.cursorRAF || !this.cursorEl) return;
      this.cursorRAF = requestAnimationFrame(() => this._stepCursor());
    }

    _stepCursor() {
      this.cursorRAF = 0;
      if (!this.cursorEl) return;
      const lerp = this.reduced ? 1 : 0.18;
      this.cursorX += (this.cursorTX - this.cursorX) * lerp;
      this.cursorY += (this.cursorTY - this.cursorY) * lerp;
      this.cursorEl.style.transform = `translate3d(${this.cursorX.toFixed(1)}px, ${this.cursorY.toFixed(1)}px, 0)`;
      if (
        Math.abs(this.cursorTX - this.cursorX) > 0.2 ||
        Math.abs(this.cursorTY - this.cursorY) > 0.2
      ) {
        this._kickCursor();
      }
    }

    _setStill(flag) {
      if (this.still === flag) return;
      this.still = flag;
      this.classList.toggle('rw--still', flag);
    }

    _tick(now) {
      this.rafId = 0;
      if (!this.visible || document.hidden) return;

      const dt = this.lastTime ? Math.min(0.034, (now - this.lastTime) / 1000) : 1 / 60;
      this.lastTime = now;

      let settled = true;

      if (!this.isPhone) {
        // Desktop Ring spring
        if (this.reduced) {
          this.cur = this.target;
          this.vel = 0;
        } else {
          const h = dt / 3;
          for (let s = 0; s < 3; s++) {
            const acc = -this.K * (this.cur - this.target) - this.C * this.vel;
            this.vel += acc * h;
            this.cur += this.vel * h;
          }
          if (Math.abs(this.cur - this.target) <= 0.0005 && Math.abs(this.vel) <= 0.0005) {
            this.cur = this.target;
            this.vel = 0;
          } else {
            settled = false;
          }
        }
      } else {
        // Phone Classic staggered springs
        const h = dt / 3;
        this.bodies.forEach((b) => {
          const goal = wrapN(b.a - this.target, this.N);
          if (Math.abs(goal - b.goal) > this.N / 2) {
            b.trip = true;
            b.from = b.x;
          }
          b.goal = goal;

          if (this.reduced) {
            b.x = goal;
            b.g = goal;
            b.vel = 0;
            b.trip = false;
            return;
          }

          const tau = this.dragging
            ? 0.016
            : b.trip
              ? 0.1
              : 0.03 + 0.04 * Math.min(goal, 4);
          b.g += (goal - b.g) * (1 - Math.exp(-dt / tau));

          for (let s = 0; s < 3; s++) {
            const acc = -this.K * (b.x - b.g) - this.C * b.vel;
            b.vel += acc * h;
            b.x += b.vel * h;
          }

          if (b.trip && Math.abs(b.x - goal) < 0.02) b.trip = false;
          if (Math.abs(b.x - goal) <= 0.0006 && Math.abs(b.vel) <= 0.0006) {
            b.x = goal;
            b.g = goal;
            b.vel = 0;
            b.trip = false;
          } else {
            settled = false;
          }
        });
      }

      if (this.dragging) settled = false;

      if (settled && !this.still) {
        this._setStill(true);
      } else if (!settled && this.still) {
        this._setStill(false);
      }

      this._renderAll();

      if (!settled) {
        this._kick();
      }
    }

    _put(b, x, bottom, scale, opacity, blur, z) {
      const half = (b.w * scale) / 2;
      if (x + half < -4 || x - half > this.W + 4) {
        opacity = 0;
      }
      const el = b.el;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${(-bottom).toFixed(1)}px, 0) translateX(-50%) scale(${scale.toFixed(4)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(z);
      el.style.visibility = opacity < 0.01 ? 'hidden' : 'visible';
      el.style.pointerEvents = opacity < 0.5 ? 'none' : 'auto';

      const blurR = this.useBlur ? Math.round(blur * 10) / 10 : 0;
      if (blurR !== b.blur) {
        b.blur = blurR;
        el.style.filter = blurR <= 0.05 ? '' : `blur(${blurR.toFixed(1)}px)`;
      }
    }

    _renderAll() {
      const W = this.W;
      const H = this.H;

      if (!this.isPhone) {
        const cx = 0.5 * W;
        const R = 0.62 * W;
        const P = 1.65 * W;
        const floor = H - 34;
        const horizon = 0.36 * H;
        const step = (2 * Math.PI) / this.N;

        this.bodies.forEach((b) => {
          let phi = wrapN((b.a - this.cur) * step, 2 * Math.PI);
          if (phi > Math.PI) phi -= 2 * Math.PI;
          const zDepth = R * (1 - Math.cos(phi));
          const persp = P / (P + zDepth);
          const sl = Math.abs(phi) / step;
          const scale = persp * (1 + (this.fs - 1) * clamp(1 - sl, 0, 1));
          const x = cx + R * Math.sin(phi) * persp;
          const feet = horizon + (floor - horizon) * persp;
          const bottom = H - feet;
          const blur = sl <= 1 ? 1.8 * sl : Math.min(1.8 + (sl - 1) * 2, 6.5);
          let opacity = clamp((Math.cos(phi) + 0.55) / 0.3, 0, 1);
          const heroImg = this.heroes[b.look]?.querySelector('img[data-model-image]');
          const heroReady = !!(heroImg && heroImg.complete && heroImg.naturalWidth > 0);
          if (this.still && sl < 0.02 && heroReady) opacity = 0;
          const z = Math.round(scale * 1000);
          this._put(b, x, bottom, scale, opacity, blur, z);
        });
      } else {
        const ax = 0.3;
        const ay = 22;
        const sx = 0.32;
        const sy = 22;
        const sr = 0.76;
        const ex = 0.55;
        const d = 4;

        this.bodies.forEach((b) => {
          let k = b.x;
          let e = -1;

          if (b.trip) {
            const denom = Math.max(0.001, Math.abs(b.goal - b.from));
            const u = clamp(Math.abs(b.x - b.from) / denom, 0, 1);
            if (b.goal > b.from) {
              if (u < 0.5) e = 2 * u * 1.4;
              else k = b.goal + 2 * (1 - u);
            } else {
              if (u < 0.5) k = b.from + 2 * u;
              else e = 2 * (1 - u) * 1.4;
            }
          } else if (k < 0) {
            e = Math.min(-k, 1.4);
          }

          if (e >= 0) {
            const x = W * (ax - ex * e);
            const bottom = ay - 22 * e;
            const scale = 1 + 0.14 * e;
            const opacity = Math.max(0, 1 - 1.05 * e);
            const blur = 4 * Math.min(e, 1);
            this._put(b, x, bottom, scale, opacity, blur, 1100);
          } else {
            const x = W * (ax + sx * k);
            const bottom = ay + sy * k;
            const scale = Math.pow(sr, k);
            let opacity = k <= d - 1 ? 1 - 0.13 * k : Math.max(0, 0.61 * (4 - k));
            const heroImg = this.heroes[b.look]?.querySelector('img[data-model-image]');
            const heroReady = !!(heroImg && heroImg.complete && heroImg.naturalWidth > 0);
            if (this.still && Math.abs(k) < 0.02 && heroReady) opacity = 0;
            const blur = Math.min(0.9 * k, 3.2);
            const z = 1000 - Math.round(10 * k);
            this._put(b, x, bottom, scale, opacity, blur, z);
          }
        });
      }
    }

    _rankOf(b) {
      if (!this.isPhone) {
        let k = wrapN(b.a - Math.round(this.target), this.N);
        if (k > this.N / 2) k -= this.N;
        return k;
      }
      return wrapN(b.a - Math.round(this.target), this.N);
    }

    next() {
      this.moveTo(Math.round(this.target) + 1);
    }

    prev() {
      this.moveTo(Math.round(this.target) - 1);
    }

    go(i) {
      let d = wrapN(i - this.index, this.n);
      if (d > this.n / 2) d -= this.n;
      this.moveTo(Math.round(this.target) + d);
    }

    moveTo(T) {
      this.target = T;
      this._setStill(false);
      this._setIndex(wrapN(T, this.n), false);
      this._kick();
    }

    _setIndex(i, silent) {
      const prevIdx = this.index;
      this.index = i;
      this._kick();

      // Update body hit a11y
      this.bodies.forEach((b) => {
        const k = this._rankOf(b);
        const reachable = !this.isPhone ? k !== 0 && Math.abs(k) <= 2 : k !== 0 && k <= 3;
        if (b.hit) b.hit.tabIndex = reachable ? 0 : -1;
        b.el.setAttribute('aria-hidden', reachable ? 'false' : 'true');
      });

      if (!silent && prevIdx === i) {
        this._restartAuto();
        return;
      }

      if (!silent) {
        if (this.zoomed) this._closeZoom();
        if (this.openSheetPicker) this._closeSheet(false);
      }

      this.style.setProperty('--rw-progress', ((i + 1) / this.n).toFixed(3));

      // Heroes
      this.heroes.forEach((h, idx) => {
        const on = idx === i;
        h.classList.toggle('is-on', on);
        h.classList.toggle('was', !on && idx === prevIdx);
        h.setAttribute('aria-hidden', on ? 'false' : 'true');
        const zBtn = h.querySelector('[data-rw-zoom]');
        if (zBtn) zBtn.tabIndex = on ? 0 : -1;
      });

      // Light sweep
      if (!silent && !this.reduced) {
        this.stage.classList.remove('is-sweep');
        void this.stage.offsetWidth;
        this.stage.classList.add('is-sweep');
      }

      // Live announcement
      if (!silent && this.liveEl && this.heroes[i]) {
        this.liveEl.textContent = this.heroes[i].dataset.label || `Look ${i + 1}`;
      }

      // Ticks
      this.ticks.forEach((t, idx) => {
        t.setAttribute('aria-current', idx === i ? 'true' : 'false');
        t.classList.toggle('is-past', idx < i);
      });

      // Panels
      this.panels.forEach((p, idx) => {
        const active = idx === i;
        p.hidden = !active;
        if (!silent) p.classList.remove('is-in');
      });

      const activePanel = this.panels[i];
      if (activePanel) {
        if (!silent) {
          void activePanel.offsetWidth;
          activePanel.classList.add('is-in');
        }
        const tpl = activePanel.querySelector('template[data-rw-pieces-text]');
        if (this.piecesEl && tpl) {
          this.piecesEl.textContent = tpl.content.textContent || '3 pieces';
          if (!silent) {
            this.piecesEl.classList.remove('is-swap');
            void this.piecesEl.offsetWidth;
            this.piecesEl.classList.add('is-swap');
          }
        }
      }

      this._clearHot();
      this._restartAuto();
    }

    play(flag) {
      this.playing = flag;
      this.classList.toggle('is-playing', flag);
      if (this.autoBtn) {
        this.autoBtn.classList.toggle('is-playing', flag);
        this.autoBtn.setAttribute('aria-pressed', flag ? 'true' : 'false');
      }
      this._restartAuto();
    }

    _restartAuto() {
      clearTimeout(this.autoTimer);
      this.ticks.forEach((t) => t.classList.remove('is-run'));
      if (!this.playing) return;
      const tick = this.ticks[this.index];
      if (tick) {
        void tick.offsetWidth;
        tick.classList.add('is-run');
      }
      this.autoTimer = setTimeout(() => {
        if (
          this.playing &&
          this.visible &&
          !this.dragging &&
          !document.hidden &&
          !this.panelHover &&
          !this.zoomed &&
          !this.engaged
        ) {
          this.next();
        } else {
          this._restartAuto();
        }
      }, this.speed);
    }

    _engage() {
      if (this.engaged) return;
      this.engaged = true;
      if (this.playing) this.play(false);
    }

    /* DRAG / SWIPE */
    _ptrDown(e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (e.target.closest?.('[data-rw-pin]')) return;
      this._drag = {
        id: e.pointerId,
        x0: e.clientX,
        y0: e.clientY,
        t0: this.target,
        samples: [{ x: e.clientX, time: performance.now() }],
        active: false,
        aborted: false,
      };
    }

    _ptrMove(e) {
      const d = this._drag;
      if (!d || d.id !== e.pointerId || d.aborted) return;
      if (e.pointerType === 'mouse' && e.buttons === 0) {
        this._ptrUp(e);
        return;
      }
      const dx = e.clientX - d.x0;
      const dy = e.clientY - d.y0;
      if (!d.active) {
        if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) {
          d.aborted = true;
          return;
        }
        if (Math.abs(dx) > 8 && Math.abs(dx) > 1.2 * Math.abs(dy)) {
          d.active = true;
          this.dragging = true;
          this.classList.add('is-dragging');
          this._setStill(false);
          try {
            this.stage.setPointerCapture(e.pointerId);
          } catch {}
        } else {
          return;
        }
      }
      d.samples.push({ x: e.clientX, time: performance.now() });
      if (d.samples.length > 6) d.samples.shift();
      this.target = d.t0 - dx / this.unit;
      this._kick();
    }

    _ptrUp(e) {
      const d = this._drag;
      if (!d || d.id !== e.pointerId) return;
      this._drag = null;
      if (!d.active) return;

      this.dragging = false;
      this.classList.remove('is-dragging');
      this.suppressClickUntil = Date.now() + 60;

      const dx = e.clientX - d.x0;
      const first = d.samples[0];
      const last = d.samples[d.samples.length - 1];
      const dt = Math.max(1, last.time - first.time);
      const vx = (last.x - first.x) / dt;
      const from = Math.round(d.t0);

      if (this.isPhone) {
        if (Math.abs(dx) > 30 || Math.abs(vx) > 0.3) {
          this.moveTo(from + (dx > 0 ? -1 : 1));
        } else {
          this.moveTo(from);
        }
      } else {
        let i = Math.round(this.target - (vx * 160) / this.unit);
        if (i === from && Math.abs(vx) > 0.3) {
          i = from + (vx > 0 ? -1 : 1);
        }
        i = clamp(i, from - 2, from + 2);
        this.moveTo(i);
      }
    }

    /* HOT LINKING */
    _clearHot() {
      this.querySelectorAll('.is-hot').forEach((el) => el.classList.remove('is-hot'));
    }

    _hot(n, scroll) {
      this._clearHot();
      const scope = this.zoomed && this.lbModel ? this.lbModel : this.heroes[this.index];
      const pin = scope?.querySelector(`[data-rw-pin="${n}"]`);
      const panel = this.panels[this.index];
      const card = panel?.querySelector(`[data-rw-card="${n}"]`);
      pin?.classList.add('is-hot');
      card?.classList.add('is-hot');
      if (scroll && card) {
        this._revealCard(card);
      }
    }

    _revealCard(card) {
      const list = card.closest('.rw__items');
      const behavior = this.reduced ? 'auto' : 'smooth';
      if (!list) return;
      if (list.scrollWidth > list.clientWidth + 4) {
        const left =
          card.getBoundingClientRect().left - list.getBoundingClientRect().left + list.scrollLeft - 20;
        list.scrollTo({ left, behavior });
      } else if (list.scrollHeight > list.clientHeight + 4) {
        list.scrollTo({ top: Math.max(0, card.offsetTop - list.offsetTop - 12), behavior });
      } else {
        const r = card.getBoundingClientRect();
        if (r.top < 0 || r.bottom > window.innerHeight - 140) {
          window.scrollBy({ top: r.top - 0.3 * window.innerHeight, behavior });
        }
      }
    }

    /* CLICK ROUTER */
    _routeClick(e) {
      const t = e.target;
      if (t.closest?.('[data-rw-pick-close]')) {
        this._closeSheet(true);
        return;
      }
      if (t.closest?.('[data-rw-zoom-close]')) {
        this._closeZoom();
        return;
      }
      if (this.zoomed && (t === this.lbEl || t === this.lbStage)) {
        this._closeZoom();
        return;
      }
      if (t.closest?.('[data-rw-zoom]')) {
        this._openZoom();
        return;
      }
      if (t.closest?.('[data-rw-next]')) {
        this.next();
        return;
      }
      if (t.closest?.('[data-rw-prev]')) {
        this.prev();
        return;
      }
      const tick = t.closest?.('[data-rw-tick]');
      if (tick) {
        this.go(Number(tick.dataset.rwTick));
        return;
      }
      if (t.closest?.('[data-rw-auto]')) {
        if (!this.playing) this.engaged = false;
        this.play(!this.playing);
        return;
      }
      const pin = t.closest?.('[data-rw-pin]');
      if (pin) {
        this._engage();
        this._hot(pin.dataset.rwPin, true);
        return;
      }
      const goBtn = t.closest?.('[data-rw-go]');
      if (goBtn) {
        const modelEl = goBtn.closest('[data-rw-model]');
        const body = this.bodies.find((b) => b.el === modelEl);
        if (body) {
          const k = this._rankOf(body);
          if (k === 0) this._openZoom();
          else if (Math.abs(k) < 6) this.moveTo(Math.round(this.target) + k);
        }
        return;
      }
      const confirmBtn = t.closest?.('[data-rw-confirm]');
      if (confirmBtn) {
        this._engage();
        this._handleConfirm(confirmBtn);
        return;
      }
      const addBtn = t.closest?.('[data-rw-add]');
      if (addBtn) {
        this._engage();
        this._togglePicker(addBtn);
        return;
      }
      const allBtn = t.closest?.('[data-rw-all]');
      if (allBtn) {
        this._engage();
        this._handleAddAll(allBtn);
      }
    }

    /* PICKERS & SHEET */
    _togglePicker(btn) {
      const card = btn.closest('[data-rw-card]');
      if (!card || card.classList.contains('is-added')) return;
      const pickerId = btn.getAttribute('aria-controls');
      const picker =
        card.querySelector('[data-rw-picker]') || (pickerId && document.getElementById(pickerId));
      if (!picker) return;

      if (this.isPhone) {
        if (this.openSheetPicker === picker) {
          this._closeSheet(true);
        } else {
          this._openSheet(picker, card, btn);
        }
        return;
      }

      const willOpen = picker.hidden;
      picker.hidden = !willOpen;
      card.classList.toggle('is-picking', willOpen);
      btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      if (willOpen) {
        this._revealCard(card);
        const checked = picker.querySelector('input[type="radio"]:checked');
        checked?.focus({ preventScroll: true });
      }
    }

    _ensureSheetHost() {
      if (this.sheetHost) return this.sheetHost;
      const host = document.createElement('div');
      host.className = 'rw-sheet-host';
      const scrim = document.createElement('button');
      scrim.type = 'button';
      scrim.className = 'rw__pick-scrim';
      scrim.setAttribute('data-rw-pick-close', '');
      scrim.tabIndex = -1;
      scrim.setAttribute('aria-hidden', 'true');
      host.appendChild(scrim);

      const cs = getComputedStyle(this);
      [
        '--rw-panel',
        '--rw-text',
        '--rw-muted',
        '--rw-line',
        '--rw-accent',
        '--rw-on-accent',
        '--rw-btn-bg',
        '--rw-btn-fg',
        '--rw-btn-radius',
        '--rw-pill-radius',
        '--rw-bar-r',
        '--rw-thumb-radius',
        '--rw-pt-size',
        '--rw-price',
        '--rw-opt',
        '--rw-ease',
        '--rw-ease-sheet',
        '--rw-ease-spring',
      ].forEach((tok) => host.style.setProperty(tok, cs.getPropertyValue(tok)));
      host.style.fontFamily = cs.fontFamily;
      host.style.color = cs.color;

      host.addEventListener('click', (e) => this._routeClick(e));
      host.addEventListener('change', (e) => {
        if (e.target.closest?.('.rw__picker')) {
          this._engage();
          this._updatePickerState(e.target.closest('.rw__picker'), true);
        }
      });
      host.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') this._closeSheet(true);
      });

      document.body.appendChild(host);
      this.sheetHost = host;
      return host;
    }

    _openSheet(picker, card, btn) {
      if (this.openSheetPicker) this._closeSheet(false);
      const host = this._ensureSheetHost();
      this.openSheetPicker = picker;
      this.openSheetCard = card;
      this.openSheetTrigger = btn;
      picker.hidden = false;
      host.appendChild(picker);
      host.classList.add('is-open');
      this.classList.add('rw--picking');
      card.classList.add('is-picking');
      btn.setAttribute('aria-expanded', 'true');
      const checked = picker.querySelector('input[type="radio"]:checked');
      checked?.focus({ preventScroll: true });
    }

    _closeSheet(returnFocus) {
      if (!this.openSheetPicker) return;
      const picker = this.openSheetPicker;
      const card = this.openSheetCard;
      const btn = this.openSheetTrigger;
      picker.hidden = true;
      card?.appendChild(picker);
      card?.classList.remove('is-picking');
      btn?.setAttribute('aria-expanded', 'false');
      this.sheetHost?.classList.remove('is-open');
      this.classList.remove('rw--picking');
      this.openSheetPicker = null;
      this.openSheetCard = null;
      this.openSheetTrigger = null;
      if (returnFocus) btn?.focus({ preventScroll: true });
    }

    _updatePickerState(picker, markTouched) {
      const jsonEl = picker.querySelector('script[data-rw-variants]');
      if (!jsonEl) return;
      let variants = [];
      try {
        variants = JSON.parse(jsonEl.textContent || '[]');
      } catch {
        return;
      }
      const checked = picker.querySelector('input[type="radio"]:checked');
      const val = checked?.value;
      const match = variants.find((v) => v.o[0] === val);
      const confirmBtn = picker.querySelector('[data-rw-confirm]');
      const labelEl = picker.querySelector('[data-rw-confirm-label]');

      picker.querySelectorAll('.rw__pill').forEach((pill) => {
        const input = pill.querySelector('input');
        const ok = variants.some((v) => v.a && v.o[0] === input?.value);
        pill.classList.toggle('is-unavailable', !ok);
      });

      const available = !!(match && match.a);
      if (confirmBtn) confirmBtn.disabled = !available;
      if (labelEl) {
        labelEl.textContent = available ? labelEl.dataset.add || 'Add to bag' : this.msgSoldout;
      }

      const card =
        picker === this.openSheetPicker ? this.openSheetCard : picker.closest('[data-rw-card]');
      if (card && match) {
        card.dataset.selected = String(match.id);
        if (markTouched) card.dataset.touched = '1';
      }
    }

    _handleConfirm(confirmBtn) {
      const picker = confirmBtn.closest('.rw__picker');
      if (!picker) return;
      const card =
        picker === this.openSheetPicker ? this.openSheetCard : picker.closest('[data-rw-card]');
      if (!card || card.classList.contains('is-added')) return;
      this._updatePickerState(picker, true);
      const id = Number(card.dataset.selected);
      if (!id) return;

      const panel = card.closest('[data-rw-panel]');
      const msgEl = panel?.querySelector('[data-rw-msg]');
      if (msgEl) msgEl.textContent = '';

      card.classList.add('is-loading');
      try {
        addToStylingBag([{ id, quantity: 1 }]);
        card.classList.remove('is-loading');
        card.classList.add('is-added');
        card.classList.remove('is-picking');
        const addBtn = card.querySelector('[data-rw-add]');
        if (addBtn) {
          addBtn.setAttribute('aria-label', addBtn.dataset.addedLabel || 'Added to bag');
          addBtn.removeAttribute('aria-expanded');
        }
        if (this.openSheetPicker === picker) {
          this._closeSheet(false);
        } else {
          picker.hidden = true;
        }
        if (this.isPhone && !this.reduced && navigator.vibrate) {
          navigator.vibrate(12);
        }
        this._checkComplete(panel);
      } catch (err) {
        card.classList.remove('is-loading');
        const text = err.message || this.msgError;
        if (msgEl) msgEl.textContent = text;
        showBagToast(text);
      }
    }

    _handleAddAll(allBtn) {
      const panel = allBtn.closest('[data-rw-panel]');
      if (!panel || panel.classList.contains('is-complete') || allBtn.classList.contains('is-loading'))
        return;
      const msgEl = panel.querySelector('[data-rw-msg]');
      if (msgEl) msgEl.textContent = '';

      const cards = Array.from(panel.querySelectorAll('[data-rw-card]')).filter(
        (c) => !c.classList.contains('is-added')
      );
      const ready = [];
      const pending = [];

      cards.forEach((card) => {
        const direct = Number(card.dataset.variantId);
        const touched = card.dataset.touched === '1';
        const selected = Number(card.dataset.selected);
        if (direct) ready.push({ card, id: direct });
        else if (touched && selected) ready.push({ card, id: selected });
        else pending.push(card);
      });

      if (ready.length > 0) {
        allBtn.classList.add('is-loading');
        ready.forEach(({ card }) => card.classList.add('is-loading'));
        try {
          addToStylingBag(ready.map(({ id }) => ({ id, quantity: 1 })));
          ready.forEach(({ card }) => {
            card.classList.remove('is-loading', 'is-picking');
            card.classList.add('is-added');
            const p = card.querySelector('[data-rw-picker]');
            if (p) p.hidden = true;
            const b = card.querySelector('[data-rw-add]');
            if (b) {
              b.setAttribute('aria-label', b.dataset.addedLabel || 'Added to bag');
              b.removeAttribute('aria-expanded');
            }
          });
        } catch (err) {
          ready.forEach(({ card }) => card.classList.remove('is-loading'));
          if (msgEl) msgEl.textContent = err.message || this.msgError;
        } finally {
          allBtn.classList.remove('is-loading');
        }
      }

      if (pending.length > 0) {
        const titles = pending.map((c) => c.dataset.title || 'Item').join(', ');
        if (msgEl) msgEl.textContent = this.msgChoose.replace('[items]', titles);
        if (this.isPhone) {
          const first = pending[0];
          const p = first.querySelector('[data-rw-picker]');
          const b = first.querySelector('[data-rw-add]');
          if (p && b) this._openSheet(p, first, b);
        } else {
          pending.forEach((c) => {
            const p = c.querySelector('[data-rw-picker]');
            const b = c.querySelector('[data-rw-add]');
            if (p) p.hidden = false;
            c.classList.add('is-picking');
            b?.setAttribute('aria-expanded', 'true');
          });
          this._revealCard(pending[0]);
        }
      }

      this._checkComplete(panel);
    }

    _syncAddedStates() {
      const bag = readBag();
      const inBagIds = new Set(
        bag.map((entry) => entry?.product?._id).filter(Boolean)
      );

      this.panels.forEach((panel) => {
        const cards = Array.from(panel.querySelectorAll('[data-rw-card]'));
        let allAdded = cards.length >= 2;

        cards.forEach((card) => {
          const pid = card.dataset.productId;
          const isAdded = !!(pid && inBagIds.has(pid));
          const addBtn = card.querySelector('.rw__add');

          if (isAdded) {
            card.classList.add('is-added');
            card.classList.remove('is-picking');
            if (addBtn) {
              addBtn.setAttribute(
                'aria-label',
                addBtn.dataset.addedLabel || 'Added to bag'
              );
              addBtn.removeAttribute('aria-expanded');
            }
          } else {
            allAdded = false;
            card.classList.remove('is-added');
            if (addBtn) {
              addBtn.setAttribute(
                'aria-label',
                addBtn.dataset.addLabel || 'Add to bag'
              );
              if (!addBtn.hasAttribute('aria-expanded')) {
                addBtn.setAttribute('aria-expanded', 'false');
              }
            }
          }
        });

        panel.classList.toggle('is-complete', allAdded);
      });
    }

    _checkComplete(panel) {
      if (!panel) return;
      const cards = Array.from(panel.querySelectorAll('[data-rw-card]'));
      if (cards.length >= 2 && cards.every((c) => c.classList.contains('is-added'))) {
        panel.classList.add('is-complete');
        const msgEl = panel.querySelector('[data-rw-msg]');
        if (msgEl) msgEl.textContent = '';
      }
    }

    /* VIEW LOOK POPUP (FLIP) */
    _openZoom() {
      if (this.zoomed || !this.lbEl || !this.lbStage) return;
      const hero = this.heroes[this.index];
      const srcFig = hero?.querySelector('.rw__figure');
      const srcShadow = hero?.querySelector('.rw__shadow');
      if (!srcFig) return;

      this._engage();
      this._clearHot();
      clearTimeout(this.lbCloseTimer);
      this.lbStage.innerHTML = '';

      const wrap = document.createElement('div');
      wrap.className = 'rw__lb-model';
      if (srcShadow) wrap.appendChild(srcShadow.cloneNode(true));
      const figClone = srcFig.cloneNode(true);
      figClone.querySelector('[data-rw-zoom]')?.remove();
      figClone.querySelectorAll('[data-rw-pin]').forEach((p) => {
        p.tabIndex = 0;
      });
      figClone.querySelectorAll('img[data-model-image]').forEach((img) => {
        img.setAttribute('loading', 'eager');
        this._decodeImg(img);
      });
      const foot = getComputedStyle(hero).getPropertyValue('--rw-foot');
      if (foot) wrap.style.setProperty('--rw-foot', foot);

      wrap.appendChild(figClone);
      this.lbStage.appendChild(wrap);
      this.lbModel = wrap;

      const sr = this.lbStage.getBoundingClientRect();
      const availW = Math.max(160, sr.width - 96);
      const availH = Math.max(160, sr.height - 136);
      const mh = Math.max(160, Math.round(Math.min(availH, availW / 0.5625)));
      wrap.style.setProperty('--rw-model-h', `${mh}px`);
      figClone.querySelectorAll('img[data-model-image]').forEach((img) => {
        img.sizes = `${Math.round(mh * 0.5625)}px`;
        if (hero.dataset.hdSrc) {
          img.srcset = `${hero.dataset.probe} 640w, ${hero.dataset.hdSrc} 1080w`;
        }
      });

      const word = this.lbEl.dataset.word || 'Look';
      if (this.lbKicker) {
        this.lbKicker.textContent = `${word} ${String(this.index + 1).padStart(2, '0')}`;
      }
      if (this.lbName) {
        this.lbName.textContent = hero.dataset.name || '';
      }

      this.zoomed = true;
      this.classList.add('rw--zoom');
      this.lbEl.setAttribute('aria-hidden', 'false');

      if (!this.reduced) {
        const a = srcFig.getBoundingClientRect();
        const b = figClone.getBoundingClientRect();
        if (b.height > 0) {
          wrap.style.transition = 'none';
          wrap.style.transformOrigin = '0 100%';
          wrap.style.transform = `translate3d(${(a.left - b.left).toFixed(1)}px, ${(a.bottom - b.bottom).toFixed(1)}px, 0) scale(${(a.height / b.height).toFixed(4)})`;
          void wrap.offsetWidth;
          wrap.style.transition = '';
          wrap.style.transform = '';
        }
      }

      this.lbClose?.focus({ preventScroll: true });
    }

    _closeZoom() {
      if (!this.zoomed) return;
      const wasFocusedInside = this.lbEl?.contains(document.activeElement);
      const hero = this.heroes[this.index];
      const srcFig = hero?.querySelector('.rw__figure');
      const wrap = this.lbModel;
      const figClone = wrap?.querySelector('.rw__figure');

      if (!this.reduced && srcFig && wrap && figClone) {
        const a = srcFig.getBoundingClientRect();
        const b = figClone.getBoundingClientRect();
        if (b.height > 0) {
          wrap.style.transformOrigin = '0 100%';
          wrap.style.transform = `translate3d(${(a.left - b.left).toFixed(1)}px, ${(a.bottom - b.bottom).toFixed(1)}px, 0) scale(${(a.height / b.height).toFixed(4)})`;
        }
      }

      this.zoomed = false;
      this.classList.remove('rw--zoom');
      this.lbEl?.setAttribute('aria-hidden', 'true');
      this._clearHot();

      this.lbCloseTimer = setTimeout(() => {
        if (!this.zoomed && this.lbStage) {
          this.lbStage.innerHTML = '';
          this.lbModel = null;
        }
      }, this.reduced ? 0 : 950);

      if (wasFocusedInside) {
        this.stage?.focus({ preventScroll: true });
      }
    }
  }

  customElements.define('runway-section', RunwaySection);
}
