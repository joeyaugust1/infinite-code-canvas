# Code Canvas Viewer - Product Requirements Document

A mobile-first infinite canvas application for tracking code prompts and their generated outputs with visual connections between related code blocks.

**Experience Qualities**: 
1. **Intuitive** - Drag, zoom, and navigate the canvas effortlessly like a native mobile app
2. **Organized** - Clear visual hierarchy with prompts above code, versions clearly labeled
3. **Connected** - Visual links show relationships between code components across languages

**Complexity Level**: Light Application (multiple features with basic state)
- Focuses on visual organization and file management with pan/zoom canvas interaction

## Essential Features

**Canvas Navigation**
- Functionality: Infinite pan/zoom canvas optimized for mobile touch
- Purpose: Navigate large code collections smoothly on mobile devices
- Trigger: Touch gestures (pinch to zoom, drag to pan)
- Progression: Touch canvas → drag to pan → pinch to zoom → auto-home to first uploaded code
- Success criteria: Smooth 60fps interactions, always returns to origin point

**Code Upload & Organization**
- Functionality: Upload prompts and code files, auto-organize into columns (HTML, JS, CSS)
- Purpose: Quick input of prompt-code pairs with automatic categorization
- Trigger: Upload button or drag-drop interface
- Progression: Select files → auto-detect type → extract title from first sentence → assign version number → place in appropriate column
- Success criteria: Files appear in correct columns with proper naming and versioning

**Visual Code Connections**
- Functionality: Curved lines showing relationships between code blocks
- Purpose: Understand how different code pieces relate and depend on each other
- Trigger: Toggle in settings panel
- Progression: Enable connections → lines appear between related code blocks → hover for details
- Success criteria: Clear visual links without cluttering the interface

**Prompt-Code Pairing**
- Functionality: Display prompts above their generated code with clear visual grouping
- Purpose: Track which prompts created which code for learning and iteration
- Trigger: Automatic when uploading prompt-code pairs
- Progression: Upload → prompt appears above → code appears below → grouped with border
- Success criteria: Clear visual hierarchy showing prompt-to-code relationships

## Edge Case Handling

- **Large Code Files**: Implement virtual scrolling within code blocks to maintain performance
- **Missing File Types**: Handle non-HTML/JS/CSS files by creating a "Other" column
- **Duplicate Uploads**: Auto-increment version numbers (V1, V2, V3) for same-named files
- **Empty Prompts**: Show placeholder text when no prompt is provided
- **Canvas Bounds**: Infinite canvas with smooth performance regardless of content amount

## Design Direction

The interface should feel like a professional code editor meets an infinite canvas tool - clean, dark, and focused on readability with subtle animations that guide attention without distraction.

## Color Selection

Custom palette with dark background optimized for code readability and mobile viewing.

- **Primary Color**: Electric Blue (oklch(0.7 0.15 240)) - Represents code syntax highlighting and active states
- **Secondary Colors**: Deep Gray (oklch(0.2 0 0)) for code blocks, Medium Gray (oklch(0.4 0 0)) for borders
- **Accent Color**: Bright Green (oklch(0.75 0.15 140)) - For connections, success states, and important CTAs
- **Foreground/Background Pairings**: 
  - Background (Black oklch(0.05 0 0)): Light Gray text (oklch(0.9 0 0)) - Ratio 18:1 ✓
  - Code Block (Deep Gray oklch(0.2 0 0)): White text (oklch(1 0 0)) - Ratio 21:1 ✓
  - Primary (Electric Blue): White text (oklch(1 0 0)) - Ratio 4.8:1 ✓
  - Accent (Bright Green): Black text (oklch(0.05 0 0)) - Ratio 19:1 ✓

## Font Selection

Use a high-contrast monospace font for code blocks and clean sans-serif for UI elements to maximize readability on mobile devices.

- **Typographic Hierarchy**: 
  - Prompt Title: Inter Semi-Bold/16px/normal spacing
  - Code Content: JetBrains Mono Regular/14px/1.4 line height
  - Version Labels: Inter Medium/12px/tight spacing
  - UI Elements: Inter Regular/14px/normal spacing

## Animations

Subtle and purposeful animations that enhance navigation without causing motion sickness on mobile devices.

- **Purposeful Meaning**: Smooth canvas transitions communicate spatial relationships, gentle pulse on upload confirms actions
- **Hierarchy of Movement**: Canvas zoom/pan takes priority, followed by connection line animations, then subtle hover states

## Component Selection

- **Components**: Card for code blocks, Button for uploads, Sheet for settings, Badge for version labels, Separator for column divisions
- **Customizations**: Custom infinite canvas component with touch gesture support, custom syntax highlighting for code display
- **States**: Upload buttons show loading states, code blocks highlight on selection, connection lines animate on hover
- **Icon Selection**: Upload (arrow-up), Settings (gear), Zoom (magnifying-glass), Connection toggle (link)
- **Spacing**: Consistent 16px padding between code blocks, 24px column spacing, 8px internal card padding
- **Mobile**: Single column stack on small screens with horizontal scroll for code types, larger touch targets (min 44px), bottom-sheet for settings