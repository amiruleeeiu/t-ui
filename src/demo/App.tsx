import DownArrow from "@/assets/DownArrow";
import { Heading } from "@/components/Heading";
import Image from "@/components/Image/Image";
import { Popover } from "@/components/Popover/Popover";
import { Tabs } from "@/components/Tabs/Tabs";
import { Text } from "@/components/Text";
import { useState } from "react";
import { ToastProvider, useToast } from "../contexts/ToastContext";
import { useDisclosure } from "../hooks";
import {
  Accordion,
  Badge,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Checkbox,
  Datepicker,
  Drawer,
  FileUpload,
  Input,
  Loader,
  Modal,
  Pagination,
  Radio,
  Select,
  Switch,
  Table,
  Textarea,
  Tooltip,
} from "../index";

// Component examples data structure
const componentExamples: Record<
  string,
  {
    title: string;
    description: string;
    examples: Array<{
      title: string;
      code: string;
      component: React.ReactNode;
    }>;
  }
> = {
  button: {
    title: "Button",
    description: "Versatile button component with multiple variants and sizes",
    examples: [
      {
        title: "Variants",
        code: `<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Danger</Button>`,
        component: (
          <div className="flex flex-wrap gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
          </div>
        ),
      },
      {
        title: "Sizes & States",
        code: `<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
<Button isLoading>Loading</Button>
<Button disabled>Disabled</Button>`,
        component: (
          <div className="flex flex-wrap gap-3 items-center">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
            <Button size="xl">Extra Large</Button>
            <Button isLoading>Loading</Button>
            <Button disabled>Disabled</Button>
          </div>
        ),
      },
      {
        title: "With Icons",
        code: `<Button leftIcon={<span>→</span>}>
  With Left Icon
</Button>
<Button rightIcon={<span>←</span>}>
  With Right Icon
</Button>`,
        component: (
          <div className="flex flex-wrap gap-3">
            <Button leftIcon={<DownArrow className="stroke-white" size="md" />}>
              With Left Icon
            </Button>
            <Button
              rightIcon={<DownArrow className="stroke-white" size="sm" />}
            >
              With Right Icon
            </Button>
          </div>
        ),
      },
    ],
  },
  input: {
    title: "Input",
    description: "Text input with labels, errors, and addons",
    examples: [
      {
        title: "Basic Input",
        code: `<Input
  label="Email"
  placeholder="Enter your email"
  type="email"
/>
<Input
  label="Password"
  placeholder="Enter password"
  type="password"
/>`,
        component: (
          <div className="space-y-4 max-w-md">
            <Input.Root>
              <Input.Label>Email</Input.Label>
              <Input.Wrapper>
                <Input.Field placeholder="Enter your email" type="email" />
              </Input.Wrapper>
            </Input.Root>
            <Input.Root>
              <Input.Label>Password</Input.Label>
              <Input.Wrapper>
                <Input.Field placeholder="Enter password" type="password" />
              </Input.Wrapper>
            </Input.Root>
          </div>
        ),
      },
      {
        title: "With Error & Helper Text",
        code: `<Input
  label="Username"
  error="Username is required"
/>
<Input
  label="Website"
  helperText="Enter your website URL"
/>`,
        component: (
          <div className="space-y-4 max-w-md">
            <Input.Root error="Username is required" size="md">
              <Input.Label>Username</Input.Label>
              <Input.Wrapper>
                <Input.Field placeholder="Enter username" />
              </Input.Wrapper>
              <Input.Error />
            </Input.Root>
            <Input.Root>
              <Input.Label>Website</Input.Label>
              <Input.Wrapper>
                <Input.Field placeholder="Enter your website URL" />
              </Input.Wrapper>
              <Input.HelperText>Enter your website URL</Input.HelperText>
            </Input.Root>
          </div>
        ),
      },
    ],
  },
  select: {
    title: "Select",
    description: "Dropdown select with optional search functionality",
    examples: [
      {
        title: "Basic Select",
        code: `const [value, setValue] = useState("");
const options = [
  { value: '1', label: 'Option 1' },
  { value: '2', label: 'Option 2' },
  { value: '3', label: 'Option 3' },
];

<Select
  label="Choose Option"
  options={options}
  value={value}
  onChange={(val) => setValue(val as string)}
/>`,
        component: <SelectExample1 />,
      },
      {
        title: "Multi Select",
        code: `const [value, setValue] = useState("");
const countries = [
  { value: 'us', label: 'United States' },
  { value: 'uk', label: 'United Kingdom' },
];

<Select
  label="Search Countries"
  options={countries}
  searchable
  value={value}
  onChange={(val) => setValue(val as string)}
/>`,
        component: <SelectExample3 />,
      },
      {
        title: "Searchable Select",
        code: `const [values, setValues] = useState<string[]>([]);
const skills = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular' },
];

<Select
  label="Select Skills"
  options={skills}
  value={values}
  onChange={(val) => setValues(val as string[])}
  isMulti
  placeholder="Select multiple skills"
/>`,
        component: <SelectExample2 />,
      },
    ],
  },
  checkbox: {
    title: "Checkbox",
    description: "Animated checkbox input",
    examples: [
      {
        title: "Basic Checkbox",
        code: `const [checked, setChecked] = useState(false);

<Checkbox 
  label="Accept terms" 
  checked={checked} 
  onChange={(e) => setChecked(e.target.checked)} 
/>
<Checkbox label="Subscribe" />
<Checkbox label="Disabled" disabled />`,
        component: <CheckboxExample />,
      },
    ],
  },
  radio: {
    title: "Radio",
    description: "Radio button input",
    examples: [
      {
        title: "Radio Group",
        code: `const [value, setValue] = useState('1');

<Radio
  label="Option 1"
  name="group"
  value="1"
  checked={value === '1'}
  onChange={(e) => setValue(e.target.value)}
/>
<Radio
  label="Option 2"
  name="group"
  value="2"
  checked={value === '2'}
  onChange={(e) => setValue(e.target.value)}
/>`,
        component: <RadioExample />,
      },
    ],
  },
  textarea: {
    title: "Textarea",
    description: "Multi-line text input",
    examples: [
      {
        title: "Basic Textarea",
        code: `<Textarea
  label="Message"
  placeholder="Enter message"
  rows={4}
/>`,
        component: (
          <div className="max-w-md">
            <Textarea
              label="Message"
              placeholder="Enter your message"
              rows={4}
            />
          </div>
        ),
      },
    ],
  },
  fileupload: {
    title: "FileUpload",
    description: "Drag-and-drop file upload",
    examples: [
      {
        title: "File Upload",
        code: `<FileUpload
  label="Upload Document"
  accept=".pdf,.doc"
/>`,
        component: (
          <div className="max-w-md">
            <FileUpload label="Upload Document" accept=".pdf,.doc" />
          </div>
        ),
      },
    ],
  },
  switch: {
    title: "Switch",
    description: "Toggle switch with smooth animation",
    examples: [
      {
        title: "Basic Switch",
        code: `const [checked, setChecked] = useState(false);

<Switch 
  label="Enable notifications" 
  checked={checked} 
  onChange={(e) => setChecked(e.target.checked)} 
/>
<Switch label="Dark mode" />`,
        component: <SwitchExample />,
      },
    ],
  },
  modal: {
    title: "Modal",
    description: "Dialog modal with backdrop",
    examples: [
      {
        title: "Basic Modal",
        code: `const { isOpen, open, close } = useDisclosure();

<Button onClick={open}>Open Modal</Button>

<Modal isOpen={isOpen} onClose={close} title="Modal Title">
  <p>Modal content</p>
</Modal>`,
        component: <ModalExample />,
      },
      {
        title: "Form Modal",
        code: `const { isOpen, open, close } = useDisclosure();

<Button onClick={open}>Open Modal</Button>

<Modal isOpen={isOpen} onClose={close} title="Modal Title">
  <p>Modal content</p>
</Modal>`,
        component: <FormModalExample />,
      },
    ],
  },
  drawer: {
    title: "Drawer",
    description: "Slide-in panel from any direction",
    examples: [
      {
        title: "Drawer Positions",
        code: `<Drawer position="right">Right</Drawer>
<Drawer position="left">Left</Drawer>`,
        component: <DrawerExample />,
      },
    ],
  },
  tooltip: {
    title: "Tooltip",
    description: "Contextual information on hover",
    examples: [
      {
        title: "Tooltip Positions",
        code: `<Tooltip content="Tooltip text" position="top">
  <Button>Hover me</Button>
</Tooltip>`,
        component: (
          <div className="flex gap-4">
            <Tooltip content="Top tooltip" position="top">
              <Button variant="outline">Top</Button>
            </Tooltip>
            <Tooltip content="Bottom tooltip" position="bottom">
              <Button variant="outline">Bottom</Button>
            </Tooltip>
            <Tooltip content="Left tooltip" position="left">
              <Button variant="outline">Left</Button>
            </Tooltip>
            <Tooltip content="Right tooltip" position="right">
              <Button variant="outline">Right</Button>
            </Tooltip>
          </div>
        ),
      },
    ],
  },
  toast: {
    title: "Toast",
    description: "Notification messages",
    examples: [
      {
        title: "Toast Variants",
        code: `const { toast } = useToast();

toast({
  title: 'Success',
  variant: 'success',
});`,
        component: <ToastExample />,
      },
    ],
  },
  card: {
    title: "Card",
    description: "Content container",
    examples: [
      {
        title: "Basic Card",
        code: `<Card>
  <CardHeader>
    <h3>Title</h3>
  </CardHeader>
  <CardBody>
    <p>Content</p>
  </CardBody>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>`,
        component: (
          <div className="max-w-sm">
            <Card>
              <CardHeader>
                <h3 className="text-lg font-bold">Card Title</h3>
              </CardHeader>
              <CardBody>
                <p>Card content goes here</p>
              </CardBody>
              <CardFooter>
                <Button size="sm">Action</Button>
              </CardFooter>
            </Card>
          </div>
        ),
      },
      {
        title: "Card Variants",
        code: `<Card variant="elevated">Elevated</Card>
<Card variant="outlined">Outlined</Card>
<Card variant="filled">Filled</Card>`,
        component: (
          <div className="grid grid-cols-3 gap-4">
            <Card variant="elevated" padding="md">
              <p className="text-sm">Elevated</p>
            </Card>
            <Card variant="outlined" padding="md">
              <p className="text-sm">Outlined</p>
            </Card>
            <Card variant="filled" padding="md">
              <p className="text-sm">Filled</p>
            </Card>
          </div>
        ),
      },
      {
        title: "Card with image.",
        code: `<Card>
              {/* <CardHeader>Living room Sofa</CardHeader> */}
              <CardBody className="flex flex-col gap-6">
                <img
                  src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80"
                  alt=""
                  className="rounded-sm"
                />
                <div className="flex flex-col gap-3 px-5">
                  <Heading size="xl">Living room Sofa</Heading>
                  <Text size="lg">
                    This sofa is perfect for modern tropical spaces, baroque
                    inspired spaces.
                  </Text>
                  <Text size="2xl" className="font-bold text-gray-700">
                    $450
                  </Text>
                </div>
              </CardBody>
              <CardFooter className="flex gap-2 px-5 pb-5">
                <Button>Buy Now</Button>
                <Button variant="ghost">Add to card</Button>
              </CardFooter>
            </Card>`,
        component: (
          <div className="max-w-sm">
            <Card padding="none">
              {/* <CardHeader>Living room Sofa</CardHeader> */}
              <CardBody className="flex flex-col gap-6">
                <Image
                  src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80"
                  alt="Card Image"
                  className="rounded-sm"
                />
                <div className="flex flex-col gap-3 px-5">
                  <Heading size="xl">Living room Sofa</Heading>
                  <Text size="lg">
                    This sofa is perfect for modern tropical spaces, baroque
                    inspired spaces.
                  </Text>
                  <Text size="2xl" className="font-bold text-gray-700">
                    $450
                  </Text>
                </div>
              </CardBody>
              <CardFooter className="flex gap-2 px-5 pb-5">
                <Button>Buy Now</Button>
                <Button variant="ghost">Add to card</Button>
              </CardFooter>
            </Card>
          </div>
        ),
      },
    ],
  },
  badge: {
    title: "Badge",
    description: "Status and category indicators",
    examples: [
      {
        title: "Badge Variants",
        code: `<Badge>Default</Badge>
<Badge variant="primary">Primary</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="error">Error</Badge>`,
        component: (
          <div className="flex flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge variant="primary">Primary</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="error">Error</Badge>
            <Badge variant="info">Info</Badge>
          </div>
        ),
      },
      {
        title: "Badge Sizes",
        code: `<Badge size="sm">Small</Badge>
<Badge size="md">Medium</Badge>
<Badge size="lg">Large</Badge>`,
        component: (
          <div className="flex gap-2 items-center">
            <Badge size="sm">Small</Badge>
            <Badge size="md">Medium</Badge>
            <Badge size="lg">Large</Badge>
          </div>
        ),
      },
    ],
  },
  table: {
    title: "Table",
    description: "Responsive data table",
    examples: [
      {
        title: "Basic Table",
        code: `const data = [
  { id: 1, name: 'John', email: 'john@example.com' },
];

const columns = [
  { key: 'id', header: 'ID' },
  { key: 'name', header: 'Name' },
  { key: 'email', header: 'Email' },
];

<Table data={data} columns={columns} striped hoverable />`,
        component: <TableExample />,
      },
    ],
  },
  pagination: {
    title: "Pagination",
    description: "Page navigation",
    examples: [
      {
        title: "Basic Pagination",
        code: `const [page, setPage] = useState(1);

<Pagination
  currentPage={page}
  totalPages={10}
  onPageChange={setPage}
/>`,
        component: <PaginationExample />,
      },
    ],
  },
  accordion: {
    title: "Accordion",
    description: "Collapsible content sections",
    examples: [
      {
        title: "Basic Accordion",
        code: `const items = [
  { id: '1', title: 'Section 1', content: 'Content 1' },
  { id: '2', title: 'Section 2', content: 'Content 2' },
];

<Accordion items={items} />`,
        component: <AccordionExample />,
      },
    ],
  },
  tabs: {
    title: "Tabs",
    description: "Tabbed interface",
    examples: [
      {
        title: "Tab Variants",
        code: `<Tabs defaultValue="members" variant="default">
  <Tabs.List>
    <Tabs.Trigger value="members">Members</Tabs.Trigger>
    <Tabs.Trigger value="projects">Projects</Tabs.Trigger>
    <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
  </Tabs.List>

  <Tabs.Content value="members">
    Your content here
  </Tabs.Content>
</Tabs>`,
        component: <TabsExample />,
      },
    ],
  },
  loader: {
    title: "Loader",
    description: "Loading indicators",
    examples: [
      {
        title: "Loader Variants",
        code: `<Loader variant="spinner" size="lg" />
<Loader variant="dots" size="lg" />
<Loader variant="pulse" size="lg" />
<Loader variant="bars" size="lg" />`,
        component: (
          <div className="flex gap-8 items-center">
            <Loader variant="spinner" size="lg" />
            <Loader variant="dots" size="lg" />
            <Loader variant="pulse" size="lg" />
            <Loader variant="bars" size="lg" />
          </div>
        ),
      },
    ],
  },
  datepicker: {
    title: "Datepicker",
    description: "Calendar date picker",
    examples: [
      {
        title: "Basic Datepicker",
        code: `const [date, setDate] = useState<Date>();

<Datepicker
  label="Select Date"
  selected={date}
  onSelect={setDate}
/>`,
        component: <DatepickerExample />,
      },
    ],
  },
};

