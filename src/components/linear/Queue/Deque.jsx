// src/components/linear/Queue/Deque.jsx
import React from 'react'

const Deque = ({ queue }) => {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {queue.map((item, index) => (
        <div
          key={index}
          className={`element-box ${index === 0 ? 'border-l-4 border-l-green-500' : ''} ${
            index === queue.length - 1 ? 'border-r-4 border-r-red-500' : ''
          }`}
        >
          {typeof item === 'object' ? item.value : item}
        </div>
      ))}
      {queue.length === 0 && (
        <div className="text-gray-400">Deque is empty</div>
      )}
      {queue.length > 0 && (
        <div className="w-full text-sm text-gray-600 text-center mt-2">
          <span className="text-green-500">← Front</span>
          <span className="mx-4">|</span>
          <span className="text-red-500">Rear →</span>
        </div>
      )}
    </div>
  )
}

export default Deque