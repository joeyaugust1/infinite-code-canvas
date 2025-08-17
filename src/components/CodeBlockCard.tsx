import { Card } from './ui/card'
import { Badge } from './ui/badge'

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

interface CodeBlockCardProps {
  block: CodeBlock
  onUpdate: (block: CodeBlock) => void
}

export function CodeBlockCard({ block }: CodeBlockCardProps) {
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'html': return 'bg-orange-500'
      case 'javascript': return 'bg-yellow-500'
      case 'css': return 'bg-blue-500'
      default: return 'bg-gray-500'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <Card 
      className="absolute w-80 bg-card border-border shadow-lg"
      style={{
        left: block.position.x,
        top: block.position.y
      }}
    >
      <div className="p-4 space-y-3">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge className={`${getTypeColor(block.type)} text-white`}>
              {block.type.toUpperCase()}
            </Badge>
            <Badge variant="outline" className="text-xs">
              V{block.version}
            </Badge>
          </div>
          <span className="text-xs text-muted-foreground">
            {formatDate(block.createdAt)}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-semibold text-card-foreground text-sm leading-tight">
          {block.title}
        </h3>

        {/* Prompt */}
        <div className="bg-muted p-3 rounded-md">
          <div className="text-xs font-medium text-muted-foreground mb-1">Prompt:</div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {block.prompt}
          </p>
        </div>

        {/* Code */}
        <div className="bg-secondary p-3 rounded-md">
          <div className="text-xs font-medium text-secondary-foreground mb-2">Code:</div>
          <pre className="text-xs text-secondary-foreground font-mono leading-relaxed whitespace-pre-wrap overflow-hidden">
            {block.code}
          </pre>
        </div>
      </div>
    </Card>
  )
}