// src/App.jsx
import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom'
import Header from './components/common/Header'
import Footer from './components/common/Footer'
import StackVisualizer from './components/linear/Stack/StackVisualizer'
import QueueVisualizer from './components/linear/Queue/QueueVisualizer'
import LinkedListVisualizer from './components/linear/LinkedList/LinkedListVisualizer'
import TreeVisualizer from './components/non-linear/Trees/TreeVisualizer'
import GraphVisualizer from './components/non-linear/Graphs/GraphVisualizer'

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/stack" element={<StackVisualizer />} />
            <Route path="/queue" element={<QueueVisualizer />} />
            <Route path="/linkedlist" element={<LinkedListVisualizer />} />
            <Route path="/trees" element={<TreeVisualizer />} />
            <Route path="/graphs" element={<GraphVisualizer />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [selectedDS, setSelectedDS] = useState(null)
  const navigate = useNavigate()

  const categories = {
    linear: {
      name: 'Linear Data Structures',
      icon: '📊',
      description: 'Data structures where elements are arranged in a sequential order',
      items: [
        { name: 'Stack', path: '/stack', icon: '📚', description: 'LIFO (Last In First Out)' },
        { name: 'Queue', path: '/queue', icon: '🚶', description: 'FIFO (First In First Out)' },
        { name: 'Linked List', path: '/linkedlist', icon: '🔗', description: 'Chain of connected nodes' }
      ]
    },
    nonLinear: {
      name: 'Non-Linear Data Structures',
      icon: '🌐',
      description: 'Data structures where elements are arranged in a hierarchical or interconnected manner',
      items: [
        { name: 'Trees', path: '/trees', icon: '🌳', description: 'Hierarchical structure with nodes' },
        { name: 'Graphs', path: '/graphs', icon: '📈', description: 'Network of interconnected nodes' }
      ]
    }
  }

  const handleCategoryClick = (categoryKey) => {
    setSelectedCategory(categoryKey)
    setSelectedDS(null)
  }

  const handleDSClick = (path) => {
    navigate(path)
  }

  const handleBack = () => {
    if (selectedDS) {
      setSelectedDS(null)
    } else if (selectedCategory) {
      setSelectedCategory(null)
    }
  }

  return (
    <div className="min-h-[600px]">
      {/* Hero Section */}
      <div className="text-center mb-12 animate-fadeIn">
        <div className="inline-block bg-blue-600 text-white px-6 py-2 rounded-full text-sm font-semibold mb-4 animate-pulse">
          🚀 Interactive Learning Platform
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
          Welcome to{' '}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            DSA Visualizer
          </span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Master Data Structures through interactive visualizations and real-time operations
        </p>
      </div>

      {/* Breadcrumb Navigation */}
      {(selectedCategory || selectedDS) && (
        <div className="mb-6 flex items-center gap-2 text-sm animate-slideDown">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-lg shadow-md hover:shadow-lg transition-all hover:scale-105"
          >
            <span className="text-blue-600">←</span>
            <span className="text-gray-700 font-medium">Back</span>
          </button>
          <div className="flex items-center gap-2 text-gray-600">
            <span className="text-blue-600 font-semibold">Home</span>
            <span>/</span>
            {selectedCategory && (
              <>
                <span className="text-blue-600 font-semibold">
                  {categories[selectedCategory].name}
                </span>
                {selectedDS && (
                  <>
                    <span>/</span>
                    <span className="text-purple-600 font-semibold">
                      {selectedDS.name}
                    </span>
                  </>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="animate-fadeIn">
        {!selectedCategory && !selectedDS && (
          <CategorySelection 
            categories={categories} 
            onCategoryClick={handleCategoryClick} 
          />
        )}

        {selectedCategory && !selectedDS && (
          <DataStructureSelection
            category={categories[selectedCategory]}
            onDSClick={handleDSClick}
            onBack={() => setSelectedCategory(null)}
          />
        )}

        {selectedCategory && selectedDS && (
          <DataStructureDetail
            ds={selectedDS}
            onBack={() => setSelectedDS(null)}
          />
        )}
      </div>
    </div>
  )
}

function CategorySelection({ categories, onCategoryClick }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
      {Object.entries(categories).map(([key, category]) => (
        <div
          key={key}
          onClick={() => onCategoryClick(key)}
          className="group relative bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer overflow-hidden hover:scale-105"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 group-hover:opacity-100 opacity-0 transition-opacity duration-500" />
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500" />
          
          <div className="p-8 relative">
            <div className="text-6xl mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
              {category.icon}
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
              {category.name}
            </h2>
            <p className="text-gray-600 mb-4">{category.description}</p>
            
            <div className="flex items-center text-blue-600 font-semibold group-hover:gap-3 transition-all">
              <span>Explore</span>
              <span className="transform group-hover:translate-x-2 transition-all">→</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

function DataStructureSelection({ category, onDSClick }) {
  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">
        {category.icon} {category.name}
      </h2>
      <p className="text-center text-gray-600 mb-8">{category.description}</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {category.items.map((item) => (
          <div
            key={item.path}
            onClick={() => onDSClick(item.path)}
            className="group bg-white/90 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer p-6 hover:scale-105 hover:bg-white"
          >
            <div className="text-5xl mb-3 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
              {item.icon}
            </div>
            <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
              {item.name}
            </h3>
            <p className="text-gray-600 text-sm mt-2">{item.description}</p>
            
            <div className="mt-4 inline-block px-4 py-2 bg-blue-600 text-white rounded-full text-sm font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-y-0 translate-y-2">
              Visualize →
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function DataStructureDetail({ ds, onBack }) {
  return (
    <div className="max-w-4xl mx-auto text-center">
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-8">
        <div className="text-7xl mb-4">{ds.icon}</div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">{ds.name}</h2>
        <p className="text-gray-600 mb-6">{ds.description}</p>
        
        <div className="flex flex-col gap-4 max-w-md mx-auto">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-blue-800 font-medium">Click "Explore" to start visualizing</p>
          </div>
          
          <button
            onClick={() => window.location.href = ds.path}
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-xl transition-all hover:scale-105"
          >
            Explore {ds.name} →
          </button>
          
          <button
            onClick={onBack}
            className="px-6 py-2 text-gray-600 hover:text-blue-600 transition-colors"
          >
            ← Choose another data structure
          </button>
        </div>
      </div>
    </div>
  )
}

export default App