// Helper components for examples
function SelectExample1() {
  const [value, setValue] = useState("");
  const options = [
    { value: "1", label: "Option 1" },
    { value: "2", label: "Option 2" },
    { value: "3", label: "Option 3" },
  ];
  return (
    <div className="max-w-md">
      <Select
        label="Choose Option"
        options={options}
        value={value}
        onChange={(val) => setValue(val as string)}
      />
    </div>
  );
}

function SelectExample2() {
  const [value, setValue] = useState("");
  const countries = [
    { value: "us", label: "United States" },
    { value: "uk", label: "United Kingdom" },
    { value: "ca", label: "Canada" },
    { value: "au", label: "Australia" },
  ];
  return (
    <div className="max-w-md">
      <Select
        label="Search Countries"
        options={countries}
        searchable
        value={value}
        onChange={(val) => setValue(val as string)}
      />
    </div>
  );
}

function SelectExample3() {
  const [values, setValues] = useState<string[]>([]);
  const skills = [
    { value: "react", label: "React" },
    { value: "vue", label: "Vue" },
    { value: "angular", label: "Angular" },
    { value: "svelte", label: "Svelte" },
    { value: "node", label: "Node.js" },
  ];
  return (
    <div className="max-w-md">
      <Select
        label="Select Skills"
        options={skills}
        value={values}
        onChange={(val) => setValues(val as string[])}
        isMulti
        placeholder="Select multiple skills"
      />
    </div>
  );
}

