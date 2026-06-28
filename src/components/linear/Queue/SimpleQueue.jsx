// src/components/linear/Queue/SimpleQueue.jsx
import React from 'react'

const SimpleQueue = ({ queue }) => {
  return (
    <div className="flex items-center justify-center w-full">
      <div className="flex flex-wrap gap-2">
        {queue.map((item, index) => (
          <div key={index} className="element-box">
            {typeof item === 'object' ? item.value : item}
          </div>
        ))}
        {queue.length === 0 && (
          <div className="text-gray-400">Empty Queue</div>
        )}
      </div>
    </div>
  )
}

export default SimpleQueue