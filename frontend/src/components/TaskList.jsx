import { Grid, Box, Typography, Paper } from '@mui/material'
import InboxIcon from '@mui/icons-material/Inbox'
import TaskItem from './TaskItem'

export default function TaskList({ tasks, onEdit, onDelete, onToggleStatus }) {
  if (tasks.length === 0) {
    return (
      <Paper
        variant="outlined"
        sx={{
          p: 6,
          textAlign: 'center',
          borderStyle: 'dashed',
          bgcolor: 'transparent',
        }}
      >
        <InboxIcon sx={{ fontSize: 60, color: 'text.secondary', mb: 1 }} />
        <Typography variant="h6" color="text.secondary">
          No hay tareas para mostrar
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Crea tu primera tarea con el botón "Nueva tarea".
        </Typography>
      </Paper>
    )
  }

  return (
    <Grid container spacing={2}>
      {tasks.map((task) => (
        <Grid item xs={12} sm={6} md={4} key={task.id}>
          <TaskItem
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
            onToggleStatus={onToggleStatus}
          />
        </Grid>
      ))}
    </Grid>
  )
}
