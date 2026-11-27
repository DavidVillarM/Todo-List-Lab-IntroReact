export interface Task {
	id: number
	text: string
	done: boolean
}

export type TaskFilter = 'all' | 'pending' | 'done'
