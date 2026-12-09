import type { Meta, StoryObj } from '@storybook/react-vite';
import { Skeleton } from './Skeleton';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/Skeleton',
  component: Skeleton,
  args: { shape: 'text' },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Skeleton', '158-92116', 'Shape: Text, Title, Circle, Image, Row. Pulse stops with prefers-reduced-motion.') } } },
} satisfies Meta<typeof Skeleton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Shapes: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 20, justifyItems: 'start' }} aria-busy="true" role="status" aria-label="Loading list">
      <Skeleton shape="title" /><Skeleton shape="text" /><Skeleton shape="circle" /><Skeleton shape="image" />
      <Skeleton shape="row" /><Skeleton shape="row" />
    </div>
  ),
};
