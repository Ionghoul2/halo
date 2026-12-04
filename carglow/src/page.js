import {
  TECHS, SIZES, catalog, money, state, setState, subscribe, variantFor, pageUrl, video, kitContents, priceLabel,
  renderChrome, initMotion, initReveals, mountBuilder, addonSection,
} from './shared.js';

const page = document.documentElement.dataset.page;
const main = document.querySelector('#main');
renderChrome(page, { buybar: page === 'build' });

const head = (eyebrow, title, lede) => `
  <header class="page-head wrap">
    <p class="eyebrow">${eyebrow}</p>
    <h1 class="display">${title}</h1>
    ${lede ? `<p class="lede">${lede}</p>` : ''}
  </header>`;

const FAQ = `
  <section class="section" aria-labelledby="faq-title"><div class="wrap faq-wrap">
    <h2 class="h2" id="faq-title">Before you glow.</h2>
    <div class="faq-list">
      <details><summary>Can I drive with the lights on?</summary><p>Car Glow kits are made for parked displays, photos and private-property events. Many places restrict colored or flashing exterior lights on moving vehicles. Check your local laws before driving lit.</p></details>
      <details><summary>Will it damage my paint?</summary><p>We're choosing mounting materials panel by panel and testing removal. We won't promise zero damage on every finish. Clean surfaces, the included film and slow removal matter most.</p></details>
      <details><summary>How do you pick my size?</summary><p>Mostly by vehicle length: Small up to 15 ft, Medium up to 17 ft, Large up to 20 ft. Over 20 ft, vans and unusual shapes get a manual fitment check.</p></details>
      <details><summary>Can I upload my own graphics?</summary><p>That's the goal for Graphic Mapping. Animation options depend on the included controller and app. Contact us before ordering a custom design.</p></details>
      <details><summary>Does underglow sync with the body lights?</summary><p>No. Underglow has its own app controller, so you set its colors separately from the body lights.</p></details>
      <details><summary>When can I buy?</summary><p>Now. Pick your kit and size, then check out securely with Shopify.</p></details>
    </div>
  </div></section>`;


if (page === 'build') {
  document.title = 'Build your kit · Car Glow';
  main.innerHTML = `
  ${head('Configurator', 'Built around <span class="glow-text">your ride.</span>', "Four quick choices. We'll size the kit and show your price.")}
  <section class="section page-first" data-tint="magenta"><div class="wrap"><div data-builder></div></div></section>
  <section class="section" data-tint="ice" aria-labelledby="kit-title"><div class="wrap kit-wrap">
    <header class="section-head" data-reveal>
      <p class="eyebrow">In the box</p>
      <h2 class="h2" id="kit-title">One order. One complete install.</h2>
      <p class="lede">This is the plan for the build you picked. Each part is confirmed with the supplier before sale.</p>
    </header>
    <div class="kit-panel" data-reveal><ul class="kit-list" data-kit-list></ul></div>
  </div></section>`;
  mountBuilder(main.querySelector('[data-builder]'));
  subscribe((s) => {
    const v = variantFor(s.tech, s.size, s.ug);
    main.querySelector('[data-kit-list]').innerHTML = kitContents(v).map(([a, b]) => `<li><strong>${a}</strong><span>${b}</span></li>`).join('');
  });
}

if (page === 'pricing') {
  document.title = 'Pricing · Car Glow';
  main.innerHTML = `
  ${head('Pricing', 'Every kit, <span class="glow-text">one table.</span>', 'Live prices. The top price is the kit; the one under it adds RGBIC underglow. Tap a price to start that build.')}
  <section class="section page-first" data-tint="rgb"><div class="wrap">
    <div class="table-scroll" data-reveal><table class="price-table" data-price-table></table></div>
    <p class="fine table-note">Prices in US dollars. Standard shipping is $12, free on orders of $70 or more.</p>
  </div></section>
  ${addonSection()}
  ${FAQ}`;
  const table = main.querySelector('[data-price-table]');
  table.innerHTML = `<caption class="sr-only">Prices for all 18 kits</caption>
    <thead><tr><th scope="col">Lighting</th>${SIZES.map((s) => `<th scope="col">${catalog.sizes[s].name}<small>${catalog.sizes[s].lengthFt} ft</small></th>`).join('')}</tr></thead>
    <tbody>${TECHS.map((t) => `<tr><th scope="row">${catalog.products[t].name}</th>${SIZES.map((s) => `<td>${[false, true].map((ug) => {
      const v = variantFor(t, s, ug);
      const label = `${catalog.products[t].name}, ${catalog.sizes[s].name}${ug ? ', with underglow' : ''}: ${priceLabel(v)}`;
      return `<button type="button" class="price-cell${ug ? ' with-ug' : ''}" data-cell="${v.sku}" data-t="${t}" data-s="${s}" data-u="${ug ? 1 : 0}" aria-pressed="false" aria-label="${label}">${ug ? '<small>+ glow</small>' : ''}${priceLabel(v)}</button>`;
    }).join('')}</td>`).join('')}</tr>`).join('')}</tbody>`;
  table.addEventListener('click', (e) => {
    const b = e.target.closest('[data-cell]');
    if (!b) return;
    setState({ tech: b.dataset.t, size: b.dataset.s, ug: b.dataset.u === '1' });
    location.href = pageUrl('build');
  });
  subscribe((s) => {
    const sku = variantFor(s.tech, s.size, s.ug).sku;
    table.querySelectorAll('[data-cell]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cell === sku)));
  });
}

if (page === 'install') {
  document.title = 'Installation · Car Glow';
  main.innerHTML = `
  ${head('Installation', 'How it goes on. <span class="glow-text">And comes off.</span>', 'Five steps, start to finish. Parts ship straight from our suppliers; this page is your setup guide.')}
  <section class="section page-first" data-tint="warm"><div class="wrap install-grid">
    <ol class="steps">
      <li data-reveal><h3>Prep the surface</h3><p>Wash and dry the panels. Wipe each mounting point with rubbing alcohol so tape and clips grip.</p></li>
      <li data-reveal><h3>Mount the strands</h3><p>Use the painter's tape in your kit, or automotive-safe clips. Tape over protective film if you're worried about paint. Magnets won't hold on aluminum, fiberglass or plastic.</p></li>
      <li data-reveal><h3>Route and power</h3><p>Run leads along seams to the fused battery harness. Static kits plug the inverter into the harness's 20A socket adapter; color-changing kits wire to the harness or to a 12V 30A supply on a power station. Never the car's dash socket.</p></li>
      <li data-reveal><h3>Set up the controller</h3><p>Pair the app. On color-changing and mapping kits, set the brightness cap on every controller first (Config → LED Preferences → max current, 30 A split across your controllers). Then pick colors or effects. Mapping kits add a layout step.</p></li>
      <li data-reveal><h3>Remove and store</h3><p>Peel tape slowly, clean any residue, and coil the strands loosely for storage.</p></li>
    </ol>
    <div class="install-media">
      ${video('clip-mount-bmw')}${video('pixel-install-lambo')}
      <p class="ref-note">Reference footage. Shows other installers' methods, not ours.</p>
    </div>
  </div>
  <div class="wrap"><div class="safety" data-reveal>
    <h3>Power and safety</h3>
    <p>Thousands of LEDs draw real current. At full white, a large color-changing kit could pull several kilowatts, so pixel kits are capped at 30 A total (about 360 W at 12V) in the WLED app. Color-changing kits: 7,500 mA per controller on Small, 5,000 mA on Medium, 3,750 mA on Large. Mapping kits: 3,750 / 2,500 / 1,875 mA. Your exact number is listed in your kit contents. Run with the engine idling, not while driving, or from a power station through a 12V 30A supply. Never run hundreds of watts through a cigarette-lighter socket. We'll publish install times once we've timed real installs.</p>
  </div>
  <div class="cta-row page-cta"><a class="btn btn-glow" href="${pageUrl('build')}">Start your build</a></div></div>
  </section>`;
}

initMotion();
initReveals();
void state;
