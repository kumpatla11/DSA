// src/components/linear/Queue/PriorityQueue.jsx
import React from 'react'

const PriorityQueue = ({ queue }) => {
  // Sort by priority (higher priority first)
  const sortedQueue = [...queue].sort((a, b) => (b.priority || 0) - (a.priority || 0))

  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {sortedQueue.map((item, index) => (
        <div
          key={index}
          className="relative element-box"
          style={{
            backgroundColor: `hsl(${Math.max(0, 120 - (item.priority || 0) * 20)}, 70%, 50%)`
          }}
        >
          <span>{item.value}</span>
          <span className="absolute -top-2 -right-2 bg-gray-800 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
            {item.priority || 1}
          </span>
        </div>
      ))}
      {queue.length === 0 && (
        <div className="text-gray-400">Priority Queue is empty</div>
      )}
    </div>
  )
}

export default PriorityQueue