import { secureFetch } from './secureFetch'
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

const handleError = async (response: Response, backupResponse: string) => {
  try {
    const data = await response.json()
    throw new Error(data.error || backupResponse)
  } catch (e) {
    throw new Error(e instanceof Error ? e.message : backupResponse)
  }
}

export interface Reaction {
    reaction: 'heart' | 'fire' | 'like';
    reactor: string;
}

export interface GetPhotoResponse {
  id: string;
  creator: string;
  presignedUrl: string;
  reactions: Reaction[];
  dateTaken: string;
}

export interface UpdateReactionPayload {
  action: "add" | "remove";
  reaction: "heart" | "fire" | "like";
  reactor: string;
}

export const getPullupPhotos = async (pullupId: string) => {
  const response = await secureFetch(`${API_URL}/pullups/${pullupId}/photos`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  })
  if (!response.ok) await handleError(response, 'Failed to get pullup photos')
  return response.json()
}

export const uploadPhotoToPullup = async (pullupId: string, file: File, userId: string, dateTaken: string) => {
  const createImage = async () => {
    const payload = {
      'mimeType': file.type,
      'fileSize': file.size,
      'creator': userId,
      dateTaken
    } 
    const response = await secureFetch(`${API_URL}/pullups/${pullupId}/photos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload)
    })
    if (!response.ok) await handleError(response, 'Failed to get presigned url for image upload')
    return response.json();
  }

  const uploadPhotoToStorageService = async () => {
    const formData = new FormData();
    Object.entries(fields).forEach(([key, value]) => {
      formData.append(key, value);
    });
    formData.append("file", file);

    const response = await fetch(url, {
      method: "POST",
      body: formData
    });

    if (!response.ok) await handleError(response, 'Failed to get presigned url for image upload');
  }

  const {presignedUrl} = await createImage();
  const {url, fields} : {url: string, fields: {[key: string] : any}} = presignedUrl;
  await uploadPhotoToStorageService();
}

export const deletePhoto = async (photoId: string) => {
  const response = await secureFetch(`${API_URL}/photos/${photoId}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
  })
  if (!response.ok) await handleError(response, 'Failed to delete photo')
  return response.json()
}

export const getPhoto = async (photoId: string) => {
  const response = await secureFetch(`${API_URL}/photos/${photoId}`)
  if (!response.ok) await handleError(response, 'Failed to get photo')
  return response.json()
}

export const getReaction = async (photoId: string) => {
  const response = await secureFetch(`${API_URL}/photos/${photoId}/reactions`);
  if (!response.ok) await handleError(response, 'Failed to get reactions for photo')
  return response.json()
}

export const updateReaction = async (photoId: string, payload: UpdateReactionPayload) => {
  const response = await secureFetch(`${API_URL}/photos/${photoId}/reactions`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload)
  })
  if (!response.ok) await handleError(response, 'Failed to update reaction')
  return response.json()
}

export const fetchPullupCoverPhoto = async (pullupId: string, setCoverPhoto: React.Dispatch<React.SetStateAction<string>>) => {
  const photos : GetPhotoResponse[] = await getPullupPhotos(pullupId);
  if (photos.length > 0) {
    setCoverPhoto(photos[0].presignedUrl);
  }
}