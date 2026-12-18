/**
 * Optional: screen reader support for the :user-invalid styles in form-elements.css.
 * The styles work without it; this keeps assistive tech in step with what is shown.
 *
 * - aria-invalid follows :user-invalid ("false" until then, so empty required
 *   fields aren't announced as invalid on page load)
 * - A field's .field-error (in the same .field-block) is added to aria-describedby
 *   only while it is shown, since hidden text it references is still read out
 * - An error that appears when leaving a field is announced once, through one
 *   polite live region, after a short delay so it doesn't talk over the next field
 *
 * Usage: <script src="form-validation.js" defer></script>
 */
(() => {
  if (!CSS.supports('selector(:user-invalid)')) return;

  const isField = (el) =>
    el.matches?.('input, select, textarea') && !/^(submit|reset|button|image|hidden)$/.test(el.type);

  // Text as a screen reader reads it (aria-hidden parts, like a "*", removed)
  const spoken = (node) => {
    const copy = node.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    return copy.textContent.replace(/\s+/g, ' ').trim();
  };

  let errorCount = 0;
  const errorFor = (el) => {
    const error = el.closest('.field-block')?.querySelector('.field-error');
    if (error && !error.id) error.id = `field-error-${++errorCount}`;
    return error;
  };

  const describe = (el, id, shown) => {
    const ids = (el.getAttribute('aria-describedby') || '').split(/\s+/).filter((x) => x && x !== id);
    if (shown) ids.push(id);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const announcer = document.createElement('div');
  announcer.className = 'field-announcer';
  announcer.setAttribute('aria-live', 'polite');
  document.body.append(announcer);
  let timer;

  const flagged = new WeakSet(); // aria-invalid="true" set by this script
  const announced = new WeakSet(); // current error already announced (or read on focus)

  const sync = (el, announce = false) => {
    if (!isField(el)) return;
    const invalid = el.matches(':user-invalid');
    // Leave an aria-invalid="true" set elsewhere (e.g. by a server-side check) alone
    if (!invalid && !flagged.has(el) && el.getAttribute('aria-invalid') === 'true') return;

    el.setAttribute('aria-invalid', String(invalid));
    invalid ? flagged.add(el) : flagged.delete(el);

    const error = errorFor(el);
    if (!error) return;
    describe(el, error.id, invalid);

    if (!invalid) {
      announced.delete(el);
      if (announcer.dataset.for === error.id) {
        clearTimeout(timer);
        announcer.textContent = '';
      }
    } else if (announce && !announced.has(el)) {
      announced.add(el);
      const label = el.closest('.field-block')?.querySelector('.field-label');
      const message = (label ? `${spoken(label)}: ` : '') + spoken(error);
      clearTimeout(timer);
      announcer.textContent = '';
      announcer.dataset.for = error.id;
      timer = setTimeout(() => (announcer.textContent = message), 500);
    }
  };

  document.querySelectorAll('input, select, textarea').forEach((el) => sync(el));

  // Leaving or changing a field can show an error; typing can clear one
  document.addEventListener('focusout', (e) => sync(e.target, true));
  document.addEventListener('change', (e) => sync(e.target, true));
  document.addEventListener('input', (e) => sync(e.target));

  // A failed submit flags every invalid field. The browser focuses the first one,
  // which reads its error, so these aren't announced. 'invalid' doesn't bubble.
  document.addEventListener(
    'invalid',
    (e) => {
      announced.add(e.target);
      sync(e.target);
    },
    true
  );

  // :user-invalid clears after the reset event, so sync on the next task
  document.addEventListener('reset', (e) => setTimeout(() => [...e.target.elements].forEach((el) => sync(el))), true);
})();
