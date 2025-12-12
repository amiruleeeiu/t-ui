# TUI - Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Install TUI

```bash
npm install @bsa/tui
# or
yarn add @bsa/tui
```

### Step 2: Import Styles

In your main file (`main.tsx` or `App.tsx`):

```tsx
import "@bsa/tui/styles.css";
```

### Step 3: Use Components

```tsx
import { Button, Input, Card } from "@bsa/tui";

function App() {
  return (
    <div className="p-8">
      <Card>
        <h1 className="text-2xl font-bold mb-4">Welcome to TUI!</h1>
        <Input label="Email" placeholder="Enter your email" className="mb-4" />
        <Button variant="primary">Get Started</Button>
      </Card>
    </div>
  );
}
```

## 📦 Common Use Cases

### Form Example

```tsx
import { Input, Button, Checkbox, Select } from "@bsa/tui";
import { useState } from "react";

function SignupForm() {
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);

  return (
    <form className="space-y-4 max-w-md">
      <Input
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
      />

      <Select
        label="Country"
        options={[
          { value: "us", label: "United States" },
          { value: "uk", label: "United Kingdom" },
          { value: "ca", label: "Canada" },
        ]}
      />

      <Checkbox
        label="I agree to the terms and conditions"
        checked={agreed}
        onChange={(e) => setAgreed(e.target.checked)}
      />

      <Button type="submit" variant="primary" className="w-full">
        Sign Up
      </Button>
    </form>
  );
}
```

### Modal Example

```tsx
import { Modal, Button, useDisclosure } from "@bsa/tui";

function DeleteConfirmation() {
  const { isOpen, open, close } = useDisclosure();

  const handleDelete = () => {
    // Your delete logic
    close();
  };

  return (
    <>
      <Button variant="danger" onClick={open}>
        Delete Item
      </Button>

      <Modal isOpen={isOpen} onClose={close} title="Confirm Deletion" size="sm">
        <p className="mb-4">
          Are you sure you want to delete this item? This action cannot be
          undone.
        </p>
        <div className="flex gap-2 justify-end">
          <Button variant="ghost" onClick={close}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Delete
          </Button>
        </div>
      </Modal>
    </>
  );
}
```

### Toast Notifications

```tsx
import { ToastProvider, useToast, Button } from "@bsa/tui";

// Wrap your app with ToastProvider
function App() {
  return (
    <ToastProvider>
      <MyComponent />
    </ToastProvider>
  );
}

// Use toast in any component
function MyComponent() {
  const { toast } = useToast();

  const handleSuccess = () => {
    toast({
      title: "Success!",
      description: "Your changes have been saved.",
      variant: "success",
    });
  };

  return <Button onClick={handleSuccess}>Save Changes</Button>;
}
```

### Data Table Example

```tsx
import { Table, Badge } from "@bsa/tui";

function UserTable() {
  const users = [
    { id: 1, name: "John Doe", email: "john@example.com", status: "active" },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      status: "inactive",
    },
  ];

  const columns = [
    { key: "id", header: "ID", width: "80px" },
    { key: "name", header: "Name" },
    { key: "email", header: "Email" },
    {
      key: "status",
      header: "Status",
      render: (user) => (
        <Badge variant={user.status === "active" ? "success" : "default"}>
          {user.status}
        </Badge>
      ),
    },
  ];

  return <Table data={users} columns={columns} striped hoverable />;
}
```

### Tabs Example

```tsx
import { Tabs, Card } from "@bsa/tui";

function SettingsTabs() {
  const tabs = [
    {
      id: "profile",
      label: "Profile",
      content: (
        <div className="p-4">
          <h3 className="font-bold mb-2">Profile Settings</h3>
          <p>Manage your profile information</p>
        </div>
      ),
    },
    {
      id: "security",
      label: "Security",
      content: (
        <div className="p-4">
          <h3 className="font-bold mb-2">Security Settings</h3>
          <p>Manage your password and security options</p>
        </div>
      ),
    },
  ];

  return (
    <Card>
      <Tabs tabs={tabs} variant="line" />
    </Card>
  );
}
```

## 🎨 Styling Tips

### Custom Colors

```tsx
// Use Tailwind classes directly
<Button className="bg-purple-600 hover:bg-purple-700">
  Custom Color
</Button>

// Combine with default styles
<Card className="shadow-2xl border-2 border-blue-500">
  <CardBody>Custom styled card</CardBody>
</Card>
```

### Responsive Design

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <Card>Card 1</Card>
  <Card>Card 2</Card>
  <Card>Card 3</Card>
</div>
```

## 🔧 Pro Tips

### 1. Use TypeScript for Better DX

```tsx
import type { ButtonProps, SelectOption } from "@bsa/tui";

const myOptions: SelectOption[] = [{ value: "1", label: "Option 1" }];
```

### 2. Compose Components

```tsx
<Card hoverable className="cursor-pointer" onClick={handleClick}>
  <CardHeader>
    <Badge variant="success">New</Badge>
    <h3 className="text-lg font-bold">Product Name</h3>
  </CardHeader>
  <CardBody>
    <p>Product description</p>
  </CardBody>
  <CardFooter>
    <Button variant="primary" className="w-full">
      Buy Now
    </Button>
  </CardFooter>
</Card>
```

### 3. Use Hooks for Complex UIs

```tsx
import { useDisclosure } from "@bsa/tui";

function ComplexUI() {
  const modal = useDisclosure();
  const drawer = useDisclosure();

  return (
    <>
      <Button onClick={modal.open}>Open Modal</Button>
      <Button onClick={drawer.open}>Open Drawer</Button>

      <Modal isOpen={modal.isOpen} onClose={modal.close}>
        Modal content
      </Modal>

      <Drawer isOpen={drawer.isOpen} onClose={drawer.close}>
        Drawer content
      </Drawer>
    </>
  );
}
```

## 📚 Learn More

- [Full Documentation](./DOCUMENTATION.md)
- [Component Examples](http://localhost:5174/)
- [Publishing Guide](./PUBLISHING.md)

## 🐛 Troubleshooting

### Styles not working?

Make sure you imported the CSS:

```tsx
import "@bsa/tui/styles.css";
```

### TypeScript errors?

Ensure you have the latest TypeScript (5.2+) and the types are being resolved.

### Toast not showing?

Wrap your app with `ToastProvider`:

```tsx
<ToastProvider>
  <App />
</ToastProvider>
```

## 🎉 You're Ready!

Start building beautiful UIs with TUI. Check out the demo at http://localhost:5174/ for more examples!
