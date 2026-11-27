import { useState } from 'react'
import {
	Container,
	Paper,
	Typography,
	Box,
	Stack,
} from '@mui/material'
import ChecklistRtlIcon from '@mui/icons-material/ChecklistRtl'
import { useLocalStorage } from './hooks/useLocalStorage'
import { TaskInput } from './components/TaskInput'
import { FilterBar } from './components/FilterBar'
import { TaskList } from './components/TaskList'
import type { Task, TaskFilter } from './types'

function App() {
	const [tasks, setTasks] = useLocalStorage<Task[]>('todo-tasks', [])
	const [filter, setFilter] = useState<TaskFilter>('all')

	const addTask = (text: string) => {
		const newTask: Task = {
			id: Date.now(),
			text,
			done: false,
		}
		setTasks([newTask, ...tasks])
	}

	const toggleTask = (id: number) => {
		setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
	}

	const removeTask = (id: number) => {
		setTasks(tasks.filter((task) => task.id !== id))
	}

	const filteredTasks = tasks.filter((task) => {
		if (filter === 'pending') return !task.done
		if (filter === 'done') return task.done
		return true
	})

	return (
		<Box
			sx={{
				minHeight: '100vh',
				py: { xs: 3, sm: 6 },
				px: 2,
				background: 'linear-gradient(160deg, #e8f4f3 0%, #f0f4f3 40%, #f7efe9 100%)',
			}}
		>
			<Container maxWidth="sm">
				<Paper
					elevation={0}
					sx={{
						p: { xs: 2.5, sm: 4 },
						border: '1px solid',
						borderColor: 'divider',
						boxShadow: '0 8px 32px rgba(13, 115, 119, 0.08)',
					}}
				>
					<Stack spacing={3}>
						<Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
							<ChecklistRtlIcon color="primary" sx={{ fontSize: 36 }} />
							<Typography variant="h4" component="h1">
								Todo List
							</Typography>
						</Box>

						<TaskInput onAdd={addTask} />

						<FilterBar filter={filter} onChange={setFilter} />

						<TaskList
							tasks={filteredTasks}
							onToggle={toggleTask}
							onRemove={removeTask}
						/>
					</Stack>
				</Paper>
			</Container>
		</Box>
	)
}

export default App
