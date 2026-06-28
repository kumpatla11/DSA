// src/components/common/Header.jsx
import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaCode, FaGithub, FaBars, FaTimes } from 'react-icons/fa'

const Header = () => {
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navItems = [
    { path: '/', label: 'Home', icon: '🏠' },
    { path: '/stack', label: 'Stack', icon: '📚' },
    { path: '/queue', label: 'Queue', icon: '🚶' },
    { path: '/linkedlist', label: 'Linked List', icon: '🔗' },
    { path: '/trees', label: 'Trees', icon: '🌳' },
    { path: '/graphs', label: 'Graphs', icon: '📈' },
  ]

  return (
    <header className="bg-gradient-to-r from-blue-600 via-blue-700 to-purple-700 shadow-xl sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="bg-white/20 p-2 rounded-lg group-hover:scale-110 transition-transform">
              <FaCode className="text-2xl text-white" />
            </div>
            <span className="text-xl font-bold text-white group-hover:text-blue-200 transition-colors">
              DSA Visualizer
            </span>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-link ${
                  location.pathname === item.path ? 'active' : ''
                }`}
              >
                <span className="mr-1">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </nav>
          
          <div className="flex items-center space-x-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-blue-200 transition-colors"
            >
              <FaGithub className="text-xl" />
            </a>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-white hover:text-blue-200 transition-colors"
            >
              {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/20 animate-slideDown">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block px-4 py-3 rounded-lg transition-all ${
                  location.pathname === item.path
                    ? 'bg-white/20 text-white'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}

export default Header