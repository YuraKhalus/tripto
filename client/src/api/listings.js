async function request(url) {
  const res = await fetch(url);

  const body = await res.json().catch(() => ({}));

  if (!res.ok) {
    const error = new Error(body.error || `HTTP ${res.status}`);
    error.status = res.status;
    throw error;
  }

  return body;
}

export function getListings({ page = 1, limit = 12 } = {}) {
  return request(`/api/listings?page=${page}&limit=${limit}`);
}

export function getListing(id) {
  return request(`/api/listings/${id}`);
}
