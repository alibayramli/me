// These fictional accounts and rules simulate the profile API in the article.
const accounts = {
  maya: { region: 'A', employment: 'Employed', jobTitle: 'Designer' },
  leo: { region: 'B', employment: 'Employed', industry: 'Technology' },
}

const workFields = { A: ['jobTitle'], B: ['industry'] }
const definitions = {
  employment: {
    label: 'Employment status',
    kind: 'select',
    options: ['Employed', 'Self-employed', 'Not working'],
    refresh: true,
  },
  jobTitle: { label: 'Job title', kind: 'text' },
  industry: {
    label: 'Industry',
    kind: 'select',
    options: ['Education', 'Healthcare', 'Technology'],
  },
  employer: { label: 'Employer name', kind: 'text' },
}

function profileFields(account, employerRegions, employment = account.employment) {
  const keys = ['employment']
  if (employment !== 'Not working') keys.push(...workFields[account.region])
  if (employment === 'Employed' && employerRegions.includes(account.region)) {
    keys.push('employer')
  }

  const answers = { ...account, employment }
  return keys.map((key) => ({
    key,
    ...definitions[key],
    required: true,
    value: answers[key] ?? '',
  }))
}

const demo = document.querySelector('#profile-demo')
const rule = demo.querySelector('[role="radiogroup"]')

function renderFields(rows, fields, refresh) {
  for (const row of Array.from(rows.children)) {
    if (!fields.some((field) => field.key === row.dataset.key)) row.remove()
  }

  for (const field of fields) {
    if (rows.querySelector(`[data-key="${field.key}"]`)) continue

    const row = document.createElement('label')
    row.dataset.key = field.key
    row.className =
      'grid min-w-0 gap-1.5 font-medium has-invalid:font-semibold has-invalid:text-primary'
    const input = document.createElement(field.kind === 'select' ? 'select' : 'input')
    input.className =
      'min-w-0 w-full rounded-md border bg-card px-1.5 py-2 font-normal text-foreground placeholder:text-muted-foreground invalid:border-primary invalid:bg-primary/5 focus:outline-primary sm:px-3 sm:text-base'
    input.name = field.key
    input.required = field.required
    input.autocomplete = 'off'
    if (field.kind === 'select') {
      for (const option of field.options) input.add(new Option(option, option))
    } else if (field.required) {
      input.placeholder = 'Required'
    }
    input.value = field.value
    if (field.refresh) input.addEventListener('change', refresh)
    row.append(field.label, input)
    rows.append(row)
  }
}

for (const profile of demo.querySelectorAll('[data-account]')) {
  const name = profile.dataset.account
  const keys = profile.querySelector('[data-keys]')
  const rows = profile.querySelector('[data-fields]')
  const response = demo.querySelector(`[data-response="${name}"]`)

  function refresh() {
    const employerRegions = rule.querySelector('input:checked').value.split(',')
    const employment = rows.querySelector('[name="employment"]')?.value
    const fields = profileFields(accounts[name], employerRegions, employment)
    keys.replaceChildren(
      ...fields.map((field) => {
        const key = document.createElement('span')
        key.className = 'rounded bg-primary/10 px-1.5 py-0.5'
        key.textContent = field.key
        return key
      }),
    )
    renderFields(rows, fields, refresh)
    response.textContent = JSON.stringify(fields, null, 2)
  }

  rule.addEventListener('change', refresh)
  refresh()
}
