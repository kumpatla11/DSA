// src/components/linear/LinkedList/DoublyLinkedList.jsx
import React from 'react'
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa'

const DoublyLinkedList = ({ nodes, onNodeClick }) => {
  return (
    <div className="flex items-center flex-wrap gap-2 justify-center">
      {nodes.map((node, index) => (
        <React.Fragment key={node.id}>
          {index > 0 && <FaArrowLeft className="text-gray-400" />}
          <div
            onClick={() => onNodeClick && onNodeClick(index)}
            className="element-box cursor-pointer hover:scale-110 transition-transform"
          >
            {node.value}
            <div className="text-xs opacity-75">Node {index}</div>
          </div>
          {index < nodes.length - 1 && <FaArrowRight className="text-gray-400" />}
        </React.Fragment>
      ))}
      {nodes.length === 0 && (
        <div className="text-gray-400">Empty List</div>
      )}
    </div>
  )
}

export default DoublyLinkedList