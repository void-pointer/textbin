# Design Guidelines: Text Sharing Application

## Design Approach
**System**: Linear/GitHub-inspired minimalist utility design
**Rationale**: Utility-focused text-sharing tool requiring clarity, efficiency, and developer-friendly aesthetics. Clean, distraction-free interface prioritizing content readability.

**Key References**: Linear (typography/spacing), GitHub Gist (text display), Pastebin (functionality)

## Typography System
- **Primary Font**: Inter (Google Fonts) - headings and UI
- **Monospace Font**: JetBrains Mono (Google Fonts) - text display/code
- **Hierarchy**:
  - Page titles: text-3xl/4xl, font-semibold
  - Section headers: text-xl, font-medium
  - Body text: text-base
  - Monospace content: text-sm, leading-relaxed
  - Helper text: text-sm, opacity-70

## Layout & Spacing System
**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20
- Consistent use of these values for padding, margins, gaps
- Component internal spacing: p-4 to p-6
- Section spacing: py-12 to py-20
- Element gaps: gap-4 to gap-8

**Container Strategy**:
- Max-width: max-w-4xl for forms, max-w-6xl for text display
- Centered layouts: mx-auto
- Responsive padding: px-4 md:px-8

## Page Layouts

### Home/Input Page
**Structure**: Centered single-column layout, no hero image needed
- **Header**: Simple logo/title + minimal navigation (60px height)
- **Main Content**: 
  - Centered container (max-w-4xl)
  - Large heading explaining the service
  - Large textarea (min-h-96) with monospace font
  - Character/line counter below textarea
  - Primary action button (prominent, full-width on mobile)
  - Optional settings (expiration, syntax highlighting) in collapsible section
- **Footer**: Minimal - just credits/links

### View Page
**Structure**: Full-width text display with sidebar controls
- **Header**: Logo + "Create New" button, share controls
- **Layout**: Two-column on desktop (sidebar + content)
  - **Sidebar** (fixed, left, w-64): 
    - Copy link button (prominent)
    - Download button
    - Raw view toggle
    - Metadata (created date, expires)
  - **Content Area**: 
    - Full-width monospace text display
    - Line numbers in gutter (optional)
    - Syntax highlighting wrapper
- **Mobile**: Stack sidebar above content

## Component Library

### Buttons
- **Primary**: Rounded-lg, px-6 py-3, font-medium, shadow-sm
- **Secondary**: Border variant, same sizing
- **Icon buttons**: Square (p-3), rounded-lg
- All buttons: transition-all duration-200

### Textarea
- Border-2, rounded-lg
- Monospace font
- p-4 internal padding
- Focus ring (ring-2)
- Resize-y enabled

### Cards/Containers
- Border variant, rounded-xl
- p-6 to p-8 internal padding
- Subtle shadow on interactive elements

### Copy-to-Clipboard
- Icon + "Copy Link" text
- Success state animation (checkmark)
- Tooltip on hover

### Icons
**Library**: Heroicons (via CDN)
- Copy, Link, Download, Check, Settings icons
- Size: w-5 h-5 standard, w-6 h-6 for prominent actions

## Interaction Patterns

### Text Input Flow
1. User lands on clean, focused input page
2. Textarea auto-focuses on page load
3. Submit button activates when text present
4. Loading state during submission
5. Redirect to view page with success indicator

### Link Sharing
- Automatic link copy on view page load (optional toast)
- Persistent copy button in header/sidebar
- Share button with native share API (mobile)

## Accessibility
- High contrast text ratios for readability
- Focus indicators on all interactive elements (ring-2)
- Keyboard shortcuts: Ctrl/Cmd+Enter to submit
- Screen reader labels for all icon buttons
- Semantic HTML structure (main, aside, article)

## Responsive Behavior
**Breakpoints**: md (768px), lg (1024px)

**Mobile (base)**:
- Single column layouts
- Full-width buttons
- Stacked sidebar above content
- Reduced padding (px-4, py-8)

**Tablet (md)**:
- Maintain single column for input
- Two-column for view page (collapsible sidebar)

**Desktop (lg)**:
- Max-width containers
- Fixed sidebar on view page
- Generous spacing (px-8, py-16)

## Performance Considerations
- Lazy load syntax highlighting library
- Virtual scrolling for very large text content
- Minimal animations (subtle transitions only)
- CDN-hosted fonts and icons

---

**No Images Required**: This is a utility application - no hero images or decorative imagery needed. Focus is entirely on text content and functional clarity.