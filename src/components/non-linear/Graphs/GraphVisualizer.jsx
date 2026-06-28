// src/components/non-linear/Graphs/GraphVisualizer.jsx
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import DirectedGraph from './DirectedGraph'
import UndirectedGraph from './UndirectedGraph'
import WeightedGraph from './WeightedGraph'
import BackButton from '../../common/BackButton'

const GraphVisualizer = () => {
  const [graphType, setGraphType] = useState('undirected')
  const [graphData, setGraphData] = useState({ nodes: [], edges: [] })
  const [inputValue, setInputValue] = useState('')
  const [message, setMessage] = useState('')
  const [popup, setPopup] = useState(null)

  const showPopup = (text, type = 'info') => {
    setPopup({ text, type })
    setTimeout(() => setPopup(null), 3000)
  }

  const addNode = () => {
    if (!inputValue.trim()) {
      showPopup('Please enter a node label', 'warning')
      return
    }
    
    const newNode = {
      id: graphData.nodes.length,
      label: inputValue
    }
    
    setGraphData(prev => ({
      ...prev,
      nodes: [...prev.nodes, newNode]
    }))
    showPopup(`✅ Added node: ${inputValue}`, 'success')
    setInputValue('')
  }

  const clear = () => {
    setGraphData({ nodes: [], edges: [] })
    showPopup('🧹 Graph cleared', 'info')
  }

  const renderGraph = () => {
    switch(graphType) {
      case 'directed':
        return <DirectedGraph nodes={graphData.nodes} edges={graphData.edges} />
      case 'undirected':
        return <UndirectedGraph nodes={graphData.nodes} edges={graphData.edges} />
      case 'weighted':
        return <WeightedGraph nodes={graphData.nodes} edges={graphData.edges} />
      default:
        return <UndirectedGraph nodes={graphData.nodes} edges={graphData.edges} />
    }
  }

  return (
    <div className="visualizer-container">
      {/* Back Button */}
      <div className="mb-4">
        <BackButton targetPath="/" label="← Back to Home" />
      </div>

      {/* Popup Notification */}
      <AnimatePresence>
        {popup && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.8 }}
            className={`fixed top-20 left-1/2 transform -translate-x-1/2 z-50 px-6 py-3 rounded-xl shadow-2xl font-semibold ${
              popup.type === 'success' ? 'bg-green-500 text-white' :
              popup.type === 'error' ? 'bg-red-500 text-white' :
              popup.type === 'warning' ? 'bg-yellow-500 text-white' :
              'bg-blue-500 text-white'
            }`}
          >
            {popup.text}
          </motion.div>
        )}
      </AnimatePresence>

      <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
        <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-2 rounded-lg">📈</span>
        Graph Visualizer
      </h2>
      
      <div className="mb-4 flex flex-wrap gap-4">
        <select
          value={graphType}
          onChange={(e) => {
            setGraphType(e.target.value)
            setGraphData({ nodes: [], edges: [] })
            showPopup('Graph type changed', 'info')
          }}
          className="select-field"
        >
          <option value="undirected">Undirected Graph</option>
          <option value="directed">Directed Graph</option>
          <option value="weighted">Weighted Graph</option>
        </select>
        
        <div className="flex gap-2 flex-1">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addNode()}
            placeholder="Enter node label..."
            className="input-field flex-1"
          />
          <button
            onClick={addNode}
            className="control-button control-button-primary"
          >
            Add Node
          </button>
          <button
            onClick={clear}
            className="control-button control-button-danger"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="data-structure-display mb-6 min-h-[400px]">
        <div className="w-full h-full flex items-center justify-center">
          {graphData.nodes.length > 0 ? (
            renderGraph()
          ) : (
            <div className="text-gray-400 text-lg">📊 Graph is empty. Add some nodes!</div>
          )}
        </div>
      </div>

      {message && (
        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-blue-700">{message}</p>
        </div>
      )}
    </div>
  )
}

export default GraphVisualizer