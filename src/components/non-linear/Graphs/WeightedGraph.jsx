// src/components/non-linear/Graphs/WeightedGraph.jsx
import React, { useState } from 'react'
import { motion } from 'framer-motion'

const WeightedGraph = ({ nodes, edges }) => {
  const [selectedNode, setSelectedNode] = useState(null)

  return (
    <div className="w-full">
      <div className="grid grid-cols-3 md:grid-cols-4 gap-4 p-4">
        {nodes.map((node) => (
          <motion.div
            key={node.id}
            className="relative p-4 bg-purple-500 text-white rounded-lg text-center cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedNode(node)}
          >
            {node.label}
            <div className="text-xs opacity-75">ID: {node.id}</div>
          </motion.div>
        ))}
      </div>
      
      {edges.length > 0 && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-semibold text-gray-700 mb-2">Weighted Edges:</h4>
          <div className="flex flex-wrap gap-2">
            {edges.map((edge) => (
              <div key={edge.id} className="text-sm bg-white px-3 py-1 rounded-full shadow">
                {edge.from} → {edge.to} <span className="font-bold text-purple-600">({edge.weight || 1})</span>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {selectedNode && (
        <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-yellow-700">
            Selected: {selectedNode.label} (ID: {selectedNode.id})
          </p>
        </div>
      )}
    </div>
  )
}

export default WeightedGraph