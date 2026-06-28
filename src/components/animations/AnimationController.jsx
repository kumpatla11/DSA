// src/components/animations/AnimationController.jsx
import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaPlay, FaPause, FaStepForward, FaStepBackward, FaUndo } from 'react-icons/fa'

const AnimationController = ({ steps, onStepChange, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(1000)

  useEffect(() => {
    let timer
    if (isPlaying && currentStep < steps.length - 1) {
      timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1)
        onStepChange(currentStep + 1)
      }, speed)
    } else if (isPlaying && currentStep === steps.length - 1) {
      setIsPlaying(false)
      onComplete && onComplete()
    }
    return () => clearTimeout(timer)
  }, [isPlaying, currentStep, steps.length, speed, onStepChange, onComplete])

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const handleStepForward = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1)
      onStepChange(currentStep + 1)
    }
  }

  const handleStepBackward = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1)
      onStepChange(currentStep - 1)
    }
  }

  const handleReset = () => {
    setCurrentStep(0)
    setIsPlaying(false)
    onStepChange(0)
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <div className="flex flex-wrap items-center justify-center gap-4">
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="p-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition-colors"
          >
            <FaUndo className="text-gray-700" />
          </button>
          <button
            onClick={handleStepBackward}
            disabled={currentStep === 0}
            className="p-2 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <FaStepBackward className="text-gray-700" />
          </button>
          <button
            onClick={handlePlayPause}
            className="p-2 rounded-lg bg-primary-500 hover:bg-primary-600 transition-colors"
          >
            {isPlaying ? (
              <FaPause className="text-white" />
            ) : (
              <FaPlay className="text-white" />
            )}
          </button>
          <button
            onClick={handleStepForward}
            disabled={currentStep === steps.length - 1}
            className="p-2 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <FaStepForward className="text-gray-700" />
          </button>
        </div>
        
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">Speed:</label>
          <input
            type="range"
            min="200"
            max="2000"
            step="100"
            value={speed}
            onChange={(e) => setSpeed(parseInt(e.target.value))}
            className="w-32"
          />
        </div>
        
        <div className="text-sm text-gray-600">
          Step {currentStep + 1} of {steps.length}
        </div>
      </div>
      
      {steps.length > 0 && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <div className="text-sm text-gray-700">
            {steps[currentStep] || 'No steps to display'}
          </div>
        </div>
      )}
    </div>
  )
}

export default AnimationController