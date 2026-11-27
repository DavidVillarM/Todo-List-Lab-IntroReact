import { useState, useEffect } from 'react'

/**
 * Custom hook que sincroniza un estado de React con localStorage.
 * Al montar lee el valor guardado; cada vez que cambia, lo persiste.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
	const [value, setValue] = useState<T>(() => {
		try {
			const stored = localStorage.getItem(key)
			if (stored !== null) {
				return JSON.parse(stored) as T
			}
		} catch {
			// Si el JSON está corrupto o localStorage no está disponible, usamos el valor inicial
		}
		return initialValue
	})

	useEffect(() => {
		try {
			localStorage.setItem(key, JSON.stringify(value))
		} catch {
			// Ignorar errores de cuota o modo privado
		}
	}, [key, value])

	return [value, setValue] as const
}
