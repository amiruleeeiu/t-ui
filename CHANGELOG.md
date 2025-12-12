# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-12-06

### Added

#### Form Components

- **Button** - Versatile button with 5 variants (primary, secondary, outline, ghost, danger), 3 sizes, loading states, and icon support
- **Input** - Text input with labels, error messages, helper text, and left/right addons
- **Select** - Dropdown with searchable functionality and custom option rendering
- **Checkbox** - Animated checkbox with custom styling
- **Radio** - Radio button input with smooth animations
- **Textarea** - Multi-line text input with auto-resize support
- **Switch** - Toggle switch with Framer Motion animations
- **FileUpload** - Drag-and-drop file upload with preview

#### Overlay Components

- **Modal** - Dialog modal with backdrop, multiple sizes, and smooth animations
- **Drawer** - Slide-in panel from any direction (left, right, top, bottom)
- **Tooltip** - Contextual tooltip with 4 positions and customizable delay
- **Toast** - Notification system with 5 variants (default, success, error, warning, info)

#### Data Display Components

- **Table** - Responsive data table with striped rows, hover effects, and custom column rendering
- **Card** - Content container with CardHeader, CardBody, and CardFooter sub-components
- **Badge** - Status badges with 6 variants and 3 sizes
- **Accordion** - Collapsible content sections with single/multiple expand modes
- **Tabs** - Tabbed interface with 3 variants (line, enclosed, soft)

#### Utility Components

- **Loader** - Loading indicators with 4 variants (spinner, dots, pulse, bars)
- **Pagination** - Page navigation with customizable max visible pages
- **Datepicker** - Calendar date picker using react-day-picker

#### Hooks

- `useDisclosure` - Manage open/close state for modals and drawers
- `useToast` - Show toast notifications
- `useClickOutside` - Detect clicks outside an element
- `useEscapeKey` - Handle escape key press
- `useBodyScrollLock` - Lock body scroll when overlay is open

#### Context Providers

- `ToastProvider` - Context provider for toast notification system

#### Utilities

- `cn` - Utility for merging Tailwind CSS classes with clsx

#### Features

- Full TypeScript support with comprehensive type definitions
- Framer Motion animations for smooth transitions
- Tailwind CSS v4 for styling
- Tree-shakeable ES modules
- Responsive and mobile-friendly design
- ARIA-compliant accessibility features
- Comprehensive documentation
- Interactive demo application

### Technical Details

- Built with React 19
- TypeScript 5.2+
- Tailwind CSS 4
- Framer Motion 12
- Vite 7 for bundling
- date-fns for date manipulation
- react-day-picker for calendar UI

### Developer Experience

- Full IntelliSense support in VS Code
- Detailed prop documentation
- Usage examples for all components
- ESLint configuration
- Ready for npm publishing

[1.0.0]: https://github.com/yourusername/tui/releases/tag/v1.0.0
