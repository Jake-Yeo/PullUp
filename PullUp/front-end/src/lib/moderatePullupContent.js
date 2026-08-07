import { Filter } from 'bad-words'

const VIOLENCE_KEYWORDS = [
  'kill', 'killing', 'killer',
  'murder', 'murderer', 'assassinate', 'assassination',
  'weapon', 'gun', 'firearm', 'knife', 'stab', 'stabbing',
  'shoot', 'shooting', 'shooter', 'bomb', 'bombing',
  'terrorist', 'terrorism', 'suicide', 'self-harm',
]

const filter = new Filter()
filter.addWords(...VIOLENCE_KEYWORDS)

let isBootstrapped = false 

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
