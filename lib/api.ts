const API_URL = process.env.NEXT_PUBLIC_API_URL;

if (!API_URL && typeof window === 'undefined') {
  // Averti au build/démarrage serveur si la variable manque
  console.warn('⚠️  NEXT_PUBLIC_API_URL non définie — voir .env.local.example');
}

export async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error(`Erreur API (${res.status}) sur ${path}`);
  }

  return res.json();
}

export interface Zone {
  id: string;
  nom: string;
  quartier?: string;
  actif: boolean;
}

export function getZones() {
  return apiFetch<Zone[]>('/zones');
}
