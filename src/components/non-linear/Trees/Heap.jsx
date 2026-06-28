// src/components/non-linear/Trees/Heap.jsx
import React from 'react'

const Heap = ({ heap, type = 'max' }) => {
  const renderNode = (index = 0) => {
    if (index >= heap.length) return null
    
    const leftChild = 2 * index + 1
    const rightChild = 2 * index + 2
    
    return (
      <div className="flex flex-col items-center" style={{ marginTop: index > 0 ? '20px' : '0' }}>
        <div className="relative">
          <div className="element-box bg-yellow-500">
            {heap[index]}
            <div className="text-xs opacity-75">
              {type === 'max' ? 'Max' : 'Min'}
            </div>
          </div>
          <div className="flex gap-8 mt-2">
            {leftChild < heap.length && (
              <div className="relative">
                <div className="absolute -top-4 left-1/2 w-px h-4 bg-gray-400" />
                {renderNode(leftChild)}
              </div>
            )}
            {rightChild < heap.length && (
              <div className="relative">
                <div className="absolute -top-4 left-1/2 w-px h-4 bg-gray-400" />
                {renderNode(rightChild)}
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center w-full overflow-x-auto">
      {renderNode()}
      {heap.length === 0 && <div className="text-gray-400">Heap is empty</div>}
      {heap.length > 0 && (
        <div className="mt-4 text-sm text-gray-600">
          {type === 'max' ? 'Max' : 'Min'} Heap: {heap.join(' → ')}
        </div>
      )}
    </div>
  )
}

export default Heap