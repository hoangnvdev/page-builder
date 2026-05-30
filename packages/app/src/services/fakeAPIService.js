const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

export const fetchTemplatesFromAPI = async () => {
  const res = await fetch(`${API_BASE}/api/templates`);
  if (!res.ok) throw new Error('Failed to fetch templates');
  return res.json();
};

export const fetchTemplateByIdFromAPI = async (templateId) => {
  const res = await fetch(`${API_BASE}/api/templates/${templateId}`);
  if (!res.ok) throw new Error(`Template "${templateId}" not found`);
  return res.json();
};

export const fetchTemplatePreviewHTML = async (templateId) => {
  const res = await fetch(`${API_BASE}/api/templates/${templateId}`);
  if (!res.ok) throw new Error(`Template "${templateId}" not found`);
  const { id, name, icon } = await res.json();
  return { id, name, icon };
};
