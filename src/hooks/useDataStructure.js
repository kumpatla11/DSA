// src/hooks/useDataStructure.js
import { useState } from 'react'

export const useDataStructure = (initialValue = []) => {
  const [data, setData] = useState(initialValue)
  const [history, setHistory] = useState([initialValue])
  const [historyIndex, setHistoryIndex] = useState(0)

  const push = (value) => {
    setData(prev => {
      const newData = [...prev, value]
      setHistory(prevHistory => [...prevHistory.slice(0, historyIndex + 1), newData])
      setHistoryIndex(prev => prev + 1)
      return newData
    })
  }

  const pop = () => {
    setData(prev => {
      const newData = prev.slice(0, -1)
      setHistory(prevHistory => [...prevHistory.slice(0, historyIndex + 1), newData])
      setHistoryIndex(prev => prev + 1)
      return newData
    })
  }

  const reset = () => {
    setData([])
    setHistory([[]])
    setHistoryIndex(0)
  }

  const undo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(prev => prev - 1)
      setData(history[historyIndex - 1])
    }
  }

  const redo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(prev => prev + 1)
      setData(history[historyIndex + 1])
    }
  }

  return {
    data,
    setData,
    push,
    pop,
    reset,
    undo,
    redo,
    canUndo: historyIndex > 0,
    canRedo: historyIndex < history.length - 1,
    historyLength: history.length,
    historyIndex
  }
}