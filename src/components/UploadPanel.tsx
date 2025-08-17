import { useState } from 'react'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet'
import { Button } from './ui/button'
import { Textarea } from './ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Label } from './ui/label'
import { Upload } from '@phosphor-icons/react'

interface UploadPanelProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddCodeBlock: (prompt: string, code: string, type: 'html' | 'javascript' | 'css' | 'other') => void
}

export function UploadPanel({ open, onOpenChange, onAddCodeBlock }: UploadPanelProps) {
  const [prompt, setPrompt] = useState('')
  const [code, setCode] = useState('')
  const [type, setType] = useState<'html' | 'javascript' | 'css' | 'other'>('html')

  const handleSubmit = () => {
    if (prompt.trim() && code.trim()) {
      onAddCodeBlock(prompt, code, type)
      setPrompt('')
      setCode('')
      setType('html')
      onOpenChange(false)
    }
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      const content = e.target?.result as string
      
      // Auto-detect file type
      let detectedType: 'html' | 'javascript' | 'css' | 'other' = 'other'
      if (file.name.endsWith('.html')) detectedType = 'html'
      else if (file.name.endsWith('.js') || file.name.endsWith('.jsx') || file.name.endsWith('.ts') || file.name.endsWith('.tsx')) detectedType = 'javascript'
      else if (file.name.endsWith('.css')) detectedType = 'css'
      
      setCode(content)
      setType(detectedType)
      setPrompt(`Uploaded ${file.name}`)
    }
    reader.readAsText(file)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="h-[80vh]">
        <SheetHeader>
          <SheetTitle>Add Code Block</SheetTitle>
        </SheetHeader>
        
        <div className="space-y-4 mt-6">
          <div>
            <Label htmlFor="file-upload">Upload File (Optional)</Label>
            <input
              id="file-upload"
              type="file"
              accept=".html,.js,.jsx,.ts,.tsx,.css,.txt"
              onChange={handleFileUpload}
              className="w-full p-2 bg-input border border-border rounded-md text-sm"
            />
          </div>

          <div>
            <Label htmlFor="type">Code Type</Label>
            <Select value={type} onValueChange={(value: any) => setType(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="html">HTML</SelectItem>
                <SelectItem value="javascript">JavaScript</SelectItem>
                <SelectItem value="css">CSS</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="prompt">Prompt</Label>
            <Textarea
              id="prompt"
              placeholder="Enter the prompt that created this code..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="min-h-[100px] font-sans"
            />
          </div>

          <div>
            <Label htmlFor="code">Code</Label>
            <Textarea
              id="code"
              placeholder="Paste your code here..."
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="min-h-[200px] font-mono text-sm"
            />
          </div>

          <Button 
            onClick={handleSubmit} 
            className="w-full"
            disabled={!prompt.trim() || !code.trim()}
          >
            <Upload className="mr-2 h-4 w-4" />
            Add Code Block
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}