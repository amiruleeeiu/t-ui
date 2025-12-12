# TUI Component Library - Complete Documentation

## Table of Contents

1. [Installation](#installation)
2. [Setup](#setup)
3. [Components](#components)
4. [Customization](#customization)
5. [TypeScript Support](#typescript-support)

## Installation

```bash
npm install @bsa/tui
# or
yarn add @bsa/tui
# or
pnpm add @bsa/tui
```

### Peer Dependencies

Make sure you have the following installed:

- `react` >= 19.0.0
- `react-dom` >= 19.0.0

## Setup

### 1. Import Styles

Add this to your main entry file (e.g., `main.tsx` or `App.tsx`):

```tsx
import "@bsa/tui/styles.css";
```

### 2. Tailwind CSS Configuration (Optional)

If you're using Tailwind in your project, extend your config to include TUI's theme:

```js
// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@bsa/tui/dist/**/*.{js,ts,jsx,tsx}", // Add this
  ],
  theme: {
    extend: {
      // Your custom theme
    },
  },
  plugins: [],
};
```

### 3. Toast Provider (Required for Toast notifications)

Wrap your app with `ToastProvider`:

```tsx
import { ToastProvider } from "@bsa/tui";

function App() {
  return <ToastProvider>{/* Your app content */}</ToastProvider>;
}
```

## Components

### Form Components

#### Button

Versatile button component with multiple variants and sizes.

**Props:**

- `variant`: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
- `size`: 'sm' | 'md' | 'lg'
- `isLoading`: boolean
- `leftIcon`: ReactNode
- `rightIcon`: ReactNode

**Example:**

```tsx
import { Button } from '@bsa/tui';

<Button variant="primary" size="md">
  Click me
</Button>

<Button variant="outline" isLoading>
  Loading...
</Button>

<Button variant="danger" leftIcon={<TrashIcon />}>
  Delete
</Button>
```

#### Input

Text input with labels, errors, and addons.

**Props:**

- `label`: string
- `error`: string
- `helperText`: string
- `leftAddon`: ReactNode
- `rightAddon`: ReactNode

**Example:**

```tsx
import { Input } from "@bsa/tui";

<Input
  label="Email Address"
  placeholder="Enter your email"
  type="email"
  error={errors.email}
  helperText="We'll never share your email"
  leftAddon={<MailIcon />}
/>;
```

#### Select

Dropdown select with optional search functionality.

**Props:**

- `label`: string
- `error`: string
- `options`: SelectOption[]
- `searchable`: boolean
- `onChange`: (value: string) => void
- `value`: string
- `placeholder`: string

**Example:**

```tsx
import { Select } from "@bsa/tui";

const options = [
  { value: "1", label: "Option 1" },
  { value: "2", label: "Option 2" },
  { value: "3", label: "Option 3", disabled: true },
];

<Select
  label="Choose an option"
  options={options}
  searchable
  value={selectedValue}
  onChange={setSelectedValue}
/>;
```

#### Checkbox

Animated checkbox input.

**Example:**

```tsx
import { Checkbox } from "@bsa/tui";

<Checkbox
  label="I agree to the terms"
  checked={agreed}
  onChange={(e) => setAgreed(e.target.checked)}
/>;
```

#### Radio

Radio button input.

**Example:**

```tsx
import { Radio } from "@bsa/tui";

<div>
  <Radio
    label="Option 1"
    name="choice"
    value="1"
    checked={choice === "1"}
    onChange={(e) => setChoice(e.target.value)}
  />
  <Radio
    label="Option 2"
    name="choice"
    value="2"
    checked={choice === "2"}
    onChange={(e) => setChoice(e.target.value)}
  />
</div>;
```

#### Switch

Toggle switch with smooth animation.

**Example:**

```tsx
import { Switch } from "@bsa/tui";

<Switch
  label="Enable notifications"
  checked={enabled}
  onChange={(e) => setEnabled(e.target.checked)}
/>;
```

#### Textarea

Multi-line text input.

**Example:**

```tsx
import { Textarea } from "@bsa/tui";

<Textarea
  label="Message"
  placeholder="Enter your message"
  rows={5}
  error={errors.message}
/>;
```

#### FileUpload

Drag-and-drop file upload component.

**Example:**

```tsx
import { FileUpload } from "@bsa/tui";

<FileUpload
  label="Upload Documents"
  accept=".pdf,.doc,.docx"
  multiple
  onFileSelect={(files) => handleFiles(files)}
  helperText="PDF, DOC, or DOCX up to 10MB"
/>;
```

### Overlay Components

#### Modal

Dialog modal with backdrop.

**Props:**

- `isOpen`: boolean
- `onClose`: () => void
- `title`: string
- `size`: 'sm' | 'md' | 'lg' | 'xl' | 'full'
- `closeOnOverlayClick`: boolean
- `showCloseButton`: boolean

**Example:**

```tsx
import { Modal, Button, useDisclosure } from "@bsa/tui";

function MyComponent() {
  const { isOpen, open, close } = useDisclosure();

  return (
    <>
      <Button onClick={open}>Open Modal</Button>
      <Modal isOpen={isOpen} onClose={close} title="Confirm Action" size="md">
        <p>Are you sure you want to continue?</p>
        <div className="flex gap-2 mt-4">
          <Button onClick={close} variant="outline">
            Cancel
          </Button>
          <Button onClick={handleConfirm}>Confirm</Button>
        </div>
      </Modal>
    </>
  );
}
```

#### Drawer

Side panel that slides in.

**Props:**

- `isOpen`: boolean
- `onClose`: () => void
- `title`: string
- `position`: 'left' | 'right' | 'top' | 'bottom'
- `size`: 'sm' | 'md' | 'lg' | 'full'

**Example:**

```tsx
import { Drawer, Button } from "@bsa/tui";

<Drawer
  isOpen={isOpen}
  onClose={close}
  title="Settings"
  position="right"
  size="md"
>
  {/* Drawer content */}
</Drawer>;
```

#### Tooltip

Contextual information on hover.

**Props:**

- `content`: ReactNode
- `position`: 'top' | 'bottom' | 'left' | 'right'
- `delay`: number (milliseconds)

**Example:**

```tsx
import { Tooltip, Button } from "@bsa/tui";

<Tooltip content="Click to download" position="top">
  <Button variant="outline">Download</Button>
</Tooltip>;
```

#### Toast

Notification messages.

**Example:**

```tsx
import { useToast } from "@bsa/tui";

function MyComponent() {
  const { toast } = useToast();

  const showNotification = () => {
    toast({
      title: "Success!",
      description: "Your changes have been saved.",
      variant: "success",
      duration: 3000,
    });
  };

  return <Button onClick={showNotification}>Save</Button>;
}
```

### Data Display Components

#### Table

Responsive data table.

**Example:**

```tsx
import { Table, Badge } from "@bsa/tui";

const columns = [
  { key: "id", header: "ID", width: "80px" },
  { key: "name", header: "Name" },
  { key: "email", header: "Email" },
  {
    key: "status",
    header: "Status",
    render: (item) => (
      <Badge variant={item.status === "active" ? "success" : "default"}>
        {item.status}
      </Badge>
    ),
  },
];

const data = [
  { id: 1, name: "John Doe", email: "john@example.com", status: "active" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", status: "inactive" },
];

<Table data={data} columns={columns} striped hoverable bordered />;
```

#### Card

Content container with header, body, and footer.

**Example:**

```tsx
import { Card, CardHeader, CardBody, CardFooter, Button } from "@bsa/tui";

<Card variant="elevated" hoverable>
  <CardHeader>
    <h3 className="text-xl font-bold">Card Title</h3>
  </CardHeader>
  <CardBody>
    <p>Card content goes here.</p>
  </CardBody>
  <CardFooter>
    <Button variant="primary">Action</Button>
  </CardFooter>
</Card>;
```

#### Badge

Status and category indicators.

**Example:**

```tsx
import { Badge } from '@bsa/tui';

<Badge variant="success" size="md">Active</Badge>
<Badge variant="error">Error</Badge>
<Badge variant="warning">Warning</Badge>
```

#### Accordion

Collapsible content sections.

**Example:**

```tsx
import { Accordion } from "@bsa/tui";

const items = [
  {
    id: "1",
    title: "Section 1",
    content: "Content for section 1",
  },
  {
    id: "2",
    title: "Section 2",
    content: "Content for section 2",
  },
];

<Accordion items={items} allowMultiple defaultOpenItems={["1"]} />;
```

#### Tabs

Tabbed interface.

**Example:**

```tsx
import { Tabs } from "@bsa/tui";

const tabs = [
  {
    id: "tab1",
    label: "Overview",
    content: <div>Overview content</div>,
  },
  {
    id: "tab2",
    label: "Details",
    content: <div>Details content</div>,
  },
];

<Tabs
  tabs={tabs}
  variant="line"
  defaultTab="tab1"
  onChange={(tabId) => console.log("Active tab:", tabId)}
/>;
```

### Utility Components

#### Loader

Loading indicators with multiple variants.

**Example:**

```tsx
import { Loader } from '@bsa/tui';

<Loader variant="spinner" size="lg" />
<Loader variant="dots" size="md" />
<Loader variant="pulse" size="lg" />
<Loader variant="bars" size="md" />
```

#### Pagination

Page navigation.

**Example:**

```tsx
import { Pagination } from "@bsa/tui";

<Pagination
  currentPage={currentPage}
  totalPages={20}
  onPageChange={setCurrentPage}
  showFirstLast
  maxVisible={5}
/>;
```

#### Datepicker

Calendar date picker.

**Example:**

```tsx
import { Datepicker } from "@bsa/tui";

<Datepicker
  label="Select Date"
  selected={selectedDate}
  onSelect={setSelectedDate}
  placeholder="Choose a date"
/>;
```

## Customization

All components accept a `className` prop for custom styling:

```tsx
<Button className="custom-class bg-gradient-to-r from-purple-500 to-pink-500">
  Gradient Button
</Button>
```

### Theme Customization

Extend the default theme in your `tailwind.config.js`:

```js
export default {
  theme: {
    extend: {
      colors: {
        primary: {
          // Your custom primary colors
          500: "#your-color",
          600: "#your-color",
        },
      },
    },
  },
};
```

## TypeScript Support

TUI is written in TypeScript and exports all component prop types:

```tsx
import type { ButtonProps, InputProps, SelectOption } from "@bsa/tui";

const myButton: ButtonProps = {
  variant: "primary",
  size: "md",
  children: "Click me",
};
```

## Hooks

### useDisclosure

Manage open/close state for modals, drawers, etc.

```tsx
import { useDisclosure } from "@bsa/tui";

const { isOpen, open, close, toggle } = useDisclosure(false);
```

### useToast

Show toast notifications (must be used within ToastProvider).

```tsx
import { useToast } from "@bsa/tui";

const { toast } = useToast();

toast({
  title: "Success",
  description: "Operation completed",
  variant: "success",
  duration: 3000,
});
```

### useClickOutside

Detect clicks outside an element.

```tsx
import { useClickOutside } from "@bsa/tui";

const ref = useClickOutside<HTMLDivElement>(() => {
  console.log("Clicked outside");
});

<div ref={ref}>Content</div>;
```

### useEscapeKey

Handle escape key press.

```tsx
import { useEscapeKey } from "@bsa/tui";

useEscapeKey(() => {
  console.log("Escape pressed");
});
```

## Browser Support

TUI supports all modern browsers:

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT © BSA