function CheckboxExample() {
  const [checked1, setChecked1] = useState(false);
  const [checked2, setChecked2] = useState(false);
  return (
    <div className="space-y-3">
      <Checkbox
        label="Accept terms"
        checked={checked1}
        onChange={(e) => setChecked1(e.target.checked)}
      />
      <Checkbox
        label="Subscribe"
        checked={checked2}
        onChange={(e) => setChecked2(e.target.checked)}
      />
      <Checkbox label="Disabled" disabled />
    </div>
  );
}

function RadioExample() {
  const [value, setValue] = useState("1");
  return (
    <div className="space-y-3 space-x-4">
      <Radio
        label="Option 1"
        name="ex"
        value="1"
        checked={value === "1"}
        onChange={(e) => setValue(e.target.value)}
      />
      <Radio
        label="Option 2"
        name="ex"
        value="2"
        checked={value === "2"}
        onChange={(e) => setValue(e.target.value)}
      />
    </div>
  );
}

function SwitchExample() {
  const [switch1, setSwitch1] = useState(false);
  const [switch2, setSwitch2] = useState(false);
  return (
    <div className="space-y-3">
      <Switch
        label="Enable notifications"
        checked={switch1}
        onChange={(e) => setSwitch1(e.target.checked)}
      />
      <Switch
        label="Dark mode"
        checked={switch2}
        onChange={(e) => setSwitch2(e.target.checked)}
      />
      <Popover.Root>
        <Popover.Trigger asChild>
          <Button>Settings</Button>
        </Popover.Trigger>
        <Popover.Content position="bottom" align="end" className="w-80">
          <Popover.Header>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Settings</h3>
              <Popover.Close />
            </div>
          </Popover.Header>
          <Popover.Body>
            <div className="space-y-2">
              <p>Configure your preferences</p>
            </div>
          </Popover.Body>
          {/* <Popover.Footer>
            <Button size="sm">Save</Button>
          </Popover.Footer> */}
        </Popover.Content>
      </Popover.Root>
    </div>
  );
}

