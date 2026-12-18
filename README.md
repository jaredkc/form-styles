# Sensible Form Styles

Default form styles that are attractive, easy, and accessible.

- Name spaced to avoid conflicts and easy to override with search and replace
- Simple class names
- Focus and active states
- "Field-stack" variation to have the label appear as placeholder text and transition when the input is focused or has content
- Validation styles that work without JavaScript: error states with `:user-invalid`, success states with `:user-valid`
- Optional small script (`form-validation.js`) that keeps screen readers in step with the validation styles
- Opt-in auto-sizing fields with `field-sizing: content`

## Example markup

Markup the form fields as desired. Both of these approaches will look the same.

Label wrapping the input:

```html
<label class="field-block">
  <span class="field-label">Input (text) <span aria-hidden="true">*</span></span>
  <input type="text" id="text-1" class="field-input" aria-describedby="text-1-help" required />
  <small class="field-help" id="text-1-help">Add you description here</small>
</label>
```

Non-wrapping label:

```html
<div class="field-block">
  <label class="field-label" for="text-2">Input (text 2) <span aria-hidden="true">*</span></label>
  <input type="text" id="text-2" class="field-input" aria-describedby="text-2-help" required />
  <small class="field-help" id="text-2-help">Add you description here</small>
</div>
```

## Validation messages

Add a `.field-error` element inside the `.field-block`. It stays hidden until the field is `:user-invalid` (after the user edits and leaves it, or tries to submit). Word it as an error and say how to fix it.

```html
<label class="field-block">
  <span class="field-label">Email <span aria-hidden="true">*</span></span>
  <input type="email" name="email" class="field-input" required />
  <span class="field-error">Error: enter an email address in the format you@example.com.</span>
</label>
```

For a form-level message, add `<p class="form-error">…</p>` inside the `<form>`. It shows while any field is `:user-invalid`.

Link help text to its field with `aria-describedby`, as in the examples above, so screen readers read it with the field.

### Screen reader support (optional script)

CSS can show and hide error messages, but it can't tell assistive technology about them. Include `form-validation.js` to fill that gap, as Modern Web Guidance recommends:

```html
<script src="form-validation.js" defer></script>
```

It needs no extra markup. For each field it:

- Sets `aria-invalid` to match `:user-invalid`, starting at `"false"` so empty required fields aren't announced as invalid on page load
- Adds the `.field-error` from the same `.field-block` to the field's `aria-describedby` only while the error is shown (it gives the error an `id` if it has none)
- Announces an error once, through one polite live region, when it appears after the user leaves or changes a field. After a failed submit, the browser focuses the first invalid field, which reads its error instead

Without the script the visual validation still works; screen reader users just don't get the error state or message.

## Auto-sizing fields

Add `.field-autosize` to a `.field-input`, `.field-textarea` or `.field-select` to make it grow and shrink with its content. Textareas keep their width and grow between 3 and 10 lines; inputs and selects grow sideways from a 15ch minimum. Browsers without `field-sizing` support keep the normal fixed size.

```html
<textarea name="notes" class="field-textarea field-autosize"></textarea>
```

## Success states

Fields with a constraint (`required`, `pattern`, `minlength`, `min`, `max`, or `type="email"` / `type="url"`) get a green border once the user has entered a valid value. Change the colour with `--input-success`.

---

## Contributing: follow Modern Web Guidance

Changes to these styles should follow the [Modern Web Guidance](https://developer.chrome.com/docs/modern-web-guidance) skills, so the project keeps using current platform features (such as `:user-invalid`, `:has()` and `field-sizing`) with the fallbacks they need, rather than older workarounds.

Before adding or changing a control, search for the relevant guide and read it:

```bash
npx -y modern-web-guidance@latest search "style checkboxes and radio buttons"
```

```bash
npx -y modern-web-guidance@latest retrieve "checkbox"
```

Check new styles against the guide's browser support notes: features that are not yet Baseline widely available should be progressive enhancements that degrade gracefully.

---

## Credits

- [TailwindCSS](https://tailwindcss.com/) and [TailwindCSS Forms](https://github.com/tailwindlabs/tailwindcss-forms)
