import { useMemo, useState } from 'react'
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  CssBaseline,
  ThemeProvider,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Chip,
  Stack,
  CircularProgress,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import RefreshIcon from '@mui/icons-material/Refresh'
import ChecklistIcon from '@mui/icons-material/Checklist'
import dayjs from 'dayjs'

import theme from './theme'
import { useTasks } from './hooks/useTasks'
import TaskList from './components/TaskList'
import TaskForm from './components/TaskForm'
import FilterBar from './components/FilterBar'

const priorityWeight = { alta: 3, media: 2, baja: 1 }

export default function App() {
  const {
    tasks,
    loading,
    error,
    addTask,
    updateTask,
    deleteTask,
    toggleStatus,
    refetch,
  } = useTasks()

  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [snack, setSnack] = useState({ open: false, message: '', severity: 'success' })
  const [filters, setFilters] = useState({
    search: '',
    estado: 'todos',
    prioridad: 'todas',
    orden: 'recientes',
  })

  const showSnack = (message, severity = 'success') =>
    setSnack({ open: true, message, severity })

  const handleNew = () => {
    setEditing(null)
    setFormOpen(true)
  }

  const handleEdit = (task) => {
    setEditing(task)
    setFormOpen(true)
  }

  const handleSubmit = async (data) => {
    try {
      if (editing) {
        await updateTask(editing.id, data)
        showSnack('Tarea actualizada correctamente')
      } else {
        await addTask(data)
        showSnack('Tarea creada correctamente')
      }
    } catch (err) {
      showSnack(err.message || 'Error al guardar la tarea', 'error')
    }
  }

  const confirmDelete = async () => {
    if (!deleteTarget) return
    try {
      await deleteTask(deleteTarget.id)
      showSnack('Tarea eliminada')
    } catch (err) {
      showSnack(err.message || 'Error al eliminar', 'error')
    } finally {
      setDeleteTarget(null)
    }
  }

  const handleToggle = async (id) => {
    try {
      await toggleStatus(id)
    } catch (err) {
      showSnack(err.message || 'Error al cambiar estado', 'error')
    }
  }

  const filtered = useMemo(() => {
    let result = [...tasks]
    if (filters.search.trim()) {
      const q = filters.search.toLowerCase()
      result = result.filter(
        (t) =>
          t.titulo.toLowerCase().includes(q) ||
          (t.descripcion || '').toLowerCase().includes(q)
      )
    }
    if (filters.estado !== 'todos') {
      result = result.filter((t) => t.estado === filters.estado)
    }
    if (filters.prioridad !== 'todas') {
      result = result.filter((t) => t.prioridad === filters.prioridad)
    }
    switch (filters.orden) {
      case 'antiguas':
        result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
        break
      case 'prioridad':
        result.sort(
          (a, b) =>
            (priorityWeight[b.prioridad] || 0) -
            (priorityWeight[a.prioridad] || 0)
        )
        break
      case 'fechaLimite':
        result.sort((a, b) => {
          if (!a.fechaLimite) return 1
          if (!b.fechaLimite) return -1
          return new Date(a.fechaLimite) - new Date(b.fechaLimite)
        })
        break
      default:
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    }
    return result
  }, [tasks, filters])

  const stats = useMemo(() => {
    const total = tasks.length
    const completadas = tasks.filter((t) => t.estado === 'completada').length
    const pendientes = tasks.filter((t) => t.estado === 'pendiente').length
    const enProgreso = tasks.filter((t) => t.estado === 'en_progreso').length
    const vencidas = tasks.filter(
      (t) =>
        t.fechaLimite &&
        t.estado !== 'completada' &&
        dayjs(t.fechaLimite).isBefore(dayjs(), 'day')
    ).length
    return { total, completadas, pendientes, enProgreso, vencidas }
  }, [tasks])

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <AppBar position="sticky" elevation={0} sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Toolbar>
            <ChecklistIcon sx={{ mr: 1.5 }} />
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              Gestor de Tareas
            </Typography>
            <Button
              color="inherit"
              startIcon={<RefreshIcon />}
              onClick={refetch}
              sx={{ mr: 1 }}
            >
              Recargar
            </Button>
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              onClick={handleNew}
            >
              Nueva tarea
            </Button>
          </Toolbar>
        </AppBar>

        <Container maxWidth="lg" sx={{ py: 4, flexGrow: 1 }}>
          <Stack
            direction="row"
            spacing={1}
            flexWrap="wrap"
            useFlexGap
            sx={{ mb: 3 }}
          >
            <Chip label={`Total: ${stats.total}`} />
            <Chip label={`Pendientes: ${stats.pendientes}`} color="default" />
            <Chip label={`En progreso: ${stats.enProgreso}`} color="info" />
            <Chip label={`Completadas: ${stats.completadas}`} color="success" />
            {stats.vencidas > 0 && (
              <Chip label={`Vencidas: ${stats.vencidas}`} color="error" />
            )}
          </Stack>

          <FilterBar filters={filters} onChange={setFilters} />

          {error && (
            <Alert severity="error" sx={{ mb: 2 }} onClose={() => refetch()}>
              {error}
            </Alert>
          )}

          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
              <CircularProgress />
            </Box>
          ) : (
            <TaskList
              tasks={filtered}
              onEdit={handleEdit}
              onDelete={setDeleteTarget}
              onToggleStatus={handleToggle}
            />
          )}
        </Container>

        <Box
          component="footer"
          sx={{
            py: 2,
            textAlign: 'center',
            color: 'text.secondary',
            borderTop: 1,
            borderColor: 'divider',
          }}
        >
          <Typography variant="caption">
            Gestor de Tareas · React + MUI · API Laravel + MySQL
          </Typography>
        </Box>
      </Box>

      <TaskForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSubmit}
        initialData={editing}
      />

      <Dialog open={!!deleteTarget} onClose={() => setDeleteTarget(null)}>
        <DialogTitle>¿Eliminar tarea?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Vas a eliminar permanentemente <strong>{deleteTarget?.titulo}</strong>. Esta acción no se puede deshacer.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteTarget(null)}>Cancelar</Button>
          <Button onClick={confirmDelete} color="error" variant="contained">
            Eliminar
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snack.open}
        autoHideDuration={3000}
        onClose={() => setSnack((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity={snack.severity}
          variant="filled"
          onClose={() => setSnack((s) => ({ ...s, open: false }))}
        >
          {snack.message}
        </Alert>
      </Snackbar>
    </ThemeProvider>
  )
}