function ModalExample() {
  const { isOpen, open, close } = useDisclosure();
  return (
    <>
      <Button onClick={open}>Open Modal</Button>
      <Modal
        isOpen={isOpen}
        onClose={close}
        size="lg"
        closeOnOverlayClick={false}
      >
        <Modal.Header>
          <div>
            <Modal.Title>Modal title</Modal.Title>
          </div>
        </Modal.Header>

        <Modal.Body>
          <Text size="lg">
            Cras mattis consectetur purus sit amet fermentum. Cras justo odio,
            dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta
            ac consectetur ac, vestibulum at eros.
          </Text>
          <Text size="lg">
            Praesent commodo cursus magna, vel scelerisque nisl consectetur et.
            Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor
            auctor.
          </Text>
          <Text size="lg">
            Aenean lacinia bibendum nulla sed consectetur. Praesent commodo
            cursus magna, vel scelerisque nisl consectetur et. Donec sed odio
            dui. Donec ullamcorper nulla non metus auctor fringilla.
          </Text>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="destructive" onClick={close}>
            Cancel
          </Button>
          <Button>Save</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

function FormModalExample() {
  const { isOpen, open, close } = useDisclosure();
  return (
    <>
      <Button onClick={open}>Open Modal</Button>
      <Modal isOpen={isOpen} onClose={close} closeOnOverlayClick={false}>
        <Modal.Header>
          <div>
            <Modal.Title>Modal title</Modal.Title>
          </div>
        </Modal.Header>

        <Modal.Body>
          <div className="space-y-4">
            <Input.Root error={"Error message"}>
              <Input.Label>Email</Input.Label>
              <Input.Wrapper>
                <Input.Field type="email" placeholder="Enter email" />
              </Input.Wrapper>
              <Input.Error />
            </Input.Root>
            <Input.Root>
              <Input.Label>Password</Input.Label>
              <Input.Wrapper>
                <Input.Field type="password" placeholder="Enter password" />
              </Input.Wrapper>
            </Input.Root>
          </div>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="destructive" onClick={close}>
            Cancel
          </Button>
          <Button>Save</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

function DrawerExample() {
  const right = useDisclosure();
  const left = useDisclosure();
  return (
    <div className="flex gap-3">
      <Button size="sm" onClick={right.open}>
        Right
      </Button>
      <Button size="sm" onClick={left.open}>
        Left
      </Button>
      <Drawer
        isOpen={right.isOpen}
        onClose={right.close}
        position="right"
        title="Right Drawer"
      >
        <p>Drawer from right</p>
      </Drawer>
      <Drawer
        isOpen={left.isOpen}
        onClose={left.close}
        position="left"
        title="Left Drawer"
      >
        <p>Drawer from left</p>
      </Drawer>
    </div>
  );
}

function ToastExample() {
  const { toast } = useToast();
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        size="sm"
        onClick={() =>
          toast({
            title: "Promise Resolved !",
            variant: "success",
          })
        }
      >
        Success
      </Button>
      <Button
        size="sm"
        onClick={() => toast({ title: "Error!", variant: "error" })}
      >
        Error
      </Button>
      <Button
        size="sm"
        onClick={() => toast({ title: "Warning!", variant: "warning" })}
      >
        Warning
      </Button>
      <Button
        size="sm"
        onClick={() => toast({ title: "Info", variant: "info" })}
      >
        Info
      </Button>
    </div>
  );
}

function TableExample() {
  const data = [
    { id: 1, name: "John Doe", email: "john@example.com", status: "Active" },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      status: "Inactive",
    },
  ];
  const columns = [
    { key: "id", header: "ID", width: "60px" },
    { key: "name", header: "Name" },
    { key: "email", header: "Email" },
    {
      key: "status",
      header: "Status",
      render: (item: any) => (
        <Badge variant={item.status === "Active" ? "success" : "default"}>
          {item.status}
        </Badge>
      ),
    },
  ];
  return <Table data={data} columns={columns} striped hoverable />;
}

function PaginationExample() {
  const [page, setPage] = useState(1);
  return (
    <Pagination currentPage={page} totalPages={10} onPageChange={setPage} />
  );
}

function AccordionExample() {
  const items = [
    {
      id: "1",
      title: "What is TUI?",
      content: "A modern React component library",
    },
    { id: "2", title: "How to install?", content: "npm install @bsa/tui" },
    {
      id: "3",
      title: "Is it customizable?",
      content: "Yes, fully customizable!",
    },
  ];
  return <Accordion items={items} className="bg-white" />;
}

function TabsExample() {
  return (
    <div>
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold mb-6">Default Style</h2>
        <Tabs defaultValue="members" variant="default">
          <Tabs.List>
            <Tabs.Trigger value="members">Members</Tabs.Trigger>
            <Tabs.Trigger value="projects">Projects</Tabs.Trigger>
            <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
          </Tabs.List>

          <Tabs.Content value="members">
            <div className="text-gray-700">
              <h3 className="text-lg font-semibold mb-2">Members</h3>
              <p>Manage your team members and their permissions here.</p>
            </div>
          </Tabs.Content>

          <Tabs.Content value="projects">
            <div className="text-gray-700">
              <h3 className="text-lg font-semibold mb-2">Projects</h3>
              <p>View and manage all your projects in one place.</p>
            </div>
          </Tabs.Content>

          <Tabs.Content value="settings">
            <div className="text-gray-700">
              <h3 className="text-lg font-semibold mb-2">Settings</h3>
              <p>Configure your application settings and preferences.</p>
            </div>
          </Tabs.Content>
        </Tabs>
      </div>

      {/* Underline Style */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold mb-6">Underline Style</h2>
        <Tabs defaultValue="profile" variant="underline">
          <Tabs.List>
            <Tabs.Trigger value="profile">Profile</Tabs.Trigger>
            <Tabs.Trigger value="account">Account</Tabs.Trigger>
            <Tabs.Trigger value="notifications">Notifications</Tabs.Trigger>
          </Tabs.List>

          <Tabs.Content value="profile">
            <div className="text-gray-700">
              <h3 className="text-lg font-semibold mb-2">Profile Settings</h3>
              <p>Manage your profile information and preferences</p>
            </div>
          </Tabs.Content>

          <Tabs.Content value="account">
            <div className="text-gray-700">
              <h3 className="text-lg font-semibold mb-2">Account Settings</h3>
              <p>Update your account details and security settings</p>
            </div>
          </Tabs.Content>

          <Tabs.Content value="notifications">
            <div className="text-gray-700">
              <h3 className="text-lg font-semibold mb-2">
                Notification Preferences
              </h3>
              <p>Choose how and when you want to be notified</p>
            </div>
          </Tabs.Content>
        </Tabs>
      </div>

      {/* Pills Style */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold mb-6">Pills Style</h2>
        <Tabs defaultValue="overview" variant="pills">
          <Tabs.List>
            <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
            <Tabs.Trigger value="analytics">Analytics</Tabs.Trigger>
            <Tabs.Trigger value="reports">Reports</Tabs.Trigger>
          </Tabs.List>

          <Tabs.Content value="overview">
            <div className="text-gray-700">
              <h3 className="text-lg font-semibold mb-2">Overview</h3>
              <p>Get a quick overview of your dashboard metrics</p>
            </div>
          </Tabs.Content>

          <Tabs.Content value="analytics">
            <div className="text-gray-700">
              <h3 className="text-lg font-semibold mb-2">Analytics</h3>
              <p>Deep dive into your analytics and insights</p>
            </div>
          </Tabs.Content>

          <Tabs.Content value="reports">
            <div className="text-gray-700">
              <h3 className="text-lg font-semibold mb-2">Reports</h3>
              <p>Generate and view detailed reports</p>
            </div>
          </Tabs.Content>
        </Tabs>
      </div>
    </div>
  );
}

function DatepickerExample() {
  const [date, setDate] = useState<Date>();
  return (
    <div className="max-w-md">
      <Datepicker label="Select Date" selected={date} onSelect={setDate} />
    </div>
  );
}

function DemoContent() {
  const [activeComponent, setActiveComponent] = useState("button");
  const [activeTab, setActiveTab] = useState<{ [key: string]: number }>({});
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const componentCategories = {
    "Form Components": [
      "button",
      "input",
      "select",
      "checkbox",
      "radio",
      "textarea",
      "fileupload",
      "switch",
    ],
    "Overlay Components": ["modal", "drawer", "tooltip", "toast"],
    "Data Display": [
      "card",
      "badge",
      "table",
      "pagination",
      "accordion",
      "tabs",
    ],
    Utility: ["loader", "datepicker"],
  };

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const activeComponentData = componentExamples[activeComponent];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 overflow-y-auto flex-shrink-0">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-900">TUI</h1>
          <p className="text-sm text-gray-600 mt-1">Component Library</p>
        </div>

        <nav className="p-4">
          {Object.entries(componentCategories).map(([category, components]) => (
            <div key={category} className="mb-6">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-3">
                {category}
              </h3>
              <div className="space-y-1">
                {components.map((comp) => (
                  <button
                    key={comp}
                    onClick={() => {
                      setActiveComponent(comp);
                      setActiveTab({});
                    }}
                    className={`w-full text-left px-3 py-2 rounded-sm font-semibold transition-colors ${
                      activeComponent === comp
                        ? "bg-primary-50 text-primary-700 bg-blue-100"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {componentExamples[comp].title}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto p-8">
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-4xl font-bold text-gray-900 mb-2">
              {activeComponentData.title}
            </h2>
            <p className="text-lg text-gray-600">
              {activeComponentData.description}
            </p>
          </div>

          {/* Examples */}
          <div className="space-y-8">
            {activeComponentData.examples.map((example, index) => {
              const currentTab = activeTab[`${activeComponent}-${index}`] || 0;

              return (
                <Card key={index}>
                  <CardHeader>
                    <h3 className="text-xl font-semibold text-gray-900">
                      {example.title}
                    </h3>
                  </CardHeader>
                  <CardBody>
                    {/* Tabs */}
                    <div className="flex border-b border-gray-200 mb-4 pb-3">
                      <button
                        onClick={() =>
                          setActiveTab({
                            ...activeTab,
                            [`${activeComponent}-${index}`]: 0,
                          })
                        }
                        className={`px-4 py-2  text-sm transition-colors relative rounded-sm font-semibold ${
                          currentTab === 0
                            ? "text-primary-600  bg-gray-200"
                            : "text-gray-600  hover:text-gray-900"
                        }`}
                      >
                        Preview
                        {currentTab === 0 && (
                          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600" />
                        )}
                      </button>
                      <button
                        onClick={() =>
                          setActiveTab({
                            ...activeTab,
                            [`${activeComponent}-${index}`]: 1,
                          })
                        }
                        className={`px-4 py-2 font-semibold  text-sm transition-colors rounded-sm relative ${
                          currentTab === 1
                            ? "text-primary-600 bg-gray-200"
                            : "text-gray-600  hover:text-gray-900"
                        }`}
                      >
                        Code
                        {currentTab === 1 && (
                          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600" />
                        )}
                      </button>
                    </div>

                    {/* Tab Content */}
                    <div className="min-h-[200px]">
                      {currentTab === 0 ? (
                        <div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
                          {example.component}
                        </div>
                      ) : (
                        <div className="relative">
                          <button
                            onClick={() => copyCode(example.code)}
                            className="absolute top-2 right-2 px-3 py-1 bg-gray-700 hover:bg-gray-600 text-white text-xs rounded transition-colors z-10"
                          >
                            {copiedCode === example.code ? "✓ Copied!" : "Copy"}
                          </button>
                          <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
                            <code>{example.code}</code>
                          </pre>
                        </div>
                      )}
                    </div>
                  </CardBody>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <ToastProvider>
      <DemoContent />
    </ToastProvider>
  );
}

export default App;
