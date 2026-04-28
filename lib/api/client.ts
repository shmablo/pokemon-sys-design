const BASE_URL = 'https://pokeapi.co/api/v2'

export async function apiClient<T>(
    endpoint: string,
): Promise<T> {
    const res = await fetch(`${BASE_URL}${endpoint}`);

    if (!res.ok){
        throw new Error('Failed to fetch data.');
    }

    return res.json();
}