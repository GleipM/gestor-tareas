import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Chip,
  IconButton,
  Stack,
  Box,
  Tooltip,
} from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked'
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty'
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'
import dayjs from 'dayjs'

const priorityColor = {
  alta: 'error',
  media: 'warning',
  baja: 'info',
}

const statusConfig = {
  pendiente: { label: 'Pendiente', color: 'default', icon: RadioButtonUncheckedIcon },
  en_progreso: { label: 'En progreso', color: 'info', icon: HourglassEmptyIcon },
  completada: { label: 'Completada', color: 'success', icon: CheckCircleIcon },
}

export default function TaskItem({ task, onEdit, onDelete, onToggleStatus }) {
  const status = statusConfig[task.estado] || statusConfig.pendiente
  const StatusIcon = status.icon
  const isOverdue =
    task.fechaLimite &&
    task.estado !== 'completada' &&
    dayjs(task.fechaLimite).isBefore(dayjs(), 'day')

  return (
    <Card
      elevation={2}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        opacity: task.estado === 'completada' ? 0.75 : 1,
        borderLeft: 4,
        borderColor: `${priorityColor[task.prioridad]}.main`,
        transition: 'transform 0.15s ease, box-shadow 0.15s ease',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: 6,
        },
      }}
    >
      <CardContent sx={{ flexGrow: 1 }}>
        <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
          <Chip
            size="small"
            label={`Prioridad: ${task.prioridad}`}
            color={priorityColor[task.prioridad]}
            variant="outlined"
          />
          <Chip
            size="small"
            label={status.label}
            color={status.color}
            icon={<StatusIcon sx={{ fontSize: 16 }} />}
          />
        </Stack>
        <Typography
          variant="h6"
          sx={{
            mb: 1,
            textDecoration:
              task.estado === 'completada' ? 'line-through' : 'none',
          }}
        >
          {task.titulo}
        </Typography>
        {task.descripcion && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mb: 2,
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
            }}
          >
            {task.descripcion}
          </Typography>
        )}
        {task.fechaLimite && (
          <Stack direction="row" alignItems="center" spacing={0.5}>
            <CalendarMonthIcon
              fontSize="small"
              color={isOverdue ? 'error' : 'action'}
            />
            <Typography
              variant="caption"
              color={isOverdue ? 'error' : 'text.secondary'}
              sx={{ fontWeight: isOverdue ? 700 : 400 }}
            >
              {dayjs(task.fechaLimite).format('DD/MM/YYYY')}
              {isOverdue && ' · vencida'}
            </Typography>
          </Stack>
        )}
      </CardContent>
      <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 1.5 }}>
        <Tooltip title="Avanzar estado">
          <IconButton
            color={status.color === 'default' ? 'primary' : status.color}
            size="small"
            onClick={() => onToggleStatus(task.id)}
          >
            <StatusIcon />
          </IconButton>
        </Tooltip>
        <Box>
          <Tooltip title="Editar">
            <IconButton size="small" onClick={() => onEdit(task)}>
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Eliminar">
            <IconButton
              size="small"
              color="error"
              onClick={() => onDelete(task)}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      </CardActions>
    </Card>
  )
}
