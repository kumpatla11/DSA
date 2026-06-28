// src/hooks/useAnimation.js
import { useState, useEffect } from 'react'

export const useAnimation = (duration = 500) => {
  const [isAnimating, setIsAnimating] = useState(false)
  const [animationQueue, setAnimationQueue] = useState([])

  const animate = (callback) => {
    setAnimationQueue(prev => [...prev, callback])
  }

  useEffect(() => {
    if (animationQueue.length > 0 && !isAnimating) {
      setIsAnimating(true)
      const callback = animationQueue[0]
      
      setTimeout(() => {
        callback()
        setIsAnimating(false)
        setAnimationQueue(prev => prev.slice(1))
      }, duration)
    }
  }, [animationQueue, isAnimating, duration])

  return { isAnimating, animate }
}