import { useRef, useEffect, useState, useCallback } from 'react'
import { CodeBlockCard } from './CodeBlockCard'
import { ConnectionLines } from './ConnectionLines'
import { MobileZoomControls } from './MobileZoomControls'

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

interface InfiniteCanvasProps {
  codeBlocks: CodeBlock[]
  showConnections: boolean
  onUpdateBlocks: (blocks: CodeBlock[]) => void
  onDuplicateBlock: (block: CodeBlock) => void
}

export function InfiniteCanvas({ codeBlocks, showConnections, onUpdateBlocks, onDuplicateBlock }: InfiniteCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [transform, setTransform] = useState({ x: 0, y: 0, scale: 1 })
  const [isDragging, setIsDragging] = useState(false)
  const [lastTouch, setLastTouch] = useState<{ x: number; y: number } | null>(null)
  const [initialDistance, setInitialDistance] = useState<number | null>(null)
  const [initialScale, setInitialScale] = useState(1)
  const [pinchCenter, setPinchCenter] = useState<{ x: number; y: number } | null>(null)
  const [initialTransform, setInitialTransform] = useState({ x: 0, y: 0 })
  const [lastTap, setLastTap] = useState<number>(0)
  const [isZooming, setIsZooming] = useState(false)

  // Home to first uploaded code block on mount
  useEffect(() => {
    if (codeBlocks.length > 0 && transform.x === 0 && transform.y === 0 && transform.scale === 1) {
      const firstBlock = codeBlocks.sort((a, b) => 
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      )[0]
      
      setTransform({
        x: -firstBlock.position.x + window.innerWidth / 2 - 200,
        y: -firstBlock.position.y + window.innerHeight / 2 - 200,
        scale: 1
      })
    }
  }, [codeBlocks.length])

  const resetToFirstBlock = useCallback(() => {
    if (codeBlocks.length > 0) {
      const firstBlock = codeBlocks.sort((a, b) => 
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      )[0]
      
      setTransform({
        x: -firstBlock.position.x + window.innerWidth / 2 - 200,
        y: -firstBlock.position.y + window.innerHeight / 2 - 200,
        scale: 1
      })
    }
  }, [codeBlocks])

  const zoomIn = useCallback(() => {
    setIsZooming(true)
    setTransform(prev => {
      const newScale = Math.min(3, prev.scale * 1.3)
      const centerX = window.innerWidth / 2
      const centerY = window.innerHeight / 2
      
      // Zoom towards center of screen
      const scaleRatio = newScale / prev.scale
      const newX = centerX - (centerX - prev.x) * scaleRatio
      const newY = centerY - (centerY - prev.y) * scaleRatio
      
      return { x: newX, y: newY, scale: newScale }
    })
    setTimeout(() => setIsZooming(false), 200)
  }, [])

  const zoomOut = useCallback(() => {
    setIsZooming(true)
    setTransform(prev => {
      const newScale = Math.max(0.1, prev.scale * 0.75)
      const centerX = window.innerWidth / 2
      const centerY = window.innerHeight / 2
      
      // Zoom towards center of screen
      const scaleRatio = newScale / prev.scale
      const newX = centerX - (centerX - prev.x) * scaleRatio
      const newY = centerY - (centerY - prev.y) * scaleRatio
      
      return { x: newX, y: newY, scale: newScale }
    })
    setTimeout(() => setIsZooming(false), 200)
  }, [])

  const handleDoubleTap = useCallback((clientX: number, clientY: number) => {
    setIsZooming(true)
    setTransform(prev => {
      const newScale = prev.scale < 1.5 ? 2 : 1
      
      // Zoom towards tap location
      const scaleRatio = newScale / prev.scale
      const newX = clientX - (clientX - prev.x) * scaleRatio
      const newY = clientY - (clientY - prev.y) * scaleRatio
      
      return { x: newX, y: newY, scale: newScale }
    })
    setTimeout(() => setIsZooming(false), 300)
  }, [])

  const getDistance = (touch1: Touch, touch2: Touch) => {
    return Math.sqrt(
      Math.pow(touch2.clientX - touch1.clientX, 2) +
      Math.pow(touch2.clientY - touch1.clientY, 2)
    )
  }

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    // Don't handle canvas touch events if touching a code block or zoom controls
    const target = e.target as HTMLElement
    if (target.closest('.code-block-card') || target.closest('.mobile-zoom-controls')) {
      return
    }
    
    e.preventDefault()
    
    if (e.touches.length === 1) {
      setIsDragging(true)
      setLastTouch({ x: e.touches[0].clientX, y: e.touches[0].clientY })
    } else if (e.touches.length === 2) {
      setIsDragging(false)
      const distance = getDistance(e.touches[0], e.touches[1])
      setInitialDistance(distance)
      setInitialScale(transform.scale)
      
      // Calculate pinch center point
      const centerX = (e.touches[0].clientX + e.touches[1].clientX) / 2
      const centerY = (e.touches[0].clientY + e.touches[1].clientY) / 2
      setPinchCenter({ x: centerX, y: centerY })
      setInitialTransform({ x: transform.x, y: transform.y })
    }
  }, [transform.scale, transform.x, transform.y])

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    // Don't handle canvas touch events if touching a code block
    const target = e.target as HTMLElement
    if (target.closest('.code-block-card') || target.closest('.mobile-zoom-controls')) {
      return
    }
    
    e.preventDefault()
    
    if (e.touches.length === 1 && isDragging && lastTouch) {
      const deltaX = e.touches[0].clientX - lastTouch.x
      const deltaY = e.touches[0].clientY - lastTouch.y
      
      setTransform(prev => ({
        ...prev,
        x: prev.x + deltaX,
        y: prev.y + deltaY
      }))
      
      setLastTouch({ x: e.touches[0].clientX, y: e.touches[0].clientY })
    } else if (e.touches.length === 2 && initialDistance && initialScale && pinchCenter) {
      const distance = getDistance(e.touches[0], e.touches[1])
      const scaleChange = distance / initialDistance
      const newScale = Math.max(0.1, Math.min(3, initialScale * scaleChange))
      
      // Calculate zoom towards pinch center
      const scaleRatio = newScale / initialScale
      const newX = pinchCenter.x - (pinchCenter.x - initialTransform.x) * scaleRatio
      const newY = pinchCenter.y - (pinchCenter.y - initialTransform.y) * scaleRatio
      
      setTransform({
        x: newX,
        y: newY,
        scale: newScale
      })
    }
  }, [isDragging, lastTouch, initialDistance, initialScale, pinchCenter, initialTransform])

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    // Handle double-tap detection for single touch
    if (e.changedTouches.length === 1 && !isDragging) {
      const now = Date.now()
      const timeSinceLastTap = now - lastTap
      
      if (timeSinceLastTap < 300 && timeSinceLastTap > 0) {
        // Double tap detected
        const touch = e.changedTouches[0]
        handleDoubleTap(touch.clientX, touch.clientY)
      }
      setLastTap(now)
    }
    
    setIsDragging(false)
    setLastTouch(null)
    setInitialDistance(null)
    setInitialScale(1)
    setPinchCenter(null)
    setInitialTransform({ x: 0, y: 0 })
  }, [isDragging, lastTap, handleDoubleTap])

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button === 0) {
      setIsDragging(true)
      setLastTouch({ x: e.clientX, y: e.clientY })
    }
  }, [])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (isDragging && lastTouch) {
      const deltaX = e.clientX - lastTouch.x
      const deltaY = e.clientY - lastTouch.y
      
      setTransform(prev => ({
        ...prev,
        x: prev.x + deltaX,
        y: prev.y + deltaY
      }))
      
      setLastTouch({ x: e.clientX, y: e.clientY })
    }
  }, [isDragging, lastTouch])

  const handleMouseUp = useCallback(() => {
    setIsDragging(false)
    setLastTouch(null)
  }, [])

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault()
    const scaleChange = e.deltaY > 0 ? 0.9 : 1.1
    const newScale = Math.max(0.1, Math.min(3, transform.scale * scaleChange))
    
    // Zoom towards cursor position
    const rect = e.currentTarget.getBoundingClientRect()
    const cursorX = e.clientX - rect.left
    const cursorY = e.clientY - rect.top
    
    const scaleRatio = newScale / transform.scale
    const newX = cursorX - (cursorX - transform.x) * scaleRatio
    const newY = cursorY - (cursorY - transform.y) * scaleRatio
    
    setTransform({
      x: newX,
      y: newY,
      scale: newScale
    })
  }, [transform])

  return (
    <div
      ref={containerRef}
      className="w-full h-full overflow-hidden cursor-grab active:cursor-grabbing canvas-container"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
    >
      <div
        className="relative origin-top-left canvas-transform"
        style={{
          transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})`,
          width: '6000px',
          height: '5000px',
          transition: (isDragging || initialDistance) ? 'none' : isZooming ? 'transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)' : 'transform 0.1s ease-out'
        }}
      >
        {/* Column Headers */}
        <div className="absolute top-20 text-xl font-semibold text-primary" style={{ left: '50px' }}>HTML</div>
        <div className="absolute top-20 text-xl font-semibold text-primary" style={{ left: '450px' }}>JavaScript</div>
        <div className="absolute top-20 text-xl font-semibold text-primary" style={{ left: '850px' }}>CSS</div>
        <div className="absolute top-20 text-xl font-semibold text-primary" style={{ left: '1250px' }}>Other</div>
        <div className="absolute top-20 text-xl font-semibold text-primary" style={{ left: '1650px' }}>Versions</div>

        {/* Column Separators */}
        <div className="absolute top-0 w-px h-full bg-border opacity-30" style={{ left: '350px' }} />
        <div className="absolute top-0 w-px h-full bg-border opacity-30" style={{ left: '750px' }} />
        <div className="absolute top-0 w-px h-full bg-border opacity-30" style={{ left: '1150px' }} />
        <div className="absolute top-0 w-px h-full bg-border opacity-30" style={{ left: '1550px' }} />

        {/* Connection Lines */}
        {showConnections && (
          <ConnectionLines codeBlocks={codeBlocks} />
        )}

        {/* Code Blocks */}
        {codeBlocks.map((block) => {
          const relatedBlocks = codeBlocks.filter(b => 
            b.title === block.title && 
            b.type === block.type && 
            b.id !== block.id
          )
          
          return (
            <CodeBlockCard
              key={block.id}
              block={block}
              relatedBlocks={relatedBlocks}
              onUpdate={(updatedBlock) => {
                onUpdateBlocks(codeBlocks.map(b => b.id === block.id ? updatedBlock : b))
              }}
              onDuplicate={() => onDuplicateBlock(block)}
            />
          )
        })}
      </div>

      {/* Mobile Zoom Controls */}
      <div className="mobile-zoom-controls">
        <MobileZoomControls
          scale={transform.scale}
          onZoomIn={zoomIn}
          onZoomOut={zoomOut}
          onResetView={resetToFirstBlock}
        />
      </div>
    </div>
  )
}