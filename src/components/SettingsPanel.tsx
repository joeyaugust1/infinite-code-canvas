import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet'
import { Switch } from './ui/switch'
import { Label } from './ui/label'
import { Button } from './ui/button'
import { Home } from '@phosphor-icons/react'

interface SettingsPanelProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  showConnections: boolean
  onToggleConnections: (show: boolean) => void
}

export function SettingsPanel({ 
  open, 
  onOpenChange, 
  showConnections, 
  onToggleConnections 
}: SettingsPanelProps) {
  const handleGoHome = () => {
    window.location.reload() // Simple way to reset to home position
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-80">
        <SheetHeader>
          <SheetTitle>Settings</SheetTitle>
        </SheetHeader>
        
        <div className="space-y-6 mt-6">
          <div className="flex items-center justify-between">
            <Label htmlFor="connections" className="text-sm font-medium">
              Show Connections
            </Label>
            <Switch
              id="connections"
              checked={showConnections}
              onCheckedChange={onToggleConnections}
            />
          </div>

          <div className="border-t pt-4">
            <Button 
              onClick={handleGoHome}
              variant="outline"
              className="w-full"
            >
              <Home className="mr-2 h-4 w-4" />
              Reset to Home
            </Button>
          </div>

          <div className="text-xs text-muted-foreground space-y-2">
            <h4 className="font-medium">How to use:</h4>
            <ul className="space-y-1">
              <li>• Drag to pan the canvas</li>
              <li>• Pinch to zoom in/out</li>
              <li>• Upload code with prompts</li>
              <li>• View connections between related code</li>
            </ul>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}