import { useState } from 'react'
import { Button } from './ui/button'
import { Card } from './ui/card'
import { Switch } from './ui/switch'
import { Label } from './ui/label'
import { Settings, Copy, Move } from '@phosphor-icons/react'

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

interface CodeBlockSettingsProps {
  block: CodeBlock
  onUpdate: (block: CodeBlock) => void
  onDuplicate: () => void
}

export function CodeBlockSettings({ block, onUpdate, onDuplicate }: CodeBlockSettingsProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleToggleDraggable = (enabled: boolean) => {
    onUpdate({ ...block, isDraggable: enabled })
  }

  const handleToggleGroupBorder = (enabled: boolean) => {
    onUpdate({ ...block, showGroupBorder: enabled })
  }

  if (!isOpen) {
    return (
      <Button
        size="sm"
        variant="outline"
        onClick={() => setIsOpen(true)}
        className="absolute -top-2 -right-2 h-6 w-6 p-0 bg-secondary text-secondary-foreground border-border z-10"
      >
        <Settings size={12} />
      </Button>
    )
  }

  return (
    <Card className="absolute -top-2 -right-2 w-64 bg-popover border-border shadow-lg z-20">
      <div className="p-4 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h4 className="font-semibold text-sm text-popover-foreground">Block Settings</h4>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setIsOpen(false)}
            className="h-6 w-6 p-0"
          >
            ×
          </Button>
        </div>

        {/* Draggable Toggle */}
        <div className="flex items-center justify-between">
          <Label htmlFor="draggable" className="text-sm text-popover-foreground flex items-center gap-2">
            <Move size={14} />
            Allow Moving
          </Label>
          <Switch
            id="draggable"
            checked={block.isDraggable || false}
            onCheckedChange={handleToggleDraggable}
          />
        </div>

        {/* Group Border Toggle */}
        <div className="flex items-center justify-between">
          <Label htmlFor="groupBorder" className="text-sm text-popover-foreground">
            Group Border
          </Label>
          <Switch
            id="groupBorder"
            checked={block.showGroupBorder || false}
            onCheckedChange={handleToggleGroupBorder}
          />
        </div>

        {/* Duplicate Button */}
        <Button
          onClick={() => {
            onDuplicate()
            setIsOpen(false)
          }}
          className="w-full h-8 text-xs"
          variant="outline"
        >
          <Copy size={12} className="mr-2" />
          Duplicate as V{block.version + 1}
        </Button>
      </div>
    </Card>
  )
}