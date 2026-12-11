import { Product } from './types';

function getAdminToken(): string | null {
  return sessionStorage.getItem('adminSessionToken');
}

function authHeaders(): Record<string, string> {
  const token = getAdminToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let message = `Permintaan gagal (${res.status})`;
    try {
      const body = await res.json();
      if (body?.message) message = body.message;
    } catch {
      // response tidak berbentuk JSON, biarkan pesan default
    }
    throw new Error(message);
  }
  if (res.status === 204) return undefined as unknown as T;
  return res.json();
}

// =========================================================
// PRODUCTS (publik)
// =========================================================

export async function fetchPublicProducts(): Promise<Product[]> {
  const res = await fetch('/api/products');
  return handleResponse<Product[]>(res);
}

// =========================================================
// PRODUCTS (admin — butuh token)
// =========================================================

export async function fetchAdminProducts(): Promise<Product[]> {
  const res = await fetch('/api/admin/products', { headers: { ...authHeaders() } });
  return handleResponse<Product[]>(res);
}

export async function createProductApi(data: Partial<Product>): Promise<Product> {
  const res = await fetch('/api/admin/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(data)
  });
  return handleResponse<Product>(res);
}

export async function updateProductApi(id: number, data: Partial<Product>): Promise<Product> {
  const res = await fetch(`/api/admin/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(data)
  });
  return handleResponse<Product>(res);
}

export async function deleteProductApi(id: number): Promise<void> {
  const res = await fetch(`/api/admin/products/${id}`, {
    method: 'DELETE',
    headers: { ...authHeaders() }
  });
  return handleResponse<void>(res);
}

// =========================================================
// UPLOAD FOTO — kirim file asli ke backend (bukan base64 lagi)
// =========================================================

export async function uploadProductImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append('image', file);

  const res = await fetch('/api/admin/upload-image', {
    method: 'POST',
    headers: { ...authHeaders() }, // JANGAN set Content-Type manual untuk FormData
    body: formData
  });
  const data = await handleResponse<{ url: string }>(res);
  return data.url;
}

// =========================================================
// ORDERS (admin)
// =========================================================

export async function fetchAdminOrders(): Promise<any[]> {
  const res = await fetch('/api/admin/orders', { headers: { ...authHeaders() } });
  return handleResponse<any[]>(res);
}
