// src/components/non-linear/Trees/TreeVisualizer.jsx
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import BinaryTree from './BinaryTree'
import BST from './BST'
import AVLTree from './AVLTree'
import Heap from './Heap'
import BackButton from '../../common/BackButton'

const TreeVisualizer = () => {
  const [treeType, setTreeType] = useState('binary')
  const [treeData, setTreeData] = useState(null)
  const [inputValue, setInputValue] = useState('')
  const [message, setMessage] = useState('')
  const [popup, setPopup] = useState(null)

  const showPopup = (text, type = 'info') => {
    setPopup({ text, type })
    setTimeout(() => setPopup(null), 3000)
  }

  // Binary Tree implementation
  class TreeNode {
    constructor(value) {
      this.value = value
      this.left = null
      this.right = null
    }
  }

  const insertBinary = (root, value) => {
    if (!root) return new TreeNode(value)
    if (value < root.value) {
      root.left = insertBinary(root.left, value)
    } else {
      root.right = insertBinary(root.right, value)
    }
    return root
  }

  const insert = () => {
    if (!inputValue.trim()) {
      showPopup('Please enter a value', 'warning')
      return
    }
    const numValue = parseInt(inputValue)
    if (isNaN(numValue)) {
      showPopup('Please enter a valid number', 'error')
      return
    }
    
    setTreeData(prev => insertBinary(prev, numValue))
    showPopup(`✅ Inserted: ${numValue}`, 'success')
    setInputValue('')
  }

  const clear = () => {
    setTreeData(null)
    showPopup('🧹 Tree cleared', 'info')
  }

  const renderTree = () => {
    switch(treeType) {
      case 'binary':
        return <BinaryTree root={treeData} />
      case 'bst':
        return <BST root={treeData} />
      case 'avl':
        return <AVLTree root={treeData} />
      case 'heap':
        return <Heap heap={treeData ? [treeData.value] : []} />
      default:
        return <BinaryTree root={treeData} />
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
        <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-2 rounded-lg">🌳</span>
        Tree Visualizer
      </h2>
      
      <div className="mb-4 flex flex-wrap gap-4">
        <select
          value={treeType}
          onChange={(e) => {
            setTreeType(e.target.value)
            setTreeData(null)
            showPopup('Tree type changed', 'info')
          }}
          className="select-field"
        >
          <option value="binary">Binary Tree</option>
          <option value="bst">Binary Search Tree</option>
          <option value="avl">AVL Tree</option>
          <option value="heap">Heap</option>
        </select>
        
        <div className="flex gap-2 flex-1">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && insert()}
            placeholder="Enter value..."
            className="input-field flex-1"
          />
          <button
            onClick={insert}
            className="control-button control-button-primary"
          >
            Insert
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
        <div className="w-full overflow-x-auto">
          {renderTree()}
          {!treeData && (
            <div className="text-gray-400 text-lg text-center">
              🌳 Tree is empty. Insert some values!
            </div>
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

export default TreeVisualizer