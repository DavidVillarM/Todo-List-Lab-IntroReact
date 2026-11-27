import { ToggleButton, ToggleButtonGroup } from '@mui/material'
import type { TaskFilter } from '../types'

interface FilterBarProps {
	filter: TaskFilter
	onChange: (filter: TaskFilter) => void
}

export function FilterBar({ filter, onChange }: FilterBarProps) {
	return (
		<ToggleButtonGroup
			value={filter}
			exclusive
			onChange={(_e, value: TaskFilter | null) => {
				if (value !== null) onChange(value)
			}}
			size="small"
			fullWidth
			aria-label="Filtrar tareas"
		>
			<ToggleButton value="all">Todas</ToggleButton>
			<ToggleButton value="pending">Pendientes</ToggleButton>
			<ToggleButton value="done">Completadas</ToggleButton>
		</ToggleButtonGroup>
	)
}
