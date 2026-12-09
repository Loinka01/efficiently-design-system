import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconButton } from './IconButton';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/Button - Icon',
  component: IconButton,
  args: { icon: 'edit', label: 'Edit item', type: 'default', size: 24 },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Button - Icon', '158-58', 'Type: Default, With Outline, Primary × Size 16, 20, 24, 32, 40 × Selected, Disabled, Loading. Always pass a label.') } } },
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const TypesAndSizes: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, max-content)', gap: 16, alignItems: 'center' }}>
      {(['default', 'outline', 'primary'] as const).map((t) => ([16, 20, 24, 32, 40] as const).map((s) => <IconButton key={t + s} type={t} size={s} icon="add" label={`Add (${t}, ${s})`} />))}
    </div>
  ),
};
export const States: Story = {
  render: () => {
    const [tool, setTool] = useState('grid');
    return (
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <IconButton icon="grid" label="Grid view" selected={tool === 'grid'} onClick={() => setTool('grid')} />
        <IconButton icon="list" label="List view" selected={tool === 'list'} onClick={() => setTool('list')} />
        <IconButton icon="delete" label="Delete" disabled />
        <IconButton icon="download" label="Download" type="outline" loading />
        <IconButton icon="add" label="Add item" type="primary" size={32} loading />
      </div>
    );
  },
};
