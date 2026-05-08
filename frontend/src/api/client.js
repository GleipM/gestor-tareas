const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

async function request(path, options = {}) {
  const url = `${API_URL}${path}`
  const config = {
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...options.headers,
    },
    ...options,
  }
  if (config.body && typeof config.body !== 'string') {
    config.body = JSON.stringify(config.body)
  }

  let res
  try {
    res = await fetch(url, config)
  } catch (err) {
    throw new Error(
      'No se pudo conectar con el servidor. ¿El backend Laravel está corriendo en ' +
        API_URL +
        '?'
    )
  }

  if (!res.ok) {
    let message = `Error ${res.status}`
    try {
      const data = await res.json()
      if (data.message) message = data.message
      if (data.errors) {
        const first = Object.values(data.errors)[0]
        if (Array.isArray(first) && first[0]) message = first[0]
      }
    } catch {
      /* ignore */
    }
    throw new Error(message)
  }

  if (res.status === 204) return null
  return res.json()
}

export const tasksApi = {
  list: () => request('/tareas'),
  get: (id) => request(`/tareas/${id}`),
  create: (data) => request('/tareas', { method: 'POST', body: data }),
  update: (id, data) =>
    request(`/tareas/${id}`, { method: 'PUT', body: data }),
  remove: (id) => request(`/tareas/${id}`, { method: 'DELETE' }),
}
