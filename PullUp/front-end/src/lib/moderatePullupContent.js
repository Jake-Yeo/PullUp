import { Filter } from 'bad-words'

const filter = new Filter()

const isBootstrapped = false 

function bootstrapFilter() {
  if (isBootstrapped) {
    return
  }
  
  filter.addWords(
    'arson',
    'theft',
    'asshole',
    'fuck',
    'bitch',
    'shit',
    'cunt',
    'dick',
  )
  
  isBootstrapped = true
}

export function moderatePullupContent({ title, description }) {
  if (!isBootstrapped) {
    bootstrapFilter()
  }

  const fieldErrors = {}

  if (title && filter.isProfane(title)) {
    fieldErrors.title = "Title contains language that isn't allowed."
  }

  if (description && filter.isProfane(description)) {
    fieldErrors.description = "Description contains language that isn't allowed."
  }

  return {
    ok: Object.keys(fieldErrors).length === 0,
    fieldErrors,
  }
}
