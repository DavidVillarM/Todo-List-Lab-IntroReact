import { useState } from 'react'
import { Box, TextField, Button } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'

interface TaskInputProps {
	onAdd: (text: string) => void
}

export function TaskInput({ onAdd }: TaskInputProps) {
	const [input, setInput] = useState('')

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		const trimmed = input.trim()
		if (trimmed === '') return
		onAdd(trimmed)
		setInput('')
	}

	return (
		<Box
			component="form"
			onSubmit={handleSubmit}
			sx={{ display: 'flex', gap: 1.5, alignItems: 'stretch' }}
		>
			<TextField
				fullWidth
				size="small"
				placeholder="Nueva tarea..."
				value={input}
				onChange={(e) => setInput(e.target.value)}
				variant="outlined"
			/>
			<Button
				type="submit"
				variant="contained"
				startIcon={<AddIcon />}
				sx={{ px: 2.5, whiteSpace: 'nowrap' }}
			>
				Agregar
			</Button>
		</Box>
	)
}
