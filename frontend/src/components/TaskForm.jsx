import { useEffect, useState } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Stack,
  Box,
} from '@mui/material'
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import dayjs from 'dayjs'

const initialState = {
  titulo: '',
  descripcion: '',
  prioridad: 'media',
  estado: 'pendiente',
  fechaLimite: null,
}

export default function TaskForm({ open, onClose, onSubmit, initialData }) {
  const [form, setForm] = useState(initialState)
  const [errors, setErrors] = useState({})
  const isEdit = Boolean(initialData)

  useEffect(() => {
    if (open) {
      if (initialData) {
        setForm({
          titulo: initialData.titulo || '',
          descripcion: initialData.descripcion || '',
          prioridad: initialData.prioridad || 'media',
          estado: initialData.estado || 'pendiente',
          fechaLimite: initialData.fechaLimite || null,
        })
      } else {
        setForm(initialState)
      }
      setErrors({})
    }
  }, [open, initialData])

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const validate = () => {
    const errs = {}
    if (!form.titulo.trim()) errs.titulo = 'El título es obligatorio'
    else if (form.titulo.trim().length < 3)
      errs.titulo = 'Debe tener al menos 3 caracteres'
    if (form.descripcion && form.descripcion.length > 500)
      errs.descripcion = 'Máximo 500 caracteres'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = () => {
    if (!validate()) return
    onSubmit(form)
    onClose()
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
        <DialogTitle>{isEdit ? 'Editar tarea' : 'Nueva tarea'}</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 1 }}>
            <Stack spacing={2.5}>
              <TextField
                label="Título"
                value={form.titulo}
                onChange={handleChange('titulo')}
                error={!!errors.titulo}
                helperText={errors.titulo}
                fullWidth
                autoFocus
                required
              />
              <TextField
                label="Descripción"
                value={form.descripcion}
                onChange={handleChange('descripcion')}
                error={!!errors.descripcion}
                helperText={
                  errors.descripcion || `${form.descripcion.length}/500`
                }
                fullWidth
                multiline
                rows={3}
              />
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <TextField
                  select
                  label="Prioridad"
                  value={form.prioridad}
                  onChange={handleChange('prioridad')}
                  fullWidth
                >
                  <MenuItem value="baja">Baja</MenuItem>
                  <MenuItem value="media">Media</MenuItem>
                  <MenuItem value="alta">Alta</MenuItem>
                </TextField>
                <TextField
                  select
                  label="Estado"
                  value={form.estado}
                  onChange={handleChange('estado')}
                  fullWidth
                >
                  <MenuItem value="pendiente">Pendiente</MenuItem>
                  <MenuItem value="en_progreso">En progreso</MenuItem>
                  <MenuItem value="completada">Completada</MenuItem>
                </TextField>
              </Stack>
              <DatePicker
                label="Fecha límite"
                value={form.fechaLimite ? dayjs(form.fechaLimite) : null}
                onChange={(value) =>
                  setForm((prev) => ({
                    ...prev,
                    fechaLimite: value ? value.toISOString() : null,
                  }))
                }
                slotProps={{
                  textField: { fullWidth: true },
                  field: { clearable: true },
                }}
              />
            </Stack>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} color="inherit">
            Cancelar
          </Button>
          <Button onClick={handleSubmit} variant="contained">
            {isEdit ? 'Guardar cambios' : 'Crear tarea'}
          </Button>
        </DialogActions>
      </Dialog>
    </LocalizationProvider>
  )
}
