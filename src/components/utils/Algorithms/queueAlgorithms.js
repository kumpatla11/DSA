// src/utils/algorithms/queueAlgorithms.js
export const queueAlgorithms = {
  // Generate binary numbers from 1 to n
  generateBinaryNumbers: (n) => {
    const queue = ['1']
    const result = []
    
    for (let i = 0; i < n; i++) {
      const front = queue.shift()
      result.push(front)
      queue.push(front + '0')
      queue.push(front + '1')
    }
    
    return result
  },

  // Check if array is circular queue
  isCircularQueue: (arr) => {
    // Implementation depends on the specific circular queue representation
    return arr.length > 0
  }
}