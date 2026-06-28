// src/components/linear/LinkedList/DoublyCircularLinkedList.jsx
import React from 'react'
import { FaArrowLeft, FaArrowRight, FaCircle } from 'react-icons/fa'

const DoublyCircularLinkedList = ({ nodes, onNodeClick }) => {
  return (
    <div className="flex items-center flex-wrap gap-2 justify-center">
      {nodes.map((node, index) => (
        <React.Fragment key={node.id}>
          {index > 0 && <FaArrowLeft className="text-gray-400" />}
          <div
            onClick={() => onNodeClick && onNodeClick(index)}
            className="element-box cursor-pointer hover:scale-110 transition-transform relative"
          >
            {node.value}
            <div className="text-xs opacity-75">Node {index}</div>
            {index === 0 && (
              <FaCircle className="absolute -top-1 -right-1 text-green-500 text-xs" />
            )}
          </div>
          {index < nodes.length - 1 && <FaArrowRight className="text-gray-400" />}
        </React.Fragment>
      ))}
      {nodes.length > 0 && (
        <div className="text-green-500 text-sm font-semibold ml-2">
          (circular)
        </div>
      )}
      {nodes.length === 0 && (
        <div className="text-gray-400">Empty List</div>
      )}
    </div>
  )
}

export default DoublyCircularLinkedList