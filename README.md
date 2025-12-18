# FlowTail - Modern React UI Component Library

<div align="center">
  <h3>A beautiful, modern React component library built with Tailwind CSS and Framer Motion</h3>
  <p>30+ fully customizable components with smooth animations</p>
</div>

## ✨ Features

- 🎨 **30+ Components** - All essential UI components you need
- 🎭 **Smooth Animations** - Powered by Framer Motion
- 🎯 **TypeScript** - Full type safety and IntelliSense
- 🎨 **Tailwind CSS** - Easily customizable with utility classes
- 📱 **Responsive** - Mobile-first design approach
- ♿ **Accessible** - ARIA compliant components
- 🚀 **Tree-shakeable** - Import only what you need
- 📦 **Zero Config** - Works out of the box

## 📦 Installation

```bash
npm install flowtail
# or
yarn add flowtail
# or
pnpm add flowtail
```

## 🚀 Quick Start

1. Import the CSS in your main file:

```tsx
import "flowtail/styles.css";
```

2. Import and use components:

```tsx
import { Button, Input, Modal } from "flowtail";

function App() {
  return (
    <div>
      <Button variant="primary">Click me</Button>
      <Input label="Email" placeholder="Enter your email" />
    </div>
  );
}
```

## 📚 Components

### Form Components

- **Button** - Versatile button with multiple variants and sizes
- **Input** - Text input with labels, errors, and addons
- **Select** - Dropdown with search functionality
- **Checkbox** - Animated checkbox input
- **Radio** - Radio button input
- **Textarea** - Multi-line text input
- **Switch** - Toggle switch with smooth animation
- **FileUpload** - Drag-and-drop file upload
- **IconButton** - Compact icon-based button

### Overlay Components

- **Modal** - Dialog with backdrop and animations
- **Drawer** - Slide-in panel from any direction
- **Tooltip** - Contextual information on hover
- **Toast** - Notification messages
- **Popover** - Floating content container

### Data Display

- **Table** - Data table with sorting and pagination support
- **Card** - Container with header, body, and footer
- **Badge** - Status and category indicators
- **Accordion** - Collapsible content sections
- **Tabs** - Tabbed interface with multiple variants

### Layout Components

- **Container** - Content wrapper with max-width
- **Flex** - Flexbox layout utility
- **Center** - Center content horizontally and vertically

### Typography

- **Heading** - Heading component with multiple sizes
- **Text** - Text component with variants

### Utility Components

- **Loader** - Multiple loading spinner variants
- **Spinner** - Loading spinner with customizable size
- **Pagination** - Navigate through pages of data
- **Datepicker** - Calendar date picker
- **Image** - Enhanced image component

## 💡 Usage Examples

### Button

```tsx
import { Button } from "flowtail";

<Button variant="primary" size="md" isLoading={false}>
  Click me
</Button>;
```

### Modal with Toast

```tsx
import { Modal, Button, ToastProvider, useToast } from "flowtail";

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  return (
    <ToastProvider>
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="My Modal">
        <p>Modal content here</p>
        <Button
          onClick={() => toast({ title: "Success!", variant: "success" })}
        >
          Show Toast
        </Button>
      </Modal>
    </ToastProvider>
  );
}
```

### Table

```tsx
import { Table } from "flowtail";

const data = [
  { id: 1, name: "John", email: "john@example.com" },
  { id: 2, name: "Jane", email: "jane@example.com" },
];

const columns = [
  { key: "id", header: "ID" },
  { key: "name", header: "Name" },
  { key: "email", header: "Email" },
];

<Table data={data} columns={columns} striped hoverable />;
```

### Select with Search

```tsx
import { Select } from "flowtail";

const options = [
  { value: "1", label: "Option 1" },
  { value: "2", label: "Option 2" },
  { value: "3", label: "Option 3" },
];

<Select
  label="Choose an option"
  options={options}
  searchable
  onChange={(value) => console.log(value)}
/>;
```

## 🎨 Customization

All components accept a `className` prop for custom styling:

```tsx
<Button className="custom-class">Custom Button</Button>
```

Tailwind CSS classes work seamlessly:

```tsx
<Card className="shadow-xl hover:shadow-2xl">
  <CardBody>Custom styled card</CardBody>
</Card>
```

## 🔧 Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build library
npm run build:lib

# Build demo
npm run build
```

## 📄 License

MIT © BSA

## 📖 Documentation

- **[Quick Start Guide](./QUICKSTART.md)** - Get started in 5 minutes
- **[Full Documentation](./DOCUMENTATION.md)** - Complete component reference
- **[Publishing Guide](./PUBLISHING.md)** - How to publish to npm
- **[Changelog](./CHANGELOG.md)** - Version history
- **[Project Structure](./PROJECT_STRUCTURE.md)** - Architecture overview

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For issues and questions, please open an issue on GitHub.

## 🎯 Live Demo

Run the development server to see all components in action:

```bash
npm run dev
```

Then open http://localhost:5173 in your browser.

---

Made with ❤️ using React, Tailwind CSS, and Framer Motion
