// Backend serverga so'rov yuborish uchun markaziy joy.
// E'TIBOR: bu yerda HECH QANDAY API kalit yo'q - kalit faqat backendda saqlanadi.

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

async function request(path) {
  const res = await fetch(`${API_BASE}${path}`);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `So'rov muvaffaqiyatsiz: ${res.status}`);
  }
  return res.json();
}

export function searchVideos(query, pageToken) {
  const params = new URLSearchParams();
  if (query) params.append('q', query);
  if (pageToken) params.append('pageToken', pageToken);
  return request(`/youtube/search?${params.toString()}`);
}

export function getTrending(pageToken) {
  const params = new URLSearchParams();
  if (pageToken) params.append('pageToken', pageToken);
  return request(`/youtube/trending?${params.toString()}`);
}

export function getVideo(id) {
  return request(`/youtube/video/${id}`);
}

export function getComments(id, pageToken) {
  const params = new URLSearchParams();
  if (pageToken) params.append('pageToken', pageToken);
  return request(`/youtube/comments/${id}?${params.toString()}`);
}

export function getRelatedVideos(id) {
  return request(`/youtube/related/${id}`);
}
