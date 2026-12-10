/*
 * Audio + gesture probe for the Brain Rush web build.
 *
 * Injected with CDP `Page.addScriptToEvaluateOnNewDocument` so it runs before any
 * app module, then the driver patches `ProceduralAudioCore.prototype` once the app
 * has loaded. Nothing in `src/` is modified: this observes the shipped code path.
 *
 * Why it exists: the previous review attempt tried to prove game-over and BGM
 * behaviour with dozens of screenshots. Screenshots cannot show whether an
 * AudioContext was constructed before a gesture, or which BGM mode is running.
 * These counters can, and they are cheap to read.
 */
(() => {
  if (window.__audioProbe) return; // re-injection guard: never double-wrap
  const t = () => Math.round(performance.now());
  const probe = (window.__audioProbe = {
    ctxCount: 0,
    ctxStates: [],
    oscTotal: 0,
    oscStarts: [],
    bgmChains: [],
    events: [],
    marks: [],
  });

  const RealAudioContext = window.AudioContext;
  if (RealAudioContext) {
    window.AudioContext = class ProbeAudioContext extends RealAudioContext {
      constructor(...args) {
        super(...args);
        const ctx = this;
        probe.ctxCount += 1;
        probe.ctxStates.push({ t: t(), state: ctx.state });
        ctx.addEventListener?.('statechange', () => {
          probe.ctxStates.push({ t: t(), state: ctx.state });
        });
        const createOscillator = ctx.createOscillator.bind(ctx);
        ctx.createOscillator = () => {
          const osc = createOscillator();
          probe.oscTotal += 1;
          const start = osc.start.bind(osc);
          osc.start = (when) => {
            probe.oscStarts.push({
              t: t(),
              type: osc.type,
              hz: Math.round(osc.frequency.value || 0),
              ctx: ctx.state,
            });
            if (probe.oscStarts.length > 6000) probe.oscStarts.splice(0, 3000);
            return start(when);
          };
          return osc;
        };
        // Every BGM start builds exactly one low-pass filter; the corner
        // frequency is the mode fingerprint from BGM_RECIPES in audioCore.ts
        // (menu 1350 Hz, game 1900 Hz). SFX never create a filter, so this is
        // an exact "which music started" signal without patching the engine.
        const createFilter = ctx.createBiquadFilter?.bind(ctx);
        if (createFilter) {
          ctx.createBiquadFilter = () => {
            const filter = createFilter();
            const setFrequency = filter.frequency.setValueAtTime.bind(filter.frequency);
            filter.frequency.setValueAtTime = (value, when) => {
              probe.bgmChains.push({
                t: t(),
                hz: value,
                mode: value === 1350 ? 'menu' : value === 1900 ? 'game' : 'unknown',
              });
              return setFrequency(value, when);
            };
            return filter;
          };
        }
      }
    };
  }

  const windowCount = (fromMs, toMs) =>
    probe.oscStarts.filter((o) => o.t >= fromMs && o.t < toMs).length;

  // One line of truth per moment: how much audio the engine actually scheduled.
  window.__probeMark = (label) => {
    const now = t();
    const mark = {
      label,
      t: now,
      ctxCount: probe.ctxCount,
      ctxState: probe.ctxStates.length ? probe.ctxStates[probe.ctxStates.length - 1].state : null,
      oscTotal: probe.oscTotal,
      oscLast1000ms: windowCount(now - 1000, now + 1),
      oscLast4000ms: windowCount(now - 4000, now + 1), // one BGM bar is <= 3.2s
      bgmChains: probe.bgmChains.slice(),
      bgmMode: probe.bgmChains.length ? probe.bgmChains[probe.bgmChains.length - 1].mode : null,
      bgmEvents: probe.events.slice(),
    };
    probe.marks.push(mark);
    return mark;
  };

  // Wraps the shared engine so BGM intent is logged at the real call site.
  window.__probePatchCore = async (moduleUrl) => {
    const mod = await import(moduleUrl);
    const proto = mod.ProceduralAudioCore.prototype;
    if (proto.__probed) return false;
    proto.__probed = true;
    const wrap = (name) => {
      const original = proto[name];
      proto[name] = function probed(...args) {
        const before = { t: t(), oscTotal: probe.oscTotal, ctxCount: probe.ctxCount };
        const result = original.apply(this, args);
        probe.events.push({
          t: before.t,
          call: name,
          args: args.map((a) => (typeof a === 'object' ? '[object]' : a)),
          muted: this.isMuted?.() ?? null,
          ctxState: this.ctx?.state ?? null,
          bgm: this.bgm ?? null,
          scheduledBefore: before.oscTotal,
          scheduledAfter: probe.oscTotal,
        });
        if (probe.events.length > 400) probe.events.splice(0, 200);
        return result;
      };
    };
    ['unlock', 'startBgm', 'stopBgm', 'setMuted'].forEach(wrap);
    return true;
  };

  window.__probeSnapshot = () => ({
    marks: probe.marks,
    events: probe.events,
    ctxCount: probe.ctxCount,
    ctxStates: probe.ctxStates,
    bgmChains: probe.bgmChains,
    oscTotal: probe.oscTotal,
    oscBySecond: (() => {
      const buckets = {};
      for (const o of probe.oscStarts) {
        const key = String(Math.floor(o.t / 1000));
        buckets[key] = (buckets[key] || 0) + 1;
      }
      return buckets;
    })(),
  });
})();
