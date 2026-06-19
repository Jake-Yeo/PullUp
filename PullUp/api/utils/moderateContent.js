import { Filter } from 'bad-words'

const filter = new Filter()

/**
 * @param {{ title?: string, description?: string }} fields
 * @returns {{ field: 'title' | 'description', message: string }[]}
 */
export function moderatePullupFields({ title, description }) {
  const violations = []

  if (title && filter.isProfane(title)) {
    violations.push({
      field: 'title',
      message: "Title contains language that isn't allowed.",
    })
  }

  if (description && filter.isProfane(description)) {
    violations.push({
      field: 'description',
      message: "Description contains language that isn't allowed.",
    })
  }

  return violations
}
