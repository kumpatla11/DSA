// src/utils/algorithms/stackAlgorithms.js
export const stackAlgorithms = {
  // Check if parentheses are balanced
  isBalanced: (str) => {
    const stack = []
    const pairs = {
      '(': ')',
      '[': ']',
      '{': '}'
    }
    
    for (let char of str) {
      if (pairs[char]) {
        stack.push(char)
      } else if (Object.values(pairs).includes(char)) {
        if (pairs[stack.pop()] !== char) {
          return false
        }
      }
    }
    return stack.length === 0
  },

  // Convert infix to postfix
  infixToPostfix: (expression) => {
    const precedence = {
      '+': 1,
      '-': 1,
      '*': 2,
      '/': 2,
      '^': 3
    }
    
    const stack = []
    let result = ''
    
    for (let char of expression) {
      if (/[a-zA-Z0-9]/.test(char)) {
        result += char
      } else if (char === '(') {
        stack.push(char)
      } else if (char === ')') {
        while (stack.length && stack[stack.length - 1] !== '(') {
          result += stack.pop()
        }
        stack.pop()
      } else {
        while (stack.length && precedence[stack[stack.length - 1]] >= precedence[char]) {
          result += stack.pop()
        }
        stack.push(char)
      }
    }
    
    while (stack.length) {
      result += stack.pop()
    }
    
    return result
  }
}