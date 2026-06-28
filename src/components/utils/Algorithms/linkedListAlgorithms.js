// src/utils/algorithms/linkedListAlgorithms.js
export const linkedListAlgorithms = {
  // Reverse a linked list
  reverse: (head) => {
    let prev = null
    let current = head
    let next = null
    
    while (current) {
      next = current.next
      current.next = prev
      prev = current
      current = next
    }
    
    return prev
  },

  // Detect cycle in linked list
  hasCycle: (head) => {
    let slow = head
    let fast = head
    
    while (fast && fast.next) {
      slow = slow.next
      fast = fast.next.next
      if (slow === fast) {
        return true
      }
    }
    
    return false
  },

  // Find middle node
  findMiddle: (head) => {
    let slow = head
    let fast = head
    
    while (fast && fast.next) {
      slow = slow.next
      fast = fast.next.next
    }
    
    return slow
  }
}