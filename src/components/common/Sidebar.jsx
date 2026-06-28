// src/components/common/Sidebar.jsx
import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  FaHome, 
  FaLayerGroup, 
  FaList, 
  FaLink,
  FaTree,
  FaProjectDiagram 
} from 'react-icons/fa'

const Sidebar = () => {
  const location = useLocation()

  const menuItems = [
    { path: '/', label: 'Dashboard', icon: FaHome },
    { path: '/stack', label: 'Stack', icon: FaLayerGroup },
    { path: '/queue', label: 'Queue', icon: FaList },
    { path: '/linkedlist', label: 'Linked List', icon: FaLink },
    { path: '/trees', label: 'Trees', icon: FaTree },
    { path: '/graphs', label: 'Graphs', icon: FaProjectDiagram },
  ]

  return (
    <aside className="w-64 bg-white shadow-lg h-full">
      <div className="p-4">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Data Structures</h2>
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? 'bg-primary-500 text-white shadow-md'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon className="text-lg" />
                <span className="font-medium">{item.label}</span>
                {isActive && (
                  <span className="ml-auto">
                    <span className="inline-block w-2 h-2 bg-white rounded-full animate-pulse" />
                  </span>
                )}
              </Link>
            )
          })}
        </nav>
      </div>
    </aside>
  )
}

export default Sidebar