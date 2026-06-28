// src/components/linear/Stack/StackInfo.jsx
import React from 'react'

const StackInfo = ({ stack, size, maxSize, top, historyIndex, historyLength }) => {
  const isFull = size >= maxSize
  const isEmpty = size === 0

  return (
    <div className="mt-4 p-4 bg-gray-50 rounded-lg">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <h4 className="text-sm font-semibold text-gray-500">Size</h4>
          <p className={`text-lg font-bold ${isFull ? 'text-red-500' : 'text-gray-800'}`}>
            {size} / {maxSize}
            {isFull && <span className="ml-2 text-sm text-red-500">(FULL)</span>}
            {isEmpty && <span className="ml-2 text-sm text-gray-400">(EMPTY)</span>}
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-500">Top Element</h4>
          <p className="text-lg font-bold text-gray-800">
            {top !== null ? top : 'Empty'}
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-500">Status</h4>
          <p className={`text-lg font-bold ${isFull ? 'text-red-500' : isEmpty ? 'text-gray-400' : 'text-green-500'}`}>
            {isFull ? '⚠️ Overflow Risk' : isEmpty ? 'Empty' : '✅ Ready'}
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-500">History</h4>
          <p className="text-lg font-bold text-gray-800">
            {historyIndex + 1} / {historyLength}
          </p>
        </div>
      </div>
    </div>
  )
}

export default StackInfo