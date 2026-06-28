// src/utils/algorithms/treeAlgorithms.js
export const treeAlgorithms = {
  // Inorder traversal
  inorder: (root) => {
    const result = []
    const traverse = (node) => {
      if (!node) return
      traverse(node.left)
      result.push(node.value)
      traverse(node.right)
    }
    traverse(root)
    return result
  },

  // Preorder traversal
  preorder: (root) => {
    const result = []
    const traverse = (node) => {
      if (!node) return
      result.push(node.value)
      traverse(node.left)
      traverse(node.right)
    }
    traverse(root)
    return result
  },

  // Postorder traversal
  postorder: (root) => {
    const result = []
    const traverse = (node) => {
      if (!node) return
      traverse(node.left)
      traverse(node.right)
      result.push(node.value)
    }
    traverse(root)
    return result
  },

  // Level order traversal
  levelOrder: (root) => {
    if (!root) return []
    const result = []
    const queue = [root]
    
    while (queue.length) {
      const level = []
      const size = queue.length
      
      for (let i = 0; i < size; i++) {
        const node = queue.shift()
        level.push(node.value)
        if (node.left) queue.push(node.left)
        if (node.right) queue.push(node.right)
      }
      
      result.push(level)
    }
    
    return result
  },

  // Check if tree is BST
  isBST: (root) => {
    const isValid = (node, min, max) => {
      if (!node) return true
      if (node.value <= min || node.value >= max) return false
      return isValid(node.left, min, node.value) && 
             isValid(node.right, node.value, max)
    }
    return isValid(root, -Infinity, Infinity)
  }
}