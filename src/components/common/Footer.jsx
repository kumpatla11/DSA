// src/components/common/Footer.jsx
import React from 'react'
import { FaHeart } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-6 mt-auto">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm">
            &copy; 2024 DSA Visualizer. All rights reserved.
          </p>
          <p className="text-sm flex items-center space-x-1">
            <span>Made with</span>
            <FaHeart className="text-red-500 animate-pulse" />
            <span>for learning</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer