// src/components/linear/LinkedList/LinkedListVisualizer.jsx
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SinglyLinkedList from './SingleLinkedList'
import DoublyLinkedList from './DoubleLinkedList'
import CircularLinkedList from './CircularLinkedList'
import DoublyCircularLinkedList from './DoubleCircularLinkedList'
import BackButton from '../../common/BackButton'

const LinkedListVisualizer = () => {
  const [listType, setListType] = useState('singly')
  const [nodes, setNodes] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [message, setMessage] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [popup, setPopup] = useState(null)

  const showPopup = (text, type = 'info') => {
    setPopup({ text, type })
    setTimeout(() => setPopup(null), 3000)
  }

  const addNode = () => {
    if (!inputValue.trim()) {
      showPopup('Please enter a value', 'warning')
      return
    }
    const newNode = {
      id: nodes.length,
      value: inputValue,
      next: null,
      prev: null
    }
    setNodes([...nodes, newNode])
    showPopup(`✅ Added node: ${inputValue}`, 'success')
    setInputValue('')
  }

  const removeNode = (index) => {
    if (nodes.length === 0) {
      showPopup('List is empty', 'error')
      return
    }
    const removed = nodes[index]
    const newNodes = nodes.filter((_, i) => i !== index)
    setNodes(newNodes)
    showPopup(`🗑️ Removed node: ${removed.value}`, 'success')
    setSelectedIndex(null)
  }

  const clear = () => {
    setNodes([])
    showPopup('🧹 List cleared', 'info')
    setSelectedIndex(null)
  }

  const renderList = () => {
    switch(listType) {
      case 'singly':
        return <SinglyLinkedList nodes={nodes} onNodeClick={setSelectedIndex} />
      case 'doubly':
        return <DoublyLinkedList nodes={nodes} onNodeClick={setSelectedIndex} />
      case 'circular':
        return <CircularLinkedList nodes={nodes} onNodeClick={setSelectedIndex} />
      case 'doublyCircular':
        return <DoublyCircularLinkedList nodes={nodes} onNodeClick={setSelectedIndex} />
      default:
        return <SinglyLinkedList nodes={nodes} onNodeClick={setSelectedIndex} />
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
        <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-2 rounded-lg">🔗</span>
        Linked List Visualizer
      </h2>
      
      <div className="mb-4 flex flex-wrap gap-4">
        <select
          value={listType}
          onChange={(e) => {
            setListType(e.target.value)
            setNodes([])
            showPopup('List type changed', 'info')
          }}
          className="select-field"
        >
          <option value="singly">Singly Linked List</option>
          <option value="doubly">Doubly Linked List</option>
          <option value="circular">Circular Linked List</option>
          <option value="doublyCircular">Doubly Circular Linked List</option>
        </select>
        
        <div className="flex gap-2 flex-1">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addNode()}
            placeholder="Enter value..."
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

      <div className="data-structure-display mb-6 min-h-[200px]">
        <div className="w-full overflow-x-auto p-4">
          {renderList()}
          {nodes.length === 0 && (
            <div className="text-gray-400 text-lg text-center">📭 List is empty</div>
          )}
        </div>
      </div>

      {selectedIndex !== null && nodes[selectedIndex] && (
        <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg animate-fadeIn">
          <p className="text-yellow-700">
            Selected: {nodes[selectedIndex].value} (Index: {selectedIndex})
            <button
              onClick={() => removeNode(selectedIndex)}
              className="ml-4 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
            >
              Remove
            </button>
          </p>
        </div>
      )}

      {message && (
        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-blue-700">{message}</p>
        </div>
      )}
    </div>
  )
}

export default LinkedListVisualizer