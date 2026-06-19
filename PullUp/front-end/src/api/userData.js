import { API_BASE_URL } from './apiBaseUrl'

async function parseJsonResponse(response) {
  try {
    return await response.json()
  } catch {
    return null
  }
}

async function requestUserResource(path, resourceLabel) {
  let response
  try {
    response = await fetch(`${API_BASE_URL}${path}`)
  } catch {
    throw new Error(
      'Could not reach the API. Make sure the backend is running.',
    )
  }

  if (!response.ok) {
    const data = await parseJsonResponse(response)
    const message = data?.error
      ? `Failed to load ${resourceLabel}: ${data.error}.`
      : `Failed to load ${resourceLabel}.`
    throw new Error(message)
  }

  return response.json()
}

export async function fetchFriends(userId) {
  const data = await requestUserResource(`/users/${userId}/friends`, 'friends')
  return data.map((user) => ({
    id: String(user._id),
    name: user.name,
  }))
}

export async function fetchSocialCircles(userId) {
  const data = await requestUserResource(`/users/${userId}/social_circles`, 'social circles')
  return data.map((circle) => ({
    id: String(circle._id),
    name: circle.name,
    memberIds: (circle.members ?? []).map((member) =>
      String(typeof member === 'object' ? member._id : member),
    ),
  }))
}
