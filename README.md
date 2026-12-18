# Sensible Form Styles

Default form styles that are attractive, easy, and accessible.

- Name spaced to avoid conflicts and easy to override with search and replace
- Simple class names
- Focus and active states
- "Field-stack" variation to have the label appear as placeholder text and transition when the input is focused or has content
- Validation styles without any JavaScript

## Example markup

Markup the form fields as desired. Both of these approaches will look the same.

Label wrapping the input:

```html
<label class="field-block">
  <span class="field-label">Input (text)*</span>
  <input type="text" id="text-1" class="field-input" />
  <small class="field-help">Add you description here</small>
</label>
```

Non-wrapping label:

```html
<div class="field-block">
  <label class="field-label" for="text-2">Input (text 2)*</label>
  <input type="text" id="text-2" class="field-input" />
  <small class="field-help">Add you description here</small>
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

---

## Credits

- [TailwindCSS](https://tailwindcss.com/) and [TailwindCSS Forms](https://github.com/tailwindlabs/tailwindcss-forms)
