interface CodeBlock {
  id: string
  type: 'html' | 'javascript' | 'css' | 'other'
  title: string
  prompt: string
  code: string
  version: number
  position: { x: number; y: number }
  createdAt: string
}

interface ConnectionLinesProps {
  codeBlocks: CodeBlock[]
}

export function ConnectionLines({ codeBlocks }: ConnectionLinesProps) {
  const getConnections = () => {
    const connections: Array<{ from: CodeBlock; to: CodeBlock }> = []
    
    // Simple heuristic: connect blocks with similar titles or that reference each other
    codeBlocks.forEach(block => {
      codeBlocks.forEach(otherBlock => {
        if (block.id !== otherBlock.id && block.type !== otherBlock.type) {
          // Check if one block references the other in code or prompt
          const blockText = `${block.prompt} ${block.code}`.toLowerCase()
          const otherText = `${otherBlock.prompt} ${otherBlock.code}`.toLowerCase()
          
          if (blockText.includes(otherBlock.title.toLowerCase()) || 
              otherText.includes(block.title.toLowerCase()) ||
              (block.title === otherBlock.title && block.version < otherBlock.version)) {
            connections.push({ from: block, to: otherBlock })
          }
        }
      })
    })
    
    return connections
  }

  const connections = getConnections()

  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
      {connections.map((connection, index) => {
        const fromX = connection.from.position.x + 160 // Card center
        const fromY = connection.from.position.y + 100
        const toX = connection.to.position.x + 160
        const toY = connection.to.position.y + 100
        
        // Create curved path
        const midX = (fromX + toX) / 2
        const midY = (fromY + toY) / 2
        const controlX = midX + (Math.abs(toX - fromX) * 0.3)
        const controlY = midY - Math.abs(toY - fromY) * 0.2
        
        const path = `M ${fromX} ${fromY} Q ${controlX} ${controlY} ${toX} ${toY}`
        
        return (
          <g key={`${connection.from.id}-${connection.to.id}-${index}`}>
            <path
              d={path}
              stroke="hsl(var(--accent))"
              strokeWidth="2"
              fill="none"
              opacity="0.6"
              className="animate-pulse"
            />
            {/* Arrow head */}
            <circle
              cx={toX}
              cy={toY}
              r="3"
              fill="hsl(var(--accent))"
              opacity="0.8"
            />
          </g>
        )
      })}
    </svg>
  )
}