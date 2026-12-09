import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs } from './Tabs';
import { specLine } from '../../utils/figma';

const items = [
  { id: 'details', label: 'Details', content: 'Product details, dimensions and finishes.' },
  { id: 'specs', label: 'Specs', content: 'Spec sheet and installation notes.' },
  { id: 'history', label: 'History', content: 'Approvals and comments over time.' },
  { id: 'files', label: 'Files', content: 'Attachments.', disabled: true },
];
const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  args: { items, label: 'Item sections', variant: 'underline' },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Tabs', '158-100', 'Style: Underline, Segmented × Selected × State. Arrow keys, Home and End move between tabs.') } } },
} satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Underline: Story = {};
export const Segmented: Story = { args: { variant: 'segmented', items: items.slice(0, 3).map((i) => ({ ...i, id: `s-${i.id}` })) } };
