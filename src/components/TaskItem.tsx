import {
	ListItem,
	ListItemButton,
	ListItemIcon,
	ListItemText,
	Checkbox,
	IconButton,
} from '@mui/material'
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined'
import { motion } from 'framer-motion'
import type { Task } from '../types'

interface TaskItemProps {
	task: Task
	onToggle: (id: number) => void
	onRemove: (id: number) => void
}

export function TaskItem({ task, onToggle, onRemove }: TaskItemProps) {
	return (
		<ListItem
			component={motion.li}
			layout
			initial={{ opacity: 0, y: -12 }}
			animate={{ opacity: 1, y: 0 }}
			exit={{ opacity: 0, x: 40, height: 0, marginBottom: 0 }}
			transition={{ duration: 0.22 }}
			disablePadding
			secondaryAction={
				<IconButton
					edge="end"
					aria-label="Eliminar tarea"
					onClick={() => onRemove(task.id)}
					color="error"
					size="small"
				>
					<DeleteOutlinedIcon />
				</IconButton>
			}
			sx={{
				mb: 1,
				bgcolor: 'background.paper',
				borderRadius: 2,
				border: '1px solid',
				borderColor: 'divider',
				overflow: 'hidden',
			}}
		>
			<ListItemButton onClick={() => onToggle(task.id)} dense sx={{ py: 1 }}>
				<ListItemIcon sx={{ minWidth: 40 }}>
					<Checkbox
						edge="start"
						checked={task.done}
						tabIndex={-1}
						disableRipple
						color="primary"
					/>
				</ListItemIcon>
				<ListItemText
					primary={task.text}
					slotProps={{
						primary: {
							sx: {
								textDecoration: task.done ? 'line-through' : 'none',
								color: task.done ? 'text.secondary' : 'text.primary',
							},
						},
					}}
				/>
			</ListItemButton>
		</ListItem>
	)
}
