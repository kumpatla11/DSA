// src/components/linear/Queue/QueueControls.jsx
import React from 'react'
import { FaPlus, FaMinus, FaTrash } from 'react-icons/fa'

const QueueControls = ({
  inputValue,
  setInputValue,
  priority,
  setPriority,
  onEnqueue,
  onDequeue,
  onClear,
  queueType,
  queueLength,
  maxSize,
  isAnimating = false  // Add this prop with default value
}) => {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !isAnimating) {
      onEnqueue()
    }
  }

  const isFull = queueLength >= maxSize
  const isEmpty = queueLength === 0

  return (
    <div className="control-group">
      <div className="flex flex-wrap gap-2 w-full">
        <div className="flex-1 min-w-[200px]">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter value..."
            className="input-field w-full"
            disabled={isAnimating || isFull}
          />
        </div>
        
        {queueType === 'priority' && (
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">Priority:</label>
            <input
              type="number"
              min="1"
              max="5"
              value={priority}
              onChange={(e) => setPriority(parseInt(e.target.value) || 1)}
              className="input-field w-20"
              disabled={isAnimating}
            />
          </div>
        )}
        
        <button
          onClick={onEnqueue}
          disabled={isAnimating || isFull}
          className={`control-button flex items-center gap-2 ${isFull ? 'control-button-danger' : 'control-button-primary'}`}
        >
          {isAnimating ? (
            <span className="animate-spin">⏳</span>
          ) : (
            <FaPlus />
          )}
          {isFull ? 'Full!' : isAnimating ? 'Adding...' : 'Enqueue'}
        </button>
        
        <button
          onClick={onDequeue}
          disabled={isAnimating || isEmpty}
          className={`control-button flex items-center gap-2 ${isEmpty ? 'control-button-danger' : 'control-button-secondary'}`}
        >
          {isAnimating ? (
            <span className="animate-spin">⏳</span>
          ) : (
            <FaMinus />
          )}
          {isEmpty ? 'Empty!' : isAnimating ? 'Removing...' : 'Dequeue'}
        </button>
        
        <button
          onClick={onClear}
          disabled={isAnimating || isEmpty}
          className="control-button control-button-danger flex items-center gap-2"
        >
          <FaTrash /> Clear
        </button>
      </div>
      
      {/* Status Message */}
      <div className="w-full mt-2 text-sm">
        {isAnimating && (
          <span className="text-blue-500 font-semibold animate-pulse">⏳ Processing operation...</span>
        )}
        {!isAnimating && isFull && (
          <span className="text-red-500 font-semibold">⚠️ Queue is FULL! Cannot enqueue more elements.</span>
        )}
        {!isAnimating && isEmpty && (
          <span className="text-gray-400">Queue is empty. Enqueue some elements!</span>
        )}
        {!isAnimating && !isFull && !isEmpty && (
          <span className="text-green-500">✓ Queue is ready. {maxSize - queueLength} slots available.</span>
        )}
      </div>
    </div>
  )
}

export default QueueControls