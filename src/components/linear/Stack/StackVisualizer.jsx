// src/components/linear/Stack/StackVisualizer.jsx
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import StackControls from './StackControls'
import StackInfo from './StackInfo'
import BackButton from '../../common/BackButton'

const StackVisualizer = () => {
  const [stack, setStack] = useState([])
  const [maxSize, setMaxSize] = useState(5)
  const [showSizeInput, setShowSizeInput] = useState(true)
  const [inputValue, setInputValue] = useState('')
  const [isAnimating, setIsAnimating] = useState(false)
  const [history, setHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [popup, setPopup] = useState(null)
  const [animatingIndex, setAnimatingIndex] = useState(null)
  const [poppingIndex, setPoppingIndex] = useState(null)

  const showPopup = (text, type = 'info') => {
    setPopup({ text, type })
    setTimeout(() => setPopup(null), 3000)
  }

  const handleSizeSubmit = (e) => {
    e.preventDefault()
    const size = parseInt(inputValue)
    if (size > 0) {
      setMaxSize(size)
      setShowSizeInput(false)
      setInputValue('')
      showPopup(`✅ Stack created with size: ${size}`, 'success')
    } else {
      showPopup('Please enter a valid size', 'error')
    }
  }

  const push = () => {
    if (!inputValue.trim()) {
      showPopup('Please enter a value', 'warning')
      return
    }
    
    if (stack.length >= maxSize) {
      showPopup(`❌ OVERFLOW! Stack is full (max ${maxSize} elements)`, 'error')
      return
    }

    setIsAnimating(true)
    const newIndex = stack.length
    setAnimatingIndex(newIndex)
    
    // Add the value with animation
    const newStack = [...stack, inputValue]
    setStack(newStack)
    setHistory([...history.slice(0, historyIndex + 1), newStack])
    setHistoryIndex(historyIndex + 1)
    showPopup(`✅ Pushed: ${inputValue}`, 'success')
    setInputValue('')
    
    // Clear animation state after animation completes
    setTimeout(() => {
      setIsAnimating(false)
      setAnimatingIndex(null)
    }, 600)
  }

  const pop = () => {
    if (stack.length === 0) {
      showPopup('❌ UNDERFLOW! Stack is empty', 'error')
      return
    }

    setIsAnimating(true)
    const poppedValue = stack[stack.length - 1]
    setPoppingIndex(stack.length - 1)
    
    // Show pop animation then remove
    setTimeout(() => {
      const newStack = stack.slice(0, -1)
      setStack(newStack)
      setHistory([...history.slice(0, historyIndex + 1), newStack])
      setHistoryIndex(historyIndex + 1)
      showPopup(`🗑️ Popped: ${poppedValue}`, 'success')
      setPoppingIndex(null)
      setIsAnimating(false)
    }, 500)
  }

  const peek = () => {
    if (stack.length === 0) {
      showPopup('Stack is empty', 'warning')
      return
    }
    showPopup(`👀 Top element: ${stack[stack.length - 1]}`, 'info')
  }

  const clear = () => {
    if (stack.length === 0) {
      showPopup('Stack is already empty', 'info')
      return
    }
    setStack([])
    showPopup('🧹 Stack cleared', 'info')
    setHistory([...history.slice(0, historyIndex + 1), []])
    setHistoryIndex(historyIndex + 1)
  }

  const undo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1)
      setStack(history[historyIndex - 1])
      showPopup('↩️ Undo successful', 'info')
    } else {
      showPopup('Nothing to undo', 'warning')
    }
  }

  const redo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1)
      setStack(history[historyIndex + 1])
      showPopup('↪️ Redo successful', 'info')
    } else {
      showPopup('Nothing to redo', 'warning')
    }
  }

  const resetStack = () => {
    setShowSizeInput(true)
    setStack([])
    setHistory([])
    setHistoryIndex(-1)
    setInputValue('')
    showPopup('🔄 Reset stack', 'info')
  }

  // Size Input Screen
  if (showSizeInput) {
    return (
      <div className="min-h-[500px]">
        <div className="mb-4">
          <BackButton targetPath="/" label="← Back to Home" />
        </div>
        
        <div className="flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full"
          >
            <div className="text-center">
              <div className="text-6xl mb-4 animate-bounce">📚</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Create Stack</h2>
              <p className="text-gray-600 mb-6">Enter the size of the Stack</p>
              
              <form onSubmit={handleSizeSubmit} className="space-y-4">
                <div>
                  <input
                    type="number"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Enter size"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:outline-none text-center text-lg"
                    min="1"
                    autoFocus
                  />
                </div>
                
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
                >
                  Create Stack →
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="visualizer-container">
      <div className="mb-4">
        <BackButton targetPath="/" label="← Back to Home" />
      </div>

      {/* Popup Notification */}
      <AnimatePresence>
        {popup && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.8 }}
            className={`fixed top-20 left-1/2 transform -translate-x-1/2 z-50 px-6 py-3 rounded-xl shadow-2xl font-semibold ${
              popup.type === 'success' ? 'bg-green-500 text-white' :
              popup.type === 'error' ? 'bg-red-500 text-white' :
              popup.type === 'warning' ? 'bg-yellow-500 text-white' :
              'bg-blue-500 text-white'
            }`}
          >
            {popup.text}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-2 rounded-lg">📚</span>
          Stack Visualizer
        </h2>
        <div className="flex items-center gap-3">
          <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
            Size: {stack.length}/{maxSize}
          </div>
          <button
            onClick={resetStack}
            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors text-sm font-semibold"
          >
            🔄 Change Size
          </button>
        </div>
      </div>
      
      <div className="data-structure-display mb-6 relative">
        <div className="flex flex-col-reverse items-center justify-end min-h-[300px] w-full">
          <AnimatePresence>
            {stack.map((value, index) => {
              const isPushing = index === animatingIndex && isAnimating
              const isPopping = index === poppingIndex
              
              return (
                <motion.div
                  key={index}
                  initial={isPushing ? { opacity: 0, y: -80, scale: 0.5, rotate: -10 } : false}
                  animate={isPopping ? { 
                    opacity: 0, 
                    y: -100, 
                    scale: 1.5, 
                    rotate: 20,
                    transition: { duration: 0.4 }
                  } : { 
                    opacity: 1, 
                    y: 0, 
                    scale: 1,
                    rotate: 0
                  }}
                  exit={isPopping ? { opacity: 0, y: 100 } : { opacity: 0, y: 50, scale: 0.8 }}
                  transition={isPushing ? { 
                    duration: 0.5, 
                    type: "spring", 
                    stiffness: 300, 
                    damping: 20 
                  } : { duration: 0.3 }}
                  className="element-box relative"
                  style={{ 
                    backgroundColor: isPushing ? '#10b981' : `hsl(${220 + index * 15}, 70%, 55%)`,
                    boxShadow: isPushing ? '0 0 30px rgba(16, 185, 129, 0.5)' : `0 4px 15px rgba(59, 130, 246, 0.3)`,
                    transform: isPushing ? 'scale(1.05)' : 'scale(1)',
                    border: isPushing ? '3px solid #10b981' : 'none'
                  }}
                >
                  <span className="text-lg font-bold">{value}</span>
                  <span className="block text-xs opacity-75">Index {index}</span>
                  {isPushing && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs"
                    >
                      ✨
                    </motion.div>
                  )}
                  {isPopping && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs"
                    >
                      💨
                    </motion.div>
                  )}
                </motion.div>
              )
            })}
          </AnimatePresence>
          {stack.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-gray-400 text-lg"
            >
              📭 Stack is empty
            </motion.div>
          )}
        </div>
        
        {/* Stack Top Indicator */}
        {stack.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-2 right-4 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold"
          >
            TOP ⬆
          </motion.div>
        )}
        
        <div className="absolute bottom-2 left-4 text-xs text-gray-500">
          Capacity: {maxSize} elements
        </div>
      </div>

      <StackControls
        inputValue={inputValue}
        setInputValue={setInputValue}
        onPush={push}
        onPop={pop}
        onPeek={peek}
        onClear={clear}
        onUndo={undo}
        onRedo={redo}
        isAnimating={isAnimating}
        stackLength={stack.length}
        maxSize={maxSize}
      />

      <StackInfo
        stack={stack}
        size={stack.length}
        maxSize={maxSize}
        top={stack.length > 0 ? stack[stack.length - 1] : null}
        historyIndex={historyIndex}
        historyLength={history.length}
      />
    </div>
  )
}

export default StackVisualizer