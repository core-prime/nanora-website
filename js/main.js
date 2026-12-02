/* Nanora — main.js
   Plain JavaScript (Bootstrap's own JS handles the mobile menu).
   Only Find Care uses this file's logic; it does nothing on other pages. */
document.addEventListener('DOMContentLoaded', () => {
  const results = document.getElementById('results');
  if (!results) return;                       // not on the Find Care page

  const cols      = [...results.querySelectorAll('.cg-col')];
  const countEl   = document.getElementById('resultCount');
  const noResults = document.getElementById('noResults');
  const q         = document.getElementById('q');
  const sortEl    = document.getElementById('sort');
  const filters   = document.getElementById('filters');
  const checked   = name => [...filters.querySelectorAll(`[name="${name}"]:checked`)].map(i => i.value);

  function apply() {
    const text  = q.value.trim().toLowerCase();
    const care  = checked('care');
    const avail = checked('avail');
    const verif = checked('verif');

    let shown = cols.filter(c => {
      const d = c.dataset;
      if (text && !d.name.includes(text)) return false;
      if (care.length  && !care.includes(d.care))   return false;
      if (avail.length && !avail.includes(d.avail)) return false;
      // every ticked verification box must be present on the caregiver
      if (verif.some(v => !d.verif.split(' ').includes(v))) return false;
      return true;
    });

    // sort
    const mode = sortEl.value;
    const sorted = [...shown].sort((a, b) =>
      mode === 'low'  ? a.dataset.price - b.dataset.price :
      mode === 'high' ? b.dataset.price - a.dataset.price :
                        a.dataset.order - b.dataset.order);
    sorted.forEach(c => results.appendChild(c));

    cols.forEach(c => { c.hidden = !shown.includes(c); });
    countEl.textContent = `${shown.length} caregiver${shown.length === 1 ? '' : 's'} found`;
    noResults.style.display = shown.length ? 'none' : 'block';
  }

  // The page opens showing the full design (128 caregivers). Filtering starts
  // the first time the visitor searches, ticks a box or changes the sort.
  filters.addEventListener('change', apply);
  sortEl.addEventListener('change', apply);
  document.getElementById('searchForm').addEventListener('submit', e => { e.preventDefault(); apply(); });
});

/* Sign in / Sign up (prototype): validates, then moves on without creating anything. */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('authForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const fields = [...form.querySelectorAll('.form-control')];
    fields.forEach(f => f.classList.toggle('is-invalid', !f.checkValidity()));
    if (fields.some(f => !f.checkValidity())) return;
    document.getElementById('formMsg').style.display = 'block';
    setTimeout(() => { location.href = form.dataset.next; }, 1200);
  });
});
