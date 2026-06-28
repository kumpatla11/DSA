// src/components/linear/Queue/QueueVisualizer.jsx
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import QueueControls from './QueueControls'  // Changed from StackControls
import SimpleQueue from './SimpleQueue'
import CircularQueue from './CircularQueue'
import PriorityQueue from './PriorityQueue'
import Deque from './Deque'
import BackButton from '../../common/BackButton'

const QueueVisualizer = () => {
  const [queueType, setQueueType] = useState('simple')
  const [queue, setQueue] = useState([])
  const [maxSize, setMaxSize] = useState(5)
  const [showSizeInput, setShowSizeInput] = useState(true)
  const [inputValue, setInputValue] = useState('')
  const [priority, setPriority] = useState(1)
  const [popup, setPopup] = useState(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [animatingIndex, setAnimatingIndex] = useState(null)
  const [dequeueIndex, setDequeueIndex] = useState(null)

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
      showPopup(`✅ Queue created with size: ${size}`, 'success')
    } else {
      showPopup('Please enter a valid size', 'error')
    }
  }

  const enqueue = () => {
    if (!inputValue.trim()) {
      showPopup('Please enter a value', 'warning')
      return
    }
    if (queue.length >= maxSize) {
      showPopup(`❌ OVERFLOW! Queue is full (max ${maxSize} elements)`, 'error')
      return
    }

    setIsAnimating(true)
    const newIndex = queue.length
    setAnimatingIndex(newIndex)
    
    const newItem = queueType === 'priority' 
      ? { value: inputValue, priority: priority }
      : inputValue
    
    setQueue([...queue, newItem])
    showPopup(`✅ Enqueued: ${inputValue}`, 'success')
    setInputValue('')
    
    setTimeout(() => {
      setIsAnimating(false)
      setAnimatingIndex(null)
    }, 600)
  }

  const dequeue = () => {
    if (queue.length === 0) {
      showPopup('❌ UNDERFLOW! Queue is empty', 'error')
      return
    }

    setIsAnimating(true)
    setDequeueIndex(0)
    const dequeued = queue[0]
    
    setTimeout(() => {
      const newQueue = queue.slice(1)
      setQueue(newQueue)
      showPopup(`🗑️ Dequeued: ${typeof dequeued === 'object' ? dequeued.value : dequeued}`, 'success')
      setDequeueIndex(null)
      setIsAnimating(false)
    }, 500)
  }

  const clear = () => {
    if (queue.length === 0) {
      showPopup('Queue is already empty', 'info')
      return
    }
    setQueue([])
    showPopup('🧹 Queue cleared', 'info')
  }

  const resetQueue = () => {
    setShowSizeInput(true)
    setQueue([])
    setInputValue('')
    showPopup('🔄 Reset queue', 'info')
  }

  const renderQueue = () => {
    switch(queueType) {
      case 'simple':
        return <SimpleQueue queue={queue} />
      case 'circular':
        return <CircularQueue queue={queue} maxSize={maxSize} />
      case 'priority':
        return <PriorityQueue queue={queue} />
      case 'deque':
        return <Deque queue={queue} />
      default:
        return <SimpleQueue queue={queue} />
    }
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
              <div className="text-6xl mb-4 animate-bounce">🚶</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Create Queue</h2>
              <p className="text-gray-600 mb-6">Enter the size of the Queue</p>
              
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
                  Create Queue →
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
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-2 rounded-lg">🚶</span>
          Queue Visualizer
        </h2>
        <div className="flex items-center gap-3">
          <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
            Size: {queue.length}/{maxSize}
          </div>
          <button
            onClick={resetQueue}
            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors text-sm font-semibold"
          >
            🔄 Change Size
          </button>
        </div>
      </div>
      
      <div className="mb-4">
        <select
          value={queueType}
          onChange={(e) => {
            setQueueType(e.target.value)
            setQueue([])
            showPopup('Queue type changed', 'info')
          }}
          className="select-field"
        >
          <option value="simple">Simple Queue</option>
          <option value="circular">Circular Queue</option>
          <option value="priority">Priority Queue</option>
          <option value="deque">Deque</option>
        </select>
      </div>

      <div className="data-structure-display mb-6">
        <div className="flex flex-wrap items-center justify-center min-h-[300px] w-full gap-2">
          <AnimatePresence>
            {queue.map((item, index) => {
              const isEnqueuing = index === animatingIndex && isAnimating
              const isDequeuing = index === dequeueIndex
              
              return (
                <motion.div
                  key={index}
                  initial={isEnqueuing ? { opacity: 0, x: -100, scale: 0.5, rotate: -5 } : false}
                  animate={isDequeuing ? {
                    opacity: 0,
                    x: 100,
                    scale: 0.5,
                    rotate: 5,
                    transition: { duration: 0.4 }
                  } : {
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    rotate: 0
                  }}
                  exit={isDequeuing ? { opacity: 0, x: -100 } : { opacity: 0, x: 50 }}
                  transition={isEnqueuing ? {
                    duration: 0.5,
                    type: "spring",
                    stiffness: 300,
                    damping: 20
                  } : { duration: 0.3 }}
                  className="element-box relative"
                  style={{
                    backgroundColor: isEnqueuing ? '#10b981' : 
                      queueType === 'priority' 
                        ? `hsl(${Math.max(0, 120 - (item.priority || 0) * 20)}, 70%, 50%)`
                        : `hsl(${200 + index * 15}, 70%, 55%)`,
                    boxShadow: isEnqueuing ? '0 0 30px rgba(16, 185, 129, 0.5)' : `0 4px 15px rgba(59, 130, 246, 0.3)`,
                    transform: isEnqueuing ? 'scale(1.05)' : 'scale(1)',
                    border: isEnqueuing ? '3px solid #10b981' : 'none'
                  }}
                >
                  {queueType === 'priority' ? `${item.value} (p${item.priority})` : item}
                  <span className="block text-xs opacity-75">Index {index}</span>
                  {isEnqueuing && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs"
                    >
                      ✨
                    </motion.div>
                  )}
                  {isDequeuing && (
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
          {queue.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-gray-400 text-lg"
            >
              📭 Queue is empty
            </motion.div>
          )}
        </div>
        
        {/* Queue indicators */}
        {queue.length > 0 && (
          <div className="flex justify-between w-full mt-2">
            <motion.span 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-green-500 text-sm font-semibold"
            >
              ← FRONT
            </motion.span>
            <motion.span 
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-red-500 text-sm font-semibold"
            >
              REAR →
            </motion.span>
          </div>
        )}
        
        <div className="mt-2 text-xs text-gray-500">
          Capacity: {maxSize} elements
        </div>
      </div>

      <QueueControls
        inputValue={inputValue}
        setInputValue={setInputValue}
        priority={priority}
        setPriority={setPriority}
        onEnqueue={enqueue}
        onDequeue={dequeue}
        onClear={clear}
        queueType={queueType}
        queueLength={queue.length}
        maxSize={maxSize}
        isAnimating={isAnimating}
      />
    </div>
  )
}

export default QueueVisualizer