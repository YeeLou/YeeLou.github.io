const $ = id => document.getElementById(id);

function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value !== undefined) node.textContent = value;
  return node;
}

class ShowcasePlayer {
  constructor() {
    this.video = null;
    this.rate = 1;
    this.loop = true;
    this.duration = 1;
    this.frame = 0;
    this.playing = false;

    $('play-btn').onclick = () => (this.playing ? this.pause() : this.play());
    $('reset').onclick = () => {
      this.pause();
      this.seek(0);
      this.play();
    };
    $('seek').oninput = e => this.seek(Number(e.target.value));
    $('rate').onchange = e => {
      this.rate = Number(e.target.value);
      if (this.video) this.video.playbackRate = this.rate;
    };
    $('loop').onclick = () => {
      this.loop = !this.loop;
      $('loop').setAttribute('aria-pressed', this.loop);
      if (this.video) this.video.loop = this.loop;
    };

    new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) this.pause();
    }).observe($('stage'));
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.pause();
    });
  }

  bind(c) {
    this.pause();
    if (this.video) {
      this.video.removeAttribute('src');
      this.video.load();
    }
    this.duration = c.duration;
    $('media-status').textContent = '';
    $('stage').replaceChildren();

    const v = document.createElement('video');
    v.muted = true;
    v.playsInline = true;
    v.loop = this.loop;
    v.preload = 'metadata';
    v.poster = `assets/cases/${c.slug}/poster.jpg`;
    v.src = `assets/cases/${c.slug}/clip.mp4`;
    v.setAttribute('aria-label', c.title);
    v.onclick = () => (this.playing ? this.pause() : this.play());

    v.addEventListener('loadedmetadata', () => {
      if (Number.isFinite(v.duration) && v.duration > 0) {
        this.duration = v.duration;
        $('seek').max = this.duration;
        this.update(v.currentTime || 0);
      }
    });
    v.addEventListener('ended', () => {
      if (!this.loop) {
        this.pause();
        this.update(this.duration);
      }
    });
    v.addEventListener('error', () => {
      this.pause();
      $('media-status').textContent = 'Video unavailable. Reload the page to retry.';
    });

    $('stage').append(v);
    this.video = v;
    $('seek').max = this.duration;
    this.update(0);
  }

  update(time) {
    $('seek').value = Math.min(time, this.duration);
    $('clock').value = `${time.toFixed(2)} / ${this.duration.toFixed(2)} s`;
  }

  button(playing) {
    $('play-btn').setAttribute('aria-label', playing ? 'Pause video' : 'Play video');
    $('play-btn').querySelector('use').setAttribute('href', playing ? '#pause' : '#play');
    $('play-btn').querySelector('span').textContent = playing ? 'Pause' : 'Play';
  }

  pause() {
    this.playing = false;
    cancelAnimationFrame(this.frame);
    if (this.video) {
      this.video.pause();
      this.update(this.video.currentTime || 0);
    }
    this.button(false);
  }

  seek(time) {
    if (!this.video) return;
    const clamped = Math.max(0, Math.min(time, this.duration));
    this.video.currentTime = clamped;
    this.update(clamped);
  }

  async play() {
    if (!this.video) return;
    try {
      if (this.video.currentTime >= this.duration - 0.03) {
        this.video.currentTime = 0;
      }
      this.video.playbackRate = this.rate;
      this.video.loop = this.loop;
      this.playing = true;
      this.button(true);
      await this.video.play();
      $('media-status').textContent = '';
      const tick = () => {
        if (!this.playing || !this.video) return;
        this.update(this.video.currentTime);
        this.frame = requestAnimationFrame(tick);
      };
      tick();
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      this.pause();
      $('media-status').textContent = 'Press Play to start playback.';
    }
  }
}

async function initGallery() {
  const res = await fetch('scripts/cases.json');
  if (!res.ok) throw new Error('Missing scripts/cases.json');
  const cases = await res.json();
  const player = new ShowcasePlayer();
  const groups = [...new Set(cases.map(c => c.group))];

  function renderButtons(parent, labels, active, onSelect) {
    parent.replaceChildren(...labels.map(lbl => {
      const b = element('button', '', lbl);
      b.type = 'button';
      b.setAttribute('aria-pressed', lbl === active);
      b.onclick = () => onSelect(lbl);
      return b;
    }));
  }

  function show(c, focusId, autoplay = false) {
    renderButtons($('groups'), groups, c.group, g => {
      show(cases.find(x => x.group === g), 'groups', true);
    });
    const rows = cases.filter(x => x.group === c.group);
    renderButtons($('cases'), rows.map(x => x.short), c.short, s => {
      show(rows.find(x => x.short === s), 'cases', true);
    });
    if (focusId) {
      $(focusId).querySelector('[aria-pressed=true]')?.focus({ preventScroll: true });
      const url = new URL(location.href);
      url.searchParams.set('case', c.slug);
      url.hash = 'gallery';
      history.replaceState(null, '', url);
    }

    $('recording').textContent = `${c.tag} · ${c.duration.toFixed(1)} s`;
    $('case-title').textContent = c.title;
    $('interpretation').textContent = c.description;

    const metrics = $('case-metrics');
    metrics.replaceChildren(element('span', 'metric-key', c.specHeader));
    for (const [k, v] of c.specs) {
      const line = element('div', 'metric-line');
      line.append(element('span', '', k), element('strong', '', v));
      metrics.append(line);
    }

    player.bind(c);
    if (autoplay) player.play();
  }

  const requested = new URLSearchParams(location.search).get('case');
  show(cases.find(c => c.slug === requested) || cases[0]);
}

initGallery().catch(() => {
  $('media-status').textContent = 'The gallery could not load. Reload the page to retry.';
});
