import {
  Paper,
  Stack,
  TextField,
  MenuItem,
  InputAdornment,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'

export default function FilterBar({ filters, onChange }) {
  const update = (field) => (e) =>
    onChange({ ...filters, [field]: e.target.value })

  return (
    <Paper sx={{ p: 2, mb: 3 }} elevation={1}>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
        <TextField
          placeholder="Buscar por título o descripción..."
          value={filters.search}
          onChange={update('search')}
          fullWidth
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
        <TextField
          select
          label="Estado"
          value={filters.estado}
          onChange={update('estado')}
          size="small"
          sx={{ minWidth: 160 }}
        >
          <MenuItem value="todos">Todos</MenuItem>
          <MenuItem value="pendiente">Pendiente</MenuItem>
          <MenuItem value="en_progreso">En progreso</MenuItem>
          <MenuItem value="completada">Completada</MenuItem>
        </TextField>
        <TextField
          select
          label="Prioridad"
          value={filters.prioridad}
          onChange={update('prioridad')}
          size="small"
          sx={{ minWidth: 160 }}
        >
          <MenuItem value="todas">Todas</MenuItem>
          <MenuItem value="alta">Alta</MenuItem>
          <MenuItem value="media">Media</MenuItem>
          <MenuItem value="baja">Baja</MenuItem>
        </TextField>
        <TextField
          select
          label="Ordenar"
          value={filters.orden}
          onChange={update('orden')}
          size="small"
          sx={{ minWidth: 180 }}
        >
          <MenuItem value="recientes">Más recientes</MenuItem>
          <MenuItem value="antiguas">Más antiguas</MenuItem>
          <MenuItem value="prioridad">Prioridad (alta → baja)</MenuItem>
          <MenuItem value="fechaLimite">Fecha límite</MenuItem>
        </TextField>
      </Stack>
    </Paper>
  )
}
