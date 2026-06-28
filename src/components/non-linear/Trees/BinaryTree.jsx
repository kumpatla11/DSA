// src/components/non-linear/Trees/BinaryTree.jsx
import React from 'react'

const BinaryTree = ({ root }) => {
  const renderNode = (node, level = 0) => {
    if (!node) return null
    
    return (
      <div className="flex flex-col items-center" style={{ marginTop: level > 0 ? '20px' : '0' }}>
        <div className="relative">
          <div className="element-box bg-blue-500">
            {node.value}
          </div>
          <div className="flex gap-8 mt-2">
            {node.left && (
              <div className="relative">
                <div className="absolute -top-4 left-1/2 w-px h-4 bg-gray-400" />
                {renderNode(node.left, level + 1)}
              </div>
            )}
            {node.right && (
              <div className="relative">
                <div className="absolute -top-4 left-1/2 w-px h-4 bg-gray-400" />
                {renderNode(node.right, level + 1)}
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex justify-center w-full overflow-x-auto">
      {renderNode(root)}
    </div>
  )
}

export default BinaryTree