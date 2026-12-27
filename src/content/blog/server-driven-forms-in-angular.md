---
title: 'Designing Server-Driven Forms in Angular'
description: 'How one dynamic form adapts to different regional requirements through a shared API.'
publishDate: 2026-12-26
draft: false
tags:
  - Angular
  - System Design
---

In this fictional example, Maya and Leo both select **Employed**. Region A asks Maya for her job title, while Region B asks Leo for his industry and employer.

We can put each regional rule in the Angular template.

```angular-html
@if (region === 'B' && employment.value === 'Employed') {
  <label>Employer name <input formControlName="employer" required /></label>
}
```

If the server starts enforcing this rule in Region A before the template changes, Maya gets **“Employer name is required”** for a field she can’t see.

An `employerRequired` flag would handle this field, but each new question would still need a template change.

## One request, different field lists

With a **server-driven form**, `GET /me/profile/fields` returns an ordered list of fields based on the account’s region and employment status.

Switch the simulated rule to **Region A** and watch `employer` move to Maya’s field list and form.

<figure id="profile-demo" class="not-prose my-7 scroll-mt-24 text-sm max-[380px]:-mx-3">
  <div class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/30 bg-primary/5 p-4 sm:px-5">
    <div id="employer-rule">
      <div class="mb-1 flex items-center gap-2 font-semibold text-primary">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M6 6.5h2M6 17.5h2"/></svg>
        Server rule for employees
      </div>
      <div class="font-medium sm:text-base">Where is an employer name required?</div>
    </div>
    <div role="radiogroup" aria-labelledby="employer-rule" class="grid w-full grid-cols-3 rounded-lg border bg-card p-1 text-center font-medium md:w-auto">
      <label class="cursor-pointer rounded-md py-2 has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary sm:px-4">
        <input type="radio" name="employer-regions" value="A" class="sr-only" />Region A
      </label>
      <label class="cursor-pointer rounded-md py-2 has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary sm:px-4">
        <input type="radio" name="employer-regions" value="B" class="sr-only" checked />Region B
      </label>
      <label class="cursor-pointer rounded-md py-2 has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary sm:px-4">
        <input type="radio" name="employer-regions" value="A,B" class="sr-only" />Both
      </label>
    </div>
  </div>
  <div aria-hidden="true" class="text-primary/60">
    <div class="mx-auto h-3 w-px bg-current"></div>
    <div class="mx-auto h-4 w-[calc(50%+0.25rem)] rounded-t-lg border-x border-t border-current sm:w-[calc(50%+0.5rem)]"></div>
  </div>
  <div class="grid grid-cols-2 gap-x-2 sm:gap-x-4">
    <div role="group" aria-labelledby="maya" data-account="maya" class="row-span-2 grid grid-rows-subgrid overflow-hidden rounded-xl border bg-card shadow-sm">
      <div class="border-b bg-primary/5 p-3 sm:px-5">
        <div id="maya" class="sm:flex sm:items-center sm:justify-between">
          <strong class="block text-base">Region A</strong>
          <span class="text-muted-foreground">Maya’s profile</span>
        </div>
        <div class="mb-1 mt-3 text-xs font-medium">Fields from the API</div>
        <div data-keys class="flex flex-wrap gap-1 font-mono text-xs text-primary"></div>
      </div>
      <div data-fields aria-live="polite" aria-relevant="additions removals" class="grid content-start gap-3 p-2.5 text-xs min-[380px]:text-sm sm:gap-4 sm:p-5"></div>
    </div>
    <div role="group" aria-labelledby="leo" data-account="leo" class="row-span-2 grid grid-rows-subgrid overflow-hidden rounded-xl border bg-card shadow-sm">
      <div class="border-b bg-primary/5 p-3 sm:px-5">
        <div id="leo" class="sm:flex sm:items-center sm:justify-between">
          <strong class="block text-base">Region B</strong>
          <span class="text-muted-foreground">Leo’s profile</span>
        </div>
        <div class="mb-1 mt-3 text-xs font-medium">Fields from the API</div>
        <div data-keys class="flex flex-wrap gap-1 font-mono text-xs text-primary"></div>
      </div>
      <div data-fields aria-live="polite" aria-relevant="additions removals" class="grid content-start gap-3 p-2.5 text-xs min-[380px]:text-sm sm:gap-4 sm:p-5"></div>
    </div>
  </div>
  <details class="mt-4">
    <summary class="cursor-pointer font-semibold text-primary">Compare the full JSON responses</summary>
    <div class="mt-3 grid gap-4 sm:grid-cols-2">
      <div><strong>Region A</strong><pre data-response="maya" class="mt-2 whitespace-pre-wrap rounded-lg bg-card p-3 text-xs leading-5"></pre></div>
      <div><strong>Region B</strong><pre data-response="leo" class="mt-2 whitespace-pre-wrap rounded-lg bg-card p-3 text-xs leading-5"></pre></div>
    </div>
  </details>
  <noscript>Enable JavaScript to try the profile form.</noscript>
</figure>
<script type="module" src="./profile.js"></script>

## How Angular builds the form

Angular applies the field list the same way on the first load and on refresh. `parseFields` checks for duplicate keys and unsupported field types before Angular updates the [FormRecord](https://angular.dev/guide/forms/typed-forms#formrecord).

```ts
applyFields(response: unknown) {
  const fields = parseFields(response)
  const keys = new Set(fields.map((field) => field.key))

  for (const key of Object.keys(this.form.controls)) {
    if (!keys.has(key)) this.form.removeControl(key, { emitEvent: false })
  }

  for (const field of fields) {
    const validators = field.required ? Validators.required : null
    const control = this.form.get([field.key])

    if (control) {
      control.setValidators(validators)
      control.updateValueAndValidity({ emitEvent: false })
    } else {
      this.form.addControl(
        field.key,
        new FormControl(field.value, { nonNullable: true, validators }),
        { emitEvent: false },
      )
    }
  }

  this.fields = fields
}
```

The template binds each control by `key`, and the shared component uses `kind` to choose a text box or dropdown.

```angular-html
@for (field of fields; track field.key) {
  <app-profile-field [field]="field" [control]="form.controls[field.key]" />
}
```

## When do we fetch the fields again?

The API marks employment with `refresh: true`. When Leo selects **Self-employed**, Angular sends `GET /me/profile/fields?employment=Self-employed` so the server can use his new selection before he saves.

Try it in the demo with the server rule set to **Region B**. Change Leo’s industry to **Healthcare**, then switch his employment to **Self-employed**. The new field list drops `employer`. Angular removes that control and keeps the existing `industry` control, so **Healthcare** stays selected.

On Save, the server can return updated fields alongside validation errors if the rules changed mid-edit.

## What if Region C needs both job title and industry?

```ts
const workFields = {
  A: ['jobTitle'],
  B: ['industry'],
  C: ['jobTitle', 'industry'],
}
```

Adding Region C takes one line of server configuration because Angular already knows how to render both fields.

## Conclusion

One Angular form can serve many markets and account types. With field types Angular already supports, you can change which questions users see and which answers are required in one place, without a frontend release.
