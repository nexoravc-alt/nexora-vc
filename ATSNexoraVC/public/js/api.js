// Thin REST client for NexoraVC ATS backend.

async function request(url, options = {}) {
  const opts = { ...options };
  if (opts.body && !(opts.body instanceof FormData) && typeof opts.body === 'object') {
    opts.headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
    opts.body = JSON.stringify(opts.body);
  }
  const res = await fetch(url, opts);
  const contentType = res.headers.get('content-type') || '';
  const payload = contentType.includes('application/json') ? await res.json() : await res.text();
  if (!res.ok) {
    throw new Error((payload && payload.error) || `Request failed (${res.status})`);
  }
  return payload;
}

export const api = {
  bootstrap: () => request('/api/bootstrap'),
  getAnalytics: (jobId = 'all') => request(`/api/analytics?job_id=${encodeURIComponent(jobId)}`),
  getSettings: () => request('/api/settings'),
  saveSettings: (data) => request('/api/settings', { method: 'PUT', body: data }),
  clearDemo: () => request('/api/admin/clear-demo', { method: 'POST' }),
  getGmailStatus: () => request('/api/gmail/status'),
  syncGmail: (body = {}) => request('/api/gmail/sync', { method: 'POST', body }),

  listJobs: () => request('/api/jobs'),
  createJob: (data) => request('/api/jobs', { method: 'POST', body: data }),
  updateJob: (id, data) => request(`/api/jobs/${id}`, { method: 'PUT', body: data }),
  deleteJob: (id) => request(`/api/jobs/${id}`, { method: 'DELETE' }),
  rescoreJob: (id) => request(`/api/jobs/${id}/rescore`, { method: 'POST' }),

  listCandidates: () => request('/api/candidates'),
  getCandidate: (id) => request(`/api/candidates/${id}`),
  createCandidate: (data) => request('/api/candidates', { method: 'POST', body: data }),
  updateCandidate: (id, data) => request(`/api/candidates/${id}`, { method: 'PATCH', body: data }),
  deleteCandidate: (id) => request(`/api/candidates/${id}`, { method: 'DELETE' }),
  bulkCandidates: (data) => request('/api/candidates/bulk', { method: 'POST', body: data }),
  importBatch: (data) => request('/api/candidates/import-batch', { method: 'POST', body: data }),
  uploadCandidateResume: (id, formData) => request(`/api/candidates/${id}/resume`, { method: 'POST', body: formData }),
  addActivity: (id, data) => request(`/api/candidates/${id}/activities`, { method: 'POST', body: data }),
  parseCv: (data) => request('/api/parse-cv', { method: 'POST', body: data }),

  createInterview: (data) => request('/api/interviews', { method: 'POST', body: data }),
  updateInterview: (id, data) => request(`/api/interviews/${id}`, { method: 'PATCH', body: data }),
  deleteInterview: (id) => request(`/api/interviews/${id}`, { method: 'DELETE' }),

  createAssignment: (data) => request('/api/assignments', { method: 'POST', body: data }),
  updateAssignment: (id, data) => request(`/api/assignments/${id}`, { method: 'PATCH', body: data }),
  deleteAssignment: (id) => request(`/api/assignments/${id}`, { method: 'DELETE' }),

  createTemplate: (data) => request('/api/templates', { method: 'POST', body: data }),
  updateTemplate: (id, data) => request(`/api/templates/${id}`, { method: 'PUT', body: data }),
  deleteTemplate: (id) => request(`/api/templates/${id}`, { method: 'DELETE' })
};
