const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';

const handleResponse = async (response) => {
  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.message || 'Error al comunicarse con el servidor');
  }
  return response.json();
};

export const fetchSkills = async () => {
  const res = await fetch(`${API_BASE_URL}/skills`);
  return handleResponse(res);
};

export const fetchProjects = async () => {
  const res = await fetch(`${API_BASE_URL}/projects`);
  return handleResponse(res);
};

export const fetchProjectBySlug = async (slug) => {
  const res = await fetch(`${API_BASE_URL}/projects/${slug}`);
  return handleResponse(res);
};

export const sendContactMessage = async (payload) => {
  const res = await fetch(`${API_BASE_URL}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return handleResponse(res);
};
