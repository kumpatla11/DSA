// src/components/non-linear/Trees/AVLTree.jsx
import React from 'react'

const AVLTree = ({ root }) => {
  const renderNode = (node, level = 0) => {
    if (!node) return null
    
    // Calculate balance factor
    const getHeight = (n) => {
      if (!n) return 0
      return 1 + Math.max(getHeight(n.left), getHeight(n.right))
    }
    const balanceFactor = getHeight(node.left) - getHeight(node.right)
    
    return (
      <div className="flex flex-col items-center" style={{ marginTop: level > 0 ? '20px' : '0' }}>
        <div className="relative">
          <div className="element-box bg-purple-500">
            <div>{node.value}</div>
            <div className="text-xs opacity-75">BF: {balanceFactor}</div>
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
      {!root && <div className="text-gray-400">AVL Tree is empty</div>}
    </div>
  )
}

export default AVLTree