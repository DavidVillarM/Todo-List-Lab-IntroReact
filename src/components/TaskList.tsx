import { List, Typography, Box } from '@mui/material'
import { AnimatePresence } from 'framer-motion'
import { TaskItem } from './TaskItem'
import type { Task } from '../types'

interface TaskListProps {
	tasks: Task[]
	onToggle: (id: number) => void
	onRemove: (id: number) => void
}

export function TaskList({ tasks, onToggle, onRemove }: TaskListProps) {
	if (tasks.length === 0) {
		return (
			<Box sx={{ py: 4, textAlign: 'center' }}>
				<Typography color="text.secondary">
					No hay tareas para mostrar.
				</Typography>
			</Box>
		)
	}

	return (
		<List disablePadding sx={{ mt: 1 }}>
			<AnimatePresence mode="popLayout">
				{tasks.map((task) => (
					<TaskItem
						key={task.id}
						task={task}
						onToggle={onToggle}
						onRemove={onRemove}
					/>
				))}
			</AnimatePresence>
		</List>
	)
}
