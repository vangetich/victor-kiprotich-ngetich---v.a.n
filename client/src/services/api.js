const request = async (url, options = {}) => {
  const isFormData = options.body instanceof FormData;

  const res = await fetch(url, {
    credentials: 'include',
    headers: {
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
};

export const api = {
  getHealth: async () => {
    const res = await fetch('/api/health', { credentials: 'include' });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, ...data };
  },

  getProfile: () => request('/api/profile'),
  updateProfile: (payload) =>
    request('/api/profile', { method: 'PATCH', body: JSON.stringify(payload) }),

  getProjects: () => request('/api/projects'),
  getProjectBySlug: (slug) => request(`/api/projects/${slug}`),
  createProject: (payload) =>
    request('/api/projects', { method: 'POST', body: JSON.stringify(payload) }),
  updateProject: (id, payload) =>
    request(`/api/projects/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  deleteProject: (id) => request(`/api/projects/${id}`, { method: 'DELETE' }),

  uploadHeroImage: (file) => {
    const formData = new FormData();
    formData.append('image', file);
    return request('/api/upload/single', { method: 'POST', body: formData });
  },
  uploadGalleryImages: (files) => {
    const formData = new FormData();
    files.forEach((file) => formData.append('images', file));
    return request('/api/upload/gallery', { method: 'POST', body: formData });
  },
  deleteUploadedImage: (publicId) =>
    request('/api/upload', { method: 'DELETE', body: JSON.stringify({ publicId }) }),

  sendInquiry: (payload) =>
    request('/api/inquiries', { method: 'POST', body: JSON.stringify(payload) }),
  getInquiries: () => request('/api/inquiries'),
  updateInquiryStatus: (id, status) =>
    request(`/api/inquiries/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  deleteInquiry: (id) => request(`/api/inquiries/${id}`, { method: 'DELETE' }),

  login: (credentials) =>
    request('/api/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  logout: () => request('/api/auth/logout', { method: 'POST' }),
  getSession: () => request('/api/auth/me'),
  changePassword: (payload) =>
    request('/api/auth/change-password', { method: 'POST', body: JSON.stringify(payload) }),
};
