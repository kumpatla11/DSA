// src/components/linear/LinkedList/SinglyLinkedList.jsx
import React from 'react'
import { FaArrowRight } from 'react-icons/fa'

const SinglyLinkedList = ({ nodes, onNodeClick }) => {
  return (
    <div className="flex items-center flex-wrap gap-2 justify-center">
      {nodes.map((node, index) => (
        <React.Fragment key={node.id}>
          <div
            onClick={() => onNodeClick && onNodeClick(index)}
            className="element-box cursor-pointer hover:scale-110 transition-transform"
          >
            {node.value}
            <div className="text-xs opacity-75">Node {index}</div>
          </div>
          {index < nodes.length - 1 && (
            <FaArrowRight className="text-gray-400" />
          )}
        </React.Fragment>
      ))}
      {nodes.length === 0 && (
        <div className="text-gray-400">Empty List</div>
      )}
    </div>
  )
}

export default SinglyLinkedList