{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* light / dark switch */
const sw = $('theme'), root = document.documentElement;
const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
const syncSwitch = () => sw.setAttribute('aria-checked', isDark());
sw.addEventListener('click', () => {
  const t = isDark() ? 'light' : 'dark';
  root.dataset.theme = t;
  try { localStorage.setItem('theme', t); } catch (e) {}
  syncSwitch();
});
new MutationObserver(syncSwitch).observe(root, {attributes: true, attributeFilter: ['data-theme']});
syncSwitch();

const icon = {
  github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/></svg>'
};

let formEndpoint = '', original = [];
const links = s => [
  `<a href="${esc(s.github)}">${icon.github}GitHub</a>`,
  s.linkedin ? `<a href="${esc(s.linkedin)}">${icon.linkedin}LinkedIn</a>` : `<a class="todo" href="#" aria-disabled="true" title="LinkedIn URL not added yet">${icon.linkedin}LinkedIn</a>`
].join('');

function renderSite(s) {
  document.title = s.title || s.name;
  document.querySelector('.me').textContent = s.title || s.name;
  $('name').textContent = s.name;
  $('role').textContent = s.role;
  $('headline').textContent = s.headline;
  $('intro').textContent = s.intro;
  if (s.photo) {
    const img = new Image();
    img.alt = 'Photo of ' + (s.title || s.name);
    img.onload = () => { $('photo').replaceChildren(img); };
    img.src = s.photo;
  }
  $('avail').textContent = s.available;
  formEndpoint = s.contactForm || '';
  $('cta').innerHTML = links(s);
  $('cta2').innerHTML = links(s);

  $('skillgrid').innerHTML = Object.entries(s.skills).map(([k, v]) =>
    `<div><h3>${esc(k)}</h3><ul>${v.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');

  const ent = r => `<div class="ent"><strong>${esc(r.what)}, ${esc(r.where)}</strong><span>${esc(r.when)}</span>${r.note ? `<p>${esc(r.note)}</p>` : ''}</div>`;
  $('edu').innerHTML = s.education.map(ent).join('');
  $('jobs').innerHTML = s.work.map(ent).join('');
  $('awards').innerHTML = s.awards.map(a => `<p class="aw">${esc(a.what)}<span>${esc(a.where)}</span></p>`).join('');

}

function renderProjects(list) {
  const skills = [...new Set(list.flatMap(p => p.skills))];
  $('chips').innerHTML = skills.map(k => `<button type="button" aria-pressed="false" data-k="${esc(k)}">${esc(k)}</button>`).join('');
  $('projects').innerHTML = list.map(p => `
    <article class="pj" data-skills="${esc(p.skills.join('|'))}">
      <figure class="pic">${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.imageAlt || p.title)}" loading="lazy">` : `<span aria-hidden="true">${esc(p.title.charAt(0))}</span>`}</figure>
      <div>
        <p class="d">${esc(p.date)}</p>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.summary)}</p>
        <ul class="tags">${p.skills.map(k => `<li data-k="${esc(k)}">${esc(k)}</li>`).join('')}</ul>
        ${p.links && p.links.length ? `<div class="pl">${p.links.map(l => `<a href="${esc(l.url)}">${esc(l.label)}</a>`).join('')}</div>` : ''}
      </div>
    </article>`).join('');
  original = [...document.querySelectorAll('.pj')];
}

$('chips').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const on = b.getAttribute('aria-pressed') !== 'true', k = b.dataset.k;
  document.querySelectorAll('#chips button').forEach(x => x.setAttribute('aria-pressed', 'false'));
  b.setAttribute('aria-pressed', on);
  const box = $('projects');
  const has = c => c.dataset.skills.split('|').includes(k);
  const order = on ? [...original.filter(has), ...original.filter(c => !has(c))] : original;
  order.forEach(c => { c.classList.toggle('dim', on && !has(c)); box.appendChild(c); });
  document.querySelectorAll('.tags li').forEach(li => li.classList.toggle('hit', on && li.dataset.k === k));
});

/* contact form: sends through the form service in data/site.json (contactForm) */
$('form').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target, st = $('f-status'), btn = $('f-send');
  if (!f.checkValidity()) { st.textContent = 'Please fill in your name, a valid email and a message.'; f.reportValidity(); return; }
  if (!formEndpoint) { st.textContent = 'The contact form is not connected yet. Please reach me on LinkedIn for now.'; return; }
  btn.disabled = true; st.textContent = 'Sending…';
  try {
    const r = await fetch(formEndpoint, {method: 'POST', body: new FormData(f), headers: {Accept: 'application/json'}});
    if (!r.ok) throw new Error(r.status);
    f.reset(); st.textContent = 'Message sent. Thanks, I will reply soon.';
  } catch (err) {
    st.textContent = 'Your message could not be sent. Please try again, or message me on LinkedIn.';
  } finally { btn.disabled = false; }
});

const load = f => fetch(f).then(r => { if (!r.ok) throw new Error(f + ' ' + r.status); return r.json(); });
load('data/site.json').then(renderSite).catch(err => console.error(err));
load('data/projects.json').then(renderProjects).catch(() => {
  $('projects').innerHTML = '<p class="hint">Projects could not load. Check data/projects.json is valid JSON.</p>';
});
}
