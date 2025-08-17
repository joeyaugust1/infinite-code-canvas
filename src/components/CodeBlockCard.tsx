import { useState, useRef } from 'react'
import { Card } from './ui/card'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { CodeBlockSettings } from './CodeBlockSettings'
import { Move } from '@phosphor-icons/react'

interface CodeBlock {
  id: string
  type: 'html' | 'javascript' | 'css' | 'other'
  title: string
  prompt: string
  code: string
  version: number
  position: { x: number; y: number }
  createdAt: string
  isDraggable?: boolean
  showGroupBorder?: boolean
}

interface CodeBlockCardProps {
  block: CodeBlock
  onUpdate: (block: CodeBlock) => void
  onDuplicate: () => void
  relatedBlocks?: CodeBlock[]
}

export function CodeBlockCard({ block, onUpdate, onDuplicate, relatedBlocks = [] }: CodeBlockCardProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null)
  const [isTouchDragging, setIsTouchDragging] = useState(false)
  const [holdTimer, setHoldTimer] = useState<NodeJS.Timeout | null>(null)
  const cardRef = useRef<HTMLDivElement>(null)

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

  const handleMouseDown = (e: React.MouseEvent) => {
    if (block.isDraggable) {
      e.stopPropagation()
      setIsDragging(true)
      setDragStart({ x: e.clientX, y: e.clientY })
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && dragStart && block.isDraggable) {
      e.stopPropagation()
      const deltaX = e.clientX - dragStart.x
      const deltaY = e.clientY - dragStart.y
      
      onUpdate({
        ...block,
        position: {
          x: block.position.x + deltaX,
          y: block.position.y + deltaY
        }
      })
      
      setDragStart({ x: e.clientX, y: e.clientY })
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
    setDragStart(null)
  }

  // Touch handlers for mobile drag support
  const handleTouchStart = (e: React.TouchEvent) => {
    if (!block.isDraggable) return
    
    e.stopPropagation()
    const touch = e.touches[0]
    setDragStart({ x: touch.clientX, y: touch.clientY })
    
    // Start hold timer for drag activation
    const timer = setTimeout(() => {
      setIsTouchDragging(true)
    }, 500) // 500ms hold to activate drag
    
    setHoldTimer(timer)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isTouchDragging || !dragStart || !block.isDraggable) return
    
    e.preventDefault()
    e.stopPropagation()
    
    const touch = e.touches[0]
    const deltaX = touch.clientX - dragStart.x
    const deltaY = touch.clientY - dragStart.y
    
    onUpdate({
      ...block,
      position: {
        x: block.position.x + deltaX,
        y: block.position.y + deltaY
      }
    })
    
    setDragStart({ x: touch.clientX, y: touch.clientY })
  }

  const handleTouchEnd = () => {
    if (holdTimer) {
      clearTimeout(holdTimer)
      setHoldTimer(null)
    }
    setIsTouchDragging(false)
    setDragStart(null)
  }

  const handleMoveButtonPress = () => {
    setIsTouchDragging(true)
  }

  const handleMoveButtonRelease = () => {
    setIsTouchDragging(false)
    setDragStart(null)
  }

  // Calculate group border style
  const getGroupBorderStyle = () => {
    if (!block.showGroupBorder || relatedBlocks.length === 0) return null
    
    const allBlocks = [block, ...relatedBlocks]
    const minX = Math.min(...allBlocks.map(b => b.position.x))
    const maxX = Math.max(...allBlocks.map(b => b.position.x + 320)) // 320 is card width
    const minY = Math.min(...allBlocks.map(b => b.position.y))
    const maxY = Math.max(...allBlocks.map(b => b.position.y + 400)) // approximate card height
    
    return {
      position: 'absolute' as const,
      left: minX - 10,
      top: minY - 10,
      width: maxX - minX + 20,
      height: maxY - minY + 20,
      border: '2px dashed rgba(99, 102, 241, 0.5)',
      borderRadius: '8px',
      pointerEvents: 'none' as const,
      zIndex: -1
    }
  }

  const groupBorderStyle = getGroupBorderStyle()

  return (
    <>
      {/* Group Border */}
      {groupBorderStyle && (
        <div style={groupBorderStyle} />
      )}
      
      <Card 
        ref={cardRef}
        className={`code-block-card absolute w-80 bg-card border-border shadow-lg relative ${
          block.isDraggable ? 'cursor-move' : ''
        } ${(isDragging || isTouchDragging) ? 'z-50' : 'z-10'} ${
          isTouchDragging ? 'ring-2 ring-primary ring-opacity-50' : ''
        }`}
        style={{
          left: block.position.x,
          top: block.position.y
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Settings Button */}
        <CodeBlockSettings
          block={block}
          onUpdate={onUpdate}
          onDuplicate={onDuplicate}
        />

        {/* Mobile Touch Drag Button - Only show when draggable is enabled */}
        {block.isDraggable && (
          <Button
            size="sm"
            variant={isTouchDragging ? "default" : "outline"}
            className={`absolute -top-2 -left-12 h-10 w-10 p-0 touch-none select-none transition-all duration-200 ${
              isTouchDragging 
                ? 'bg-primary text-primary-foreground shadow-lg scale-110' 
                : 'bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground'
            } border-border z-10`}
            onTouchStart={(e) => {
              e.stopPropagation()
              handleMoveButtonPress()
              const touch = e.touches[0]
              setDragStart({ x: touch.clientX, y: touch.clientY })
            }}
            onTouchMove={(e) => {
              if (!isTouchDragging || !dragStart) return
              
              e.preventDefault()
              e.stopPropagation()
              
              const touch = e.touches[0]
              const deltaX = touch.clientX - dragStart.x
              const deltaY = touch.clientY - dragStart.y
              
              onUpdate({
                ...block,
                position: {
                  x: block.position.x + deltaX,
                  y: block.position.y + deltaY
                }
              })
              
              setDragStart({ x: touch.clientX, y: touch.clientY })
            }}
            onTouchEnd={(e) => {
              e.stopPropagation()
              handleMoveButtonRelease()
            }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <Move 
              size={16} 
              weight={isTouchDragging ? "fill" : "regular"} 
              className={isTouchDragging ? "animate-pulse" : ""}
            />
          </Button>
        )}

        {/* Touch Instructions - Show briefly when drag is enabled */}
        {block.isDraggable && !isTouchDragging && (
          <div className="absolute -top-8 -left-12 text-xs text-muted-foreground whitespace-nowrap pointer-events-none opacity-70">
            Hold to drag
          </div>
        )}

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
    </>
  )
}