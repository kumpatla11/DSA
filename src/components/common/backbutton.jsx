// src/components/common/BackButton.jsx
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { FaArrowLeft } from 'react-icons/fa'

const BackButton = ({ targetPath = '/', label = 'Back to Home' }) => {
  const navigate = useNavigate()

  return (
    <button
      onClick={() => navigate(targetPath)}
      className="group flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-lg shadow-md hover:shadow-lg transition-all hover:scale-105 hover:bg-white"
    >
      <FaArrowLeft className="text-blue-600 group-hover:text-blue-700 transition-colors" />
      <span className="text-gray-700 font-medium group-hover:text-gray-900 transition-colors">
        {label}
      </span>
    </button>
  )
}

export default BackButton