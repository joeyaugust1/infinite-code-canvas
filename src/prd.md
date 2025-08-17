# Code Canvas Viewer - Product Requirements Document

## Core Purpose & Success
- **Mission Statement**: Provide an infinite canvas for organizing and visualizing code relationships across HTML, JavaScript, CSS, and other languages with individual code block management.
- **Success Indicators**: 
  - Easy upload and organization of code prompts and resulting code
  - Clear visual separation of code types in columns
  - Individual code block control for positioning and grouping
  - Intuitive mobile-first touch interactions for zooming and panning
- **Experience Qualities**: Organized, Intuitive, Visual

## Project Classification & Approach
- **Complexity Level**: Complex Application (advanced functionality, data persistence, interactive canvas)
- **Primary User Activity**: Creating and Interacting (managing code blocks, viewing relationships)

## Thought Process for Feature Selection
- **Core Problem Analysis**: Developers need to track code prompts and their resulting implementations across different languages, with version control and relationship visualization
- **User Context**: Mobile-first usage for reviewing and organizing code on-the-go
- **Critical Path**: Upload → Organize → Visualize relationships → Manage versions
- **Key Moments**: 
  1. First code upload and automatic positioning
  2. Individual code block settings access
  3. Version management and duplication

## Essential Features

### Core Canvas System
- **Infinite scrollable canvas** with touch/mouse navigation
- **Automatic column organization** (HTML, JavaScript, CSS, Other, Versions)
- **Zoom functionality** optimized for mobile pinch gestures
- **Auto-home to first uploaded code** for consistent starting point

### Code Block Management
- **Individual settings panel** for each code block with gear icon
- **Draggable positioning** toggle per code block
- **Version duplication** with automatic placement in versions column
- **Group border visualization** for related code versions

### Upload and Organization
- **Prompt and code upload interface** with type detection
- **Automatic title generation** from first sentence of prompt
- **Version tracking** with V1, V2, V3 numbering
- **Smart positioning** - V1 in main columns, V2+ in versions area

### Visual Connections
- **Connection lines** showing code relationships (toggle)
- **Column separators** for visual organization
- **Group borders** for related code versions

## Design Direction

### Visual Tone & Identity
- **Emotional Response**: Professional yet approachable, organized, clarity-focused
- **Design Personality**: Clean, technical, modern with subtle visual hierarchy
- **Visual Metaphors**: Canvas/workspace metaphor for infinite exploration
- **Simplicity Spectrum**: Minimal interface that reveals complexity through interaction

### Color Strategy
- **Color Scheme Type**: Dark theme with strategic accent colors
- **Primary Color**: Deep blue (`oklch(0.7 0.15 240)`) for interactive elements
- **Secondary Colors**: Subtle grays for backgrounds and borders
- **Accent Color**: Green (`oklch(0.75 0.15 140)`) for success states and highlights
- **Color Psychology**: Dark background reduces eye strain during long coding sessions
- **Code Type Colors**:
  - HTML: Orange for warmth and structure
  - JavaScript: Yellow for energy and dynamism
  - CSS: Blue for styling and presentation
  - Other: Gray for flexibility

### Typography System
- **Font Pairing Strategy**: Inter for UI text, JetBrains Mono for code
- **Typographic Hierarchy**: Clear distinction between headers, body text, and code
- **Font Personality**: Professional, technical, highly legible
- **Readability Focus**: Optimized for small mobile screens with appropriate sizing
- **Which fonts**: Inter (Google Fonts) for interface, JetBrains Mono for code
- **Legibility Check**: Both fonts tested for mobile readability

### Visual Hierarchy & Layout
- **Attention Direction**: Code type badges draw eye, then title, then content
- **White Space Philosophy**: Generous padding within cards, structured gaps between columns
- **Grid System**: Column-based organization with consistent 400px spacing
- **Responsive Approach**: Touch-optimized controls with 44px minimum touch targets
- **Content Density**: Balance between information richness and mobile usability

### Animations
- **Purposeful Meaning**: Smooth canvas transformations communicate spatial relationships
- **Hierarchy of Movement**: Canvas zoom/pan primary, individual block dragging secondary
- **Contextual Appropriateness**: Subtle transitions that don't interfere with touch interactions

### UI Elements & Component Selection
- **Component Usage**: 
  - Cards for code blocks with clear content hierarchy
  - Floating action buttons for primary actions
  - Dialogs for upload and settings
  - Switches for toggleable options
- **Component Customization**: Dark theme adaptations with high contrast
- **Component States**: Clear hover/active states for touch compatibility
- **Icon Selection**: Phosphor icons for consistency and clarity
- **Mobile Adaptation**: Touch-optimized sizing and spacing throughout

### Visual Consistency Framework
- **Design System Approach**: Component-based with consistent spacing and colors
- **Style Guide Elements**: Consistent border radius, shadow depths, color usage
- **Visual Rhythm**: Predictable spacing patterns create order
- **Brand Alignment**: Technical aesthetic appropriate for developer tools

### Accessibility & Readability
- **Contrast Goal**: WCAG AA compliance maintained across all elements
- **Touch Targets**: Minimum 44px for all interactive elements
- **Text Legibility**: High contrast ratios for all text on background colors

## Edge Cases & Problem Scenarios
- **Large Code Blocks**: Scrollable content within fixed card dimensions
- **Many Versions**: Automatic layout in versions column with overflow handling
- **Touch Conflicts**: Prevent accidental canvas movement when interacting with cards
- **Performance**: Efficient rendering for large numbers of code blocks

## Implementation Considerations
- **Scalability Needs**: Efficient canvas rendering and data persistence
- **Testing Focus**: Touch gesture accuracy and performance on mobile devices
- **Critical Questions**: How to balance information density with mobile usability

## Reflection
- This approach uniquely serves the need for visual code organization with individual control
- The mobile-first design acknowledges modern development workflows
- Version management system prevents layout conflicts while maintaining organization
- Individual settings provide granular control without cluttering the interface