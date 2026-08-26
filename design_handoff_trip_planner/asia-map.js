(function () {
  const HIGHLIGHTS = {
    764: { id: 'thailand', name: 'Thailand', lon: 100.5, lat: 13.75 },
    704: { id: 'vietnam', name: 'Vietnam', lon: 107.6, lat: 16.0 },
    458: { id: 'malaysia', name: 'Malaysia', lon: 101.9, lat: 3.5 },
    360: { id: 'bali', name: 'Bali, Indonesia', lon: 115.2, lat: -8.65 },
    702: { id: 'singapore', name: 'Singapore', lon: 103.82, lat: 1.35 },
    144: { id: 'srilanka', name: 'Sri Lanka', lon: 80.6, lat: 7.5 },
    96: { id: 'brunei', name: 'Brunei', lon: 114.9, lat: 4.5 },
    608: { id: 'philippines', name: 'Philippines', lon: 122.5, lat: 12.5 },
    158: { id: 'taiwan', name: 'Taiwan', lon: 121.0, lat: 23.8 },
    392: { id: 'japan', name: 'Japan', lon: 138.5, lat: 36.5 },
  };
  const ACCENT = '#3d7d6e';
  const ACCENT_LT = '#cfe3dc';
  const NEUTRAL_FILL = '#eee7d8';
  const NEUTRAL_STROKE = '#d9cfb8';
  const OCEAN = '#e4eef0';

  class AsiaMap extends HTMLElement {
    static get observedAttributes() { return ['selectedid', 'removedids']; }

    connectedCallback() {
      this.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;font:13px ui-monospace,monospace;color:#8a8a8a">Loading map…</div>';
      fetch('https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json')
        .then(r => r.json())
        .then(topo => { this._topo = topo; this.draw(); })
        .catch(() => { this.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;font:13px ui-monospace,monospace;color:#b00">Map failed to load</div>'; });
    }

    attributeChangedCallback() { if (this._topo) this.draw(); }

    draw() {
      const d3g = window.d3, topojson = window.topojson;
      const width = 700, height = 620;
      const features = topojson.feature(this._topo, this._topo.objects.countries).features;
      const highlightFeatures = features.filter(f => HIGHLIGHTS[+f.id]);
      const projection = d3g.geoMercator().fitSize([width * 0.82, height * 0.82], { type: 'FeatureCollection', features: highlightFeatures });
      const [tx, ty] = projection.translate();
      projection.translate([tx + width * 0.09, ty + height * 0.09]);
      const path = d3g.geoPath(projection);
      const selectedId = this.getAttribute('selectedid');
      const removedIds = (this.getAttribute('removedids') || '').split(',').filter(Boolean);
      const REMOVED_FILL = '#e3ded0';
      const REMOVED_STROKE = '#c9c2ac';

      let svg = `<svg viewBox="0 0 ${width} ${height}" style="width:100%;height:100%;display:block;background:${OCEAN}">`;
      features.forEach(f => {
        const h = HIGHLIGHTS[+f.id];
        const d = path(f);
        if (!d) return;
        const isRemoved = h && removedIds.includes(h.id);
        const fill = h ? (isRemoved ? REMOVED_FILL : ACCENT_LT) : NEUTRAL_FILL;
        const stroke = h ? (isRemoved ? REMOVED_STROKE : ACCENT) : NEUTRAL_STROKE;
        const cursor = h ? 'pointer' : 'default';
        const dataAttr = h ? ` data-country="${h.id}"` : '';
        svg += `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="1"${dataAttr} style="cursor:${cursor}"></path>`;
      });
      Object.values(HIGHLIGHTS).forEach(h => {
        const p = projection([h.lon, h.lat]);
        if (!p) return;
        const isSelected = h.id === selectedId;
        const isRemoved = removedIds.includes(h.id);
        const dotColor = isRemoved ? REMOVED_STROKE : ACCENT;
        const r = isSelected ? 9 : 6.5;
        svg += `<g data-country="${h.id}" style="cursor:pointer;opacity:${isRemoved ? 0.55 : 1}">`;
        if (isSelected && !isRemoved) svg += `<circle cx="${p[0]}" cy="${p[1]}" r="16" fill="${ACCENT}" opacity="0.18"></circle>`;
        svg += `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${isSelected && !isRemoved ? ACCENT : '#ffffff'}" stroke="${dotColor}" stroke-width="2.5"></circle>`;
        const labelY = p[1] - 14;
        const labelW = h.name.length * 6.6 + 14;
        const labelBg = isRemoved ? 'rgba(255,255,255,0.75)' : (isSelected ? ACCENT : 'rgba(255,255,255,0.92)');
        const labelColor = isRemoved ? '#8a8370' : (isSelected ? '#fff' : '#22221d');
        svg += `<rect x="${p[0] - labelW / 2}" y="${labelY - 13}" width="${labelW}" height="18" rx="5" fill="${labelBg}"></rect>`;
        svg += `<text x="${p[0]}" y="${labelY}" text-anchor="middle" font-family="Libre Franklin, sans-serif" font-size="12" font-weight="700" fill="${labelColor}">${h.name}</text>`;
        svg += `</g>`;
      });
      svg += `</svg>`;
      this.innerHTML = svg;

      this.querySelectorAll('[data-country]').forEach(el => {
        el.addEventListener('click', () => {
          this.dispatchEvent(new CustomEvent('mapselect', { detail: { id: el.getAttribute('data-country') }, bubbles: true, composed: true }));
        });
      });
    }
  }
  if (!customElements.get('asia-map')) customElements.define('asia-map', AsiaMap);

  const TRAVEL_COLOR = '#8a4a2b';
  function travelBadge(cx, cy, mode, label) {
    const w = 30 + label.length * 6.6;
    const h = 20;
    const x = cx - w / 2, y = cy - h / 2;
    let icon = '';
    if (mode === 'flight') {
      icon = `<path d="M${x + 9},${cy - 5} L${x + 20},${cy} L${x + 9},${cy + 5} L${x + 12},${cy} Z" fill="${TRAVEL_COLOR}"></path>`;
    } else if (mode === 'ferry') {
      icon = `<path d="M${x + 6},${cy + 3} L${x + 20},${cy + 3} L${x + 17},${cy + 6} L${x + 9},${cy + 6} Z" fill="${TRAVEL_COLOR}"></path><rect x="${x + 10}" y="${cy - 3}" width="6" height="5" fill="${TRAVEL_COLOR}"></rect>`;
    } else if (mode === 'train') {
      icon = `<rect x="${x + 7}" y="${cy - 4}" width="13" height="8" rx="2" fill="${TRAVEL_COLOR}"></rect><circle cx="${x + 10}" cy="${cy + 5}" r="1.5" fill="${TRAVEL_COLOR}"></circle><circle cx="${x + 17}" cy="${cy + 5}" r="1.5" fill="${TRAVEL_COLOR}"></circle>`;
    } else {
      icon = `<rect x="${x + 6}" y="${cy - 3}" width="15" height="6" rx="2" fill="${TRAVEL_COLOR}"></rect><circle cx="${x + 10}" cy="${cy + 4}" r="1.8" fill="${TRAVEL_COLOR}"></circle><circle cx="${x + 18}" cy="${cy + 4}" r="1.8" fill="${TRAVEL_COLOR}"></circle>`;
    }
    return `<g>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#fff" stroke="${TRAVEL_COLOR}" stroke-width="1"></rect>
      ${icon}
      <text x="${x + 26}" y="${cy + 4}" font-family="Libre Franklin, sans-serif" font-size="11" font-weight="700" fill="${TRAVEL_COLOR}">${label}</text>
    </g>`;
  }

  class CountryMap extends HTMLElement {
    static get observedAttributes() { return ['hubs', 'selected', 'preview-id', 'traveltimes']; }

    connectedCallback() {
      this.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;font:13px ui-monospace,monospace;color:#8a8a8a">Loading map…</div>';
      fetch('https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json')
        .then(r => r.json())
        .then(topo => { this._topo = topo; this.draw(); })
        .catch(() => { this.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;font:13px ui-monospace,monospace;color:#b00">Map failed to load</div>'; });
    }

    attributeChangedCallback() { if (this._topo) this.draw(); }

    draw() {
      const d3g = window.d3, topojson = window.topojson;
      const width = 640, height = 560;
      let hubs = [];
      try { hubs = JSON.parse(this.getAttribute('hubs') || '[]'); } catch (e) { hubs = []; }
      if (!hubs.length) { this.innerHTML = ''; return; }
      const selected = (this.getAttribute('selected') || '').split(',').filter(Boolean);
      const previewId = this.getAttribute('preview-id') || '';

      const features = topojson.feature(this._topo, this._topo.objects.countries).features;
      const pointFeature = { type: 'Feature', geometry: { type: 'MultiPoint', coordinates: hubs.map(h => [h.lon, h.lat]) } };
      const projection = d3g.geoMercator().fitSize([width * 0.7, height * 0.7], pointFeature);
      const [tx, ty] = projection.translate();
      projection.translate([tx + width * 0.15, ty + height * 0.15]);
      const path = d3g.geoPath(projection);

      let svg = `<svg viewBox="0 0 ${width} ${height}" style="width:100%;height:100%;display:block;background:${OCEAN}">`;
      features.forEach(f => {
        const d = path(f);
        if (!d) return;
        svg += `<path d="${d}" fill="${NEUTRAL_FILL}" stroke="${NEUTRAL_STROKE}" stroke-width="1"></path>`;
      });

      const pts = hubs.map(h => ({ ...h, p: projection([h.lon, h.lat]) })).filter(h => h.p);
      const orderedSelected = selected.map(id => pts.find(h => h.id === id)).filter(Boolean);
      let travelTimes = {};
      try { travelTimes = JSON.parse(this.getAttribute('traveltimes') || '{}'); } catch (e) { travelTimes = {}; }
      if (orderedSelected.length > 1) {
        const d = orderedSelected.map((h, i) => `${i === 0 ? 'M' : 'L'}${h.p[0]},${h.p[1]}`).join(' ');
        svg += `<path d="${d}" fill="none" stroke="${ACCENT}" stroke-width="2.5" stroke-dasharray="1,7" stroke-linecap="round"></path>`;
        for (let i = 0; i < orderedSelected.length - 1; i++) {
          const a = orderedSelected[i], b = orderedSelected[i + 1];
          const key = [a.id, b.id].sort().join('-');
          const info = travelTimes[key];
          if (!info) continue;
          const mx = (a.p[0] + b.p[0]) / 2, my = (a.p[1] + b.p[1]) / 2;
          svg += travelBadge(mx, my, info.mode, info.short);
        }
      }

      pts.forEach(h => {
        const isSelected = selected.includes(h.id);
        const isPreview = h.id === previewId;
        const r = isSelected ? 8 : 6;
        svg += `<g data-hub="${h.id}" style="cursor:pointer">`;
        if (isPreview) svg += `<circle cx="${h.p[0]}" cy="${h.p[1]}" r="15" fill="#c2703d" opacity="0.2"></circle>`;
        svg += `<circle cx="${h.p[0]}" cy="${h.p[1]}" r="${r}" fill="${isSelected ? ACCENT : '#ffffff'}" stroke="${isPreview ? '#c2703d' : ACCENT}" stroke-width="2.5"></circle>`;
        const labelY = h.p[1] - 13;
        const labelW = h.name.length * 6.4 + 14;
        svg += `<rect x="${h.p[0] - labelW / 2}" y="${labelY - 13}" width="${labelW}" height="17" rx="5" fill="${isSelected ? ACCENT : 'rgba(255,255,255,0.92)'}"></rect>`;
        svg += `<text x="${h.p[0]}" y="${labelY}" text-anchor="middle" font-family="Libre Franklin, sans-serif" font-size="11.5" font-weight="700" fill="${isSelected ? '#fff' : '#22221d'}">${h.name}</text>`;
        svg += `</g>`;
      });
      svg += `</svg>`;
      this.innerHTML = svg;

      this.querySelectorAll('[data-hub]').forEach(el => {
        el.addEventListener('click', () => {
          this.dispatchEvent(new CustomEvent('hubselect', { detail: { id: el.getAttribute('data-hub') }, bubbles: true, composed: true }));
        });
      });
    }
  }
  if (!customElements.get('country-map')) customElements.define('country-map', CountryMap);
})();
