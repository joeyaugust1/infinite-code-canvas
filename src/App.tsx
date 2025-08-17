import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { InfiniteCanvas } from './components/InfiniteCanvas'
import { UploadPanel } from './components/UploadPanel'
import { SettingsPanel } from './components/SettingsPanel'
import { Button } from './components/ui/button'
import { Settings, Upload } from '@phosphor-icons/react'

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

function App() {
  const [codeBlocks, setCodeBlocks] = useKV<CodeBlock[]>('code-blocks', [])
  const [showConnections, setShowConnections] = useKV('show-connections', true)
  const [showUpload, setShowUpload] = useState(false)
  const [showSettings, setShowSettings] = useState(false)

  const addCodeBlock = (prompt: string, code: string, type: CodeBlock['type']) => {
    const title = prompt.split('.')[0].trim() || 'Untitled'
    const existingVersions = codeBlocks.filter(block => 
      block.title === title && block.type === type
    )
    const version = existingVersions.length + 1
    
    // Calculate position for new versions
    let columnX: number
    let columnY: number
    
    if (version === 1) {
      // First version goes in the main column
      columnX = type === 'html' ? 100 : type === 'javascript' ? 500 : type === 'css' ? 900 : 1300
      columnY = 100 + (codeBlocks.filter(b => b.type === type && b.version === 1).length * 400)
    } else {
      // Subsequent versions go to the right side near "Other" column
      const otherColumnBlocks = codeBlocks.filter(b => b.type === 'other' || b.version > 1)
      columnX = 1700 + (Math.floor(otherColumnBlocks.length / 10) * 400)
      columnY = 100 + ((otherColumnBlocks.length % 10) * 400)
    }
    
    const newBlock: CodeBlock = {
      id: `${Date.now()}-${Math.random()}`,
      type,
      title,
      prompt,
      code,
      version,
      position: { x: columnX, y: columnY },
      createdAt: new Date().toISOString(),
      isDraggable: false,
      showGroupBorder: false
    }
    
    setCodeBlocks(current => [...current, newBlock])
  }

  const duplicateCodeBlock = (block: CodeBlock) => {
    const existingVersions = codeBlocks.filter(b => 
      b.title === block.title && b.type === block.type
    )
    const newVersion = Math.max(...existingVersions.map(b => b.version)) + 1
    
    // Place duplicate on far right
    const farRightBlocks = codeBlocks.filter(b => b.position.x >= 1700)
    const columnX = 1700 + (Math.floor(farRightBlocks.length / 10) * 400)
    const columnY = 100 + ((farRightBlocks.length % 10) * 400)
    
    const duplicatedBlock: CodeBlock = {
      ...block,
      id: `${Date.now()}-${Math.random()}`,
      version: newVersion,
      position: { x: columnX, y: columnY },
      createdAt: new Date().toISOString()
    }
    
    setCodeBlocks(current => [...current, duplicatedBlock])
  }

  return (
    <div className="h-screen w-screen bg-background text-foreground overflow-hidden relative font-sans">
      <InfiniteCanvas 
        codeBlocks={codeBlocks}
        showConnections={showConnections}
        onUpdateBlocks={setCodeBlocks}
        onDuplicateBlock={duplicateCodeBlock}
      />
      
      <div className="absolute top-4 right-4 flex gap-2 z-50">
        <Button
          size="icon"
          onClick={() => setShowUpload(true)}
          className="h-12 w-12 rounded-full bg-primary text-primary-foreground"
        >
          <Upload size={20} />
        </Button>
        <Button
          size="icon"
          onClick={() => setShowSettings(true)}
          className="h-12 w-12 rounded-full bg-secondary text-secondary-foreground"
        >
          <Settings size={20} />
        </Button>
      </div>

      <UploadPanel
        open={showUpload}
        onOpenChange={setShowUpload}
        onAddCodeBlock={addCodeBlock}
      />

      <SettingsPanel
        open={showSettings}
        onOpenChange={setShowSettings}
        showConnections={showConnections}
        onToggleConnections={setShowConnections}
      />
    </div>
  )
}

export default App