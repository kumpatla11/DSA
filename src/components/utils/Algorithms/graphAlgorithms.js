// src/utils/algorithms/graphAlgorithms.js
export const graphAlgorithms = {
  // BFS traversal
  bfs: (graph, start) => {
    const visited = new Set()
    const queue = [start]
    const result = []
    
    while (queue.length) {
      const node = queue.shift()
      if (!visited.has(node)) {
        visited.add(node)
        result.push(node)
        const neighbors = graph[node] || []
        for (let neighbor of neighbors) {
          if (!visited.has(neighbor)) {
            queue.push(neighbor)
          }
        }
      }
    }
    
    return result
  },

  // DFS traversal
  dfs: (graph, start) => {
    const visited = new Set()
    const result = []
    
    const traverse = (node) => {
      if (visited.has(node)) return
      visited.add(node)
      result.push(node)
      const neighbors = graph[node] || []
      for (let neighbor of neighbors) {
        traverse(neighbor)
      }
    }
    
    traverse(start)
    return result
  },

  // Dijkstra's algorithm for shortest path
  dijkstra: (graph, start) => {
    const distances = {}
    const visited = new Set()
    const previous = {}
    
    for (let node in graph) {
      distances[node] = Infinity
    }
    distances[start] = 0
    
    while (visited.size < Object.keys(graph).length) {
      let minNode = null
      let minDistance = Infinity
      
      for (let node in distances) {
        if (!visited.has(node) && distances[node] < minDistance) {
          minNode = node
          minDistance = distances[node]
        }
      }
      
      if (!minNode) break
      visited.add(minNode)
      
      const neighbors = graph[minNode] || []
      for (let neighbor of neighbors) {
        const [node, weight] = neighbor
        const distance = minDistance + weight
        if (distance < distances[node]) {
          distances[node] = distance
          previous[node] = minNode
        }
      }
    }
    
    return { distances, previous }
  }
}