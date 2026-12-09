import type { Meta, StoryObj } from '@storybook/react-vite';
import { FloatingButton } from './FloatingButton';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/Button - Floating',
  component: FloatingButton,
  args: { icon: 'add', label: 'Add item', size: 'default' },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Button - Floating', '158-56', 'Type: Primary × Size: Default 40, Medium 32 × Hovered, Disabled.') } } },
} satisfies Meta<typeof FloatingButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <FloatingButton icon="add" label="Add item" />
      <FloatingButton icon="add" label="Add item (medium)" size="medium" />
      <FloatingButton icon="zoomIn" label="Zoom in" />
      <FloatingButton icon="add" label="Add room" extended />
      <FloatingButton icon="add" label="Add item (disabled)" disabled />
    </div>
  ),
};
export const PinnedOnCanvas: Story = {
  render: () => (
    <div style={{ position: 'relative', height: 260, borderRadius: 8, background: 'var(--eff-surface-sunken)' }}>
      <FloatingButton icon="add" label="Add item to plan" pinned />
    </div>
  ),
};
