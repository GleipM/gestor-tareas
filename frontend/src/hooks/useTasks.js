import { useCallback, useEffect, useState } from 'react'
import { tasksApi } from '../api/client'

// Convierte la respuesta del API (snake_case) al formato del frontend (camelCase)
const fromApi = (t) => ({
  id: t.id,
  titulo: t.titulo,
  descripcion: t.descripcion ?? '',
  prioridad: t.prioridad,
  estado: t.estado,
  fechaLimite: t.fecha_limite,
  createdAt: t.created_at,
  updatedAt: t.updated_at,
})

const toApi = (data) => ({
  titulo: data.titulo,
  descripcion: data.descripcion,
  prioridad: data.prioridad,
  estado: data.estado,
  fecha_limite: data.fechaLimite,
})

export const useTasks = () => {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchTasks = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await tasksApi.list()
      // Laravel suele responder { data: [...] } o array directo; soportamos ambos
      const list = Array.isArray(data) ? data : data?.data ?? []
      setTasks(list.map(fromApi))
    } catch (err) {
      setError(err.message || 'Error al cargar tareas')
      setTasks([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchTasks()
  }, [fetchTasks])

  const addTask = useCallback(async (data) => {
    const created = await tasksApi.create(toApi(data))
    const task = fromApi(created.data ?? created)
    setTasks((prev) => [task, ...prev])
    return task
  }, [])

  const updateTask = useCallback(async (id, data) => {
    const updated = await tasksApi.update(id, toApi(data))
    const task = fromApi(updated.data ?? updated)
    setTasks((prev) => prev.map((t) => (t.id === id ? task : t)))
  }, [])

  const deleteTask = useCallback(async (id) => {
    await tasksApi.remove(id)
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const toggleStatus = useCallback(
    async (id) => {
      const task = tasks.find((t) => t.id === id)
      if (!task) return
      const next =
        task.estado === 'pendiente'
          ? 'en_progreso'
          : task.estado === 'en_progreso'
          ? 'completada'
          : 'pendiente'
      await updateTask(id, { ...task, estado: next })
    },
    [tasks, updateTask]
  )

  return {
    tasks,
    loading,
    error,
    addTask,
    updateTask,
    deleteTask,
    toggleStatus,
    refetch: fetchTasks,
  }
}
