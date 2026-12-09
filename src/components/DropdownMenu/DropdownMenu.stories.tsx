import type { Meta, StoryObj } from '@storybook/react-vite';
import { DropdownMenu } from './DropdownMenu';
import { Icon } from '../../utils/icons';
import { specLine } from '../../utils/figma';

const items = [
  { id: 'edit', label: 'Edit item' },
  { id: 'dup', label: 'Duplicate' },
  { id: 'move', label: 'Move to room' },
  { id: 'arch', label: 'Archive', disabled: true },
  { id: 'del', label: 'Delete', danger: true },
];
const meta = {
  title: 'Components/Dropdown Menu',
  component: DropdownMenu,
  args: { trigger: <>Actions <Icon name="chevronDown" /></>, items },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Dropdown Menu', '158-68', 'Menu item: State (Default, Hover, Selected, Disabled, Danger); Icon. Keyboard: ↓ opens, ↑↓ Home End move, Esc closes.') } } },
  decorators: [(S) => <div style={{ minHeight: 240 }}><S /></div>],
} satisfies Meta<typeof DropdownMenu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Open: Story = { args: { defaultOpen: true } };
export const SingleSelect: Story = {
  name: 'Sort (selected item)',
  args: { trigger: <>Sort: Newest <Icon name="chevronDown" /></>, defaultOpen: true, items: [{ id: 'new', label: 'Newest', selected: true }, { id: 'old', label: 'Oldest', selected: false }, { id: 'az', label: 'Name A–Z', selected: false }] },
};
export const IconTrigger: Story = { args: { trigger: <Icon name="moreVert" />, triggerLabel: 'More actions', align: 'start', items: items.map((i, k) => ({ ...i, icon: (['image', 'folder', 'chevronRight', 'inbox', 'close'] as const)[k] })) } };
