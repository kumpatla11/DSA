// src/components/linear/Stack/StackControls.jsx
import React from 'react'
import { FaPlus, FaMinus, FaEye, FaTrash, FaUndo, FaRedo } from 'react-icons/fa'

const StackControls = ({
  inputValue,
  setInputValue,
  onPush,
  onPop,
  onPeek,
  onClear,
  onUndo,
  onRedo,
  isAnimating,
  stackLength,
  maxSize
}) => {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      onPush()
    }
  }

  const isFull = stackLength >= maxSize
  const isEmpty = stackLength === 0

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
        
        <button
          onClick={onPush}
          disabled={isAnimating || isFull}
          className={`control-button flex items-center gap-2 ${isFull ? 'control-button-danger' : 'control-button-primary'}`}
        >
          <FaPlus /> {isFull ? 'Full!' : 'Push'}
        </button>
        
        <button
          onClick={onPop}
          disabled={isAnimating || isEmpty}
          className={`control-button flex items-center gap-2 ${isEmpty ? 'control-button-danger' : 'control-button-secondary'}`}
        >
          <FaMinus /> {isEmpty ? 'Empty!' : 'Pop'}
        </button>
        
        <button
          onClick={onPeek}
          disabled={isEmpty}
          className="control-button control-button-warning flex items-center gap-2"
        >
          <FaEye /> Peek
        </button>
        
        <button
          onClick={onClear}
          disabled={isEmpty}
          className="control-button control-button-danger flex items-center gap-2"
        >
          <FaTrash /> Clear
        </button>
        
        <button
          onClick={onUndo}
          className="control-button bg-purple-500 text-white hover:bg-purple-600 flex items-center gap-2"
        >
          <FaUndo /> Undo
        </button>
        
        <button
          onClick={onRedo}
          className="control-button bg-indigo-500 text-white hover:bg-indigo-600 flex items-center gap-2"
        >
          <FaRedo /> Redo
        </button>
      </div>
      
      {/* Status Message */}
      <div className="w-full mt-2 text-sm">
        {isFull && (
          <span className="text-red-500 font-semibold">⚠️ Stack is FULL! Cannot push more elements.</span>
        )}
        {isEmpty && (
          <span className="text-gray-400">Stack is empty. Push some elements!</span>
        )}
        {!isFull && !isEmpty && (
          <span className="text-green-500">✓ Stack is ready. {maxSize - stackLength} slots available.</span>
        )}
      </div>
    </div>
  )
}

export default StackControls