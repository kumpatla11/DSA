// src/components/linear/Queue/CircularQueue.jsx
import React from 'react'

const CircularQueue = ({ queue, maxSize = 10 }) => {
  const getCircularPosition = (index) => {
    return index % maxSize
  }

  return (
    <div className="flex flex-col items-center w-full">
      <div className="flex flex-wrap gap-2 justify-center">
        {Array.from({ length: maxSize }).map((_, index) => {
          const queueIndex = getCircularPosition(index)
          const hasValue = index < queue.length
          return (
            <div
              key={index}
              className={`w-16 h-16 flex items-center justify-center border-2 rounded-lg transition-all ${
                hasValue 
                  ? 'bg-primary-500 text-white border-primary-600 transform scale-105 shadow-lg' 
                  : 'bg-gray-100 text-gray-400 border-gray-300'
              }`}
            >
              {hasValue ? queue[index] : index}
            </div>
          )
        })}
      </div>
      <div className="mt-2 text-sm text-gray-600">
        Front: {queue.length > 0 ? 0 : 'Empty'} | Rear: {queue.length > 0 ? queue.length - 1 : 'Empty'}
      </div>
    </div>
  )
}

export default CircularQueue