/* Prime Solutions – Seitenlogik ohne externe Abhängigkeiten.
   Jeder Block prüft selbst, ob sein Element auf der Seite vorhanden ist. */
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const cfg = window.PRIME_CONFIG || {};
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const wait = ms => new Promise(r => setTimeout(r, ms));

  /* Kopfzeile und mobiles Menü ------------------------------------ */
  const top = $('.top');
  const onScroll = () => top.classList.toggle('stuck', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const menu = $('#menu');
  $('.burger').addEventListener('click', () => { menu.showModal(); document.documentElement.style.overflow = 'hidden'; });
  menu.addEventListener('close', () => { document.documentElement.style.overflow = ''; });
  menu.addEventListener('click', e => { if (e.target.closest('a, .close')) menu.close(); });
  matchMedia('(min-width: 961px)').addEventListener('change', e => { if (e.matches && menu.open) menu.close(); });

  /* Dauerhafte Bewegungen laufen nur im sichtbaren Bereich --------- */
  const seen = new Map();
  const viewWatch = new IntersectionObserver(list => list.forEach(e => {
    seen.set(e.target, e.isIntersecting);
    e.target.classList.toggle('run', e.isIntersecting);
  }), { threshold: .15 });
  $$('[data-run]').forEach(el => viewWatch.observe(el));

  /* Wiederholt eine Szene, solange sie sichtbar ist. */
  async function loop(el, scene) {
    for (;;) {
      while (!seen.get(el) || document.hidden || calm.matches) await wait(400);
      await scene();
    }
  }

  /* Hero: ein Anruf, der in einem Termin endet --------------------- */
  const call = $('#call');
  if (call) {
    const lines = [...$$('.script li', call), $('.entry', call)], time = $('.time', call);
    const at = [5, 12, 21, 27, 31];
    loop(call, async () => {
      lines.forEach(l => l.classList.add('wait'));
      time.textContent = '0:01';
      await wait(900);
      for (const [i, l] of lines.entries()) {
        l.classList.remove('wait');
        time.textContent = '0:' + String(at[i]).padStart(2, '0');
        await wait(i === lines.length - 2 ? 1100 : 1900);
      }
      await wait(7000);
    });
  }

  /* Zusammenspiel: Protokoll je Eingangskanal ----------------------- */
  const log = $('#log');
  if (log) {
    const data = JSON.parse($('#routes').textContent), tabs = $$('.tabs button');
    const show = tab => {
      tabs.forEach(t => { const on = t === tab; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
      log.setAttribute('aria-labelledby', tab.id);
      $('ol', log).replaceChildren(...data[tab.dataset.id].map(([t, who, what], i) => {
        const li = document.createElement('li'), time = document.createElement('time'), box = document.createElement('div'), b = document.createElement('b'), src = document.createElement('span');
        time.textContent = t; src.textContent = who; b.textContent = what;
        li.style.setProperty('--i', i); box.append(src, b); li.append(time, box);
        return li;
      }));
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => show(t));
      t.addEventListener('keydown', e => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (step) { const n = tabs[(i + step + tabs.length) % tabs.length]; n.focus(); show(n); }
      });
    });
  }

  /* Branchen: auf breiten Bildschirmen bleibt immer eine offen ------- */
  const trades = $$('.trade');
  trades.forEach(t => $('summary', t).addEventListener('click', e => {
    if (t.open && matchMedia('(min-width: 901px)').matches) e.preventDefault();
  }));

  /* Live-Demo: ruhige Sprachlinie ------------------------------------- */
  const tone = $('.tone');
  if (tone) {
    const paths = $$('path', tone);
    const draw = t => paths.forEach((p, k) => {
      let d = '';
      for (let x = 0; x <= 1000; x += 5) {
        const env = Math.sin(Math.PI * x / 1000) ** 2 * (.55 + .45 * Math.sin(x / 130 - t * .9 + k));
        d += (x ? 'L' : 'M') + x + ' ' + (38 + env * 30 * Math.sin(x / (13 + k * 4) + t * (2 - k * .6))).toFixed(1);
      }
      p.setAttribute('d', d);
    });
    draw(0);
    const tick = ms => { if (seen.get(tone) && !calm.matches) draw(ms / 1000); requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }

  /* Leistungsbereich aus einem CTA ins Formular übernehmen --------- */
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-interest]'), field = $('#k-bereich');
    if (a && field) field.value = a.dataset.interest;
  });

  /* Formulare -------------------------------------------------------
     cfg.formEndpoint leer  -> Prüfung läuft, es wird nichts gesendet
                               und das wird auch so gesagt.
     cfg.formEndpoint gesetzt -> POST als JSON, Erfolg nur bei {ok:true}. */
  const mailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  const problem = f => {
    const v = f.value.trim();
    if (f.required && !v) return f.dataset.empty || 'Bitte füllen Sie dieses Feld aus.';
    if (v && f.type === 'email' && !mailOk(v)) return 'Bitte prüfen Sie die E-Mail-Adresse, zum Beispiel name@firma.de.';
    if (v && f.type === 'tel' && !/^[+\d][\d\s()\/.-]{4,}$/.test(v)) return 'Bitte prüfen Sie die Telefonnummer.';
    if (v && f.name === 'website' && !/^(https?:\/\/)?[^\s.]+(\.[^\s.]+)+$/i.test(v)) return 'Bitte prüfen Sie die Adresse, zum Beispiel www.firma.de.';
    return '';
  };
  const showProblem = f => {
    const p = problem(f);
    $('#' + f.id + '-err').textContent = p;
    p ? f.setAttribute('aria-invalid', 'true') : f.removeAttribute('aria-invalid');
    return p;
  };
  $$('form[data-form]').forEach(form => {
    const fields = $$('.f :is(input, select, textarea)', form), status = $('.status', form), btn = $('button', form), label = btn.textContent;
    const tell = (title, text, ok) => {
      status.className = 'status w' + (ok ? ' ok' : '');
      const b = document.createElement('b'); b.textContent = title;
      status.replaceChildren(b, text);
    };
    fields.forEach(f => {
      f.addEventListener('blur', () => { if (f.value.trim()) showProblem(f); });
      f.addEventListener('input', () => { if (f.hasAttribute('aria-invalid')) showProblem(f); });
    });
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const bad = fields.filter(f => showProblem(f));
      if (bad.length) { status.replaceChildren(); bad[0].focus(); return; }
      if (!cfg.formEndpoint) {
        tell('Ihre Angaben sind vollständig, wurden aber nicht gesendet.', `Das Formular ist in dieser Version noch nicht mit dem Empfang verbunden. Sie erreichen uns telefonisch unter ${cfg.phone}.`);
        return;
      }
      btn.disabled = true; btn.textContent = 'Wird gesendet …';
      try {
        const body = { formular: form.dataset.form, ...Object.fromEntries(new FormData(form)) };
        const r = await fetch(cfg.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(20000) });
        const data = await r.json().catch(() => ({}));
        if (!r.ok || data.ok !== true) throw new Error('nicht bestätigt');
        form.reset();
        tell('Vielen Dank, Ihre Anfrage ist bei uns eingegangen.', 'Wir melden uns bei Ihnen.', true);
      } catch {
        tell('Ihre Anfrage konnte nicht gesendet werden.', `Ihre Eingaben sind noch da. Bitte versuchen Sie es erneut oder rufen Sie uns an: ${cfg.phone}.`);
      } finally { btn.disabled = false; btn.textContent = label; }
    });
  });
}
