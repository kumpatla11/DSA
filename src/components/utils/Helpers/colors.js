// src/utils/helpers/colors.js
export const colorPalette = [
  '#3b82f6', // Blue
  '#10b981', // Green
  '#ef4444', // Red
  '#f59e0b', // Yellow
  '#8b5cf6', // Purple
  '#ec4899', // Pink
  '#06b6d4', // Cyan
  '#f97316', // Orange
  '#14b8a6', // Teal
  '#6366f1', // Indigo
]

export const getColorForIndex = (index) => {
  return colorPalette[index % colorPalette.length]
}

export const getColorForValue = (value) => {
  const hash = value.split('').reduce((acc, char) => {
    return acc + char.charCodeAt(0)
  }, 0)
  return colorPalette[hash % colorPalette.length]
}

export const getContrastColor = (hexColor) => {
  const r = parseInt(hexColor.slice(1, 3), 16)
  const g = parseInt(hexColor.slice(3, 5), 16)
  const b = parseInt(hexColor.slice(5, 7), 16)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.5 ? '#000000' : '#ffffff'
}