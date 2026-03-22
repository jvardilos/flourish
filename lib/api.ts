const API_BASE = 'http://localhost:8080';

export async function fetchHome() {
  const res = await fetch(`${API_BASE}/api/home`);
  if (!res.ok) throw new Error('Failed to fetch home data');
  return res.json();
}

export async function fetchPodcasts() {
  const res = await fetch(`${API_BASE}/api/podcasts`);
  if (!res.ok) throw new Error('Failed to fetch podcasts');
  return res.json();
}
