import { Button } from './ui/button'
import { Plus, Minus, House } from '@phosphor-icons/react'

interface MobileZoomControlsProps {
  scale: number
  onZoomIn: () => void
  onZoomOut: () => void
  onResetView: () => void
}

export function MobileZoomControls({ scale, onZoomIn, onZoomOut, onResetView }: MobileZoomControlsProps) {
  const zoomPercentage = Math.round(scale * 100)
  
  return (
    <div className="absolute bottom-6 left-6 flex flex-col gap-3 z-50">
      {/* Zoom In Button */}
      <Button
        size="icon"
        onClick={onZoomIn}
        className="h-16 w-16 rounded-full bg-card/95 backdrop-blur-sm border-2 border-border/50 text-foreground hover:bg-card hover:border-primary/50 transition-all duration-200 touch-manipulation shadow-lg active:scale-95"
        disabled={scale >= 3}
      >
        <Plus size={28} weight="bold" />
      </Button>

      {/* Zoom Out Button */}
      <Button
        size="icon"
        onClick={onZoomOut}
        className="h-16 w-16 rounded-full bg-card/95 backdrop-blur-sm border-2 border-border/50 text-foreground hover:bg-card hover:border-primary/50 transition-all duration-200 touch-manipulation shadow-lg active:scale-95"
        disabled={scale <= 0.1}
      >
        <Minus size={28} weight="bold" />
      </Button>

      {/* Home/Reset View Button */}
      <Button
        size="icon"
        onClick={onResetView}
        className="h-16 w-16 rounded-full bg-primary/95 backdrop-blur-sm border-2 border-primary/50 text-primary-foreground hover:bg-primary hover:border-primary-foreground/30 transition-all duration-200 touch-manipulation shadow-lg active:scale-95"
      >
        <House size={28} weight="bold" />
      </Button>

      {/* Current Zoom Level Indicator */}
      <div className="bg-card/95 backdrop-blur-sm border-2 border-border/50 rounded-full px-4 py-3 text-sm font-mono text-center text-foreground min-w-16 shadow-lg">
        <div className="font-semibold">{zoomPercentage}%</div>
        <div className="text-xs text-muted-foreground mt-1">
          {zoomPercentage < 50 ? 'Far' : zoomPercentage > 150 ? 'Close' : 'Normal'}
        </div>
      </div>
    </div>
  )
}