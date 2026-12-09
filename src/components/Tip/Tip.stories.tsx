import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tip } from './Tip';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/Tips',
  component: Tip,
  args: { label: 'Room', value: 'Kitchen', onReset: () => {} },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Tips', '158-102', 'Label, Value, Reset × Size (Medium, Large) × Disabled. Applied filter chips.') } } },
} satisfies Meta<typeof Tip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AppliedFilters: Story = {
  render: () => {
    const [tips, setTips] = useState([['Room', 'Kitchen'], ['Division', 'Plumbing'], ['Status', 'Approved'], ['', 'In stock']]);
    return (
      <div role="group" aria-label="Applied filters" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        {tips.map(([l, v]) => <Tip key={v} label={l || undefined} value={v!} onReset={() => setTips(tips.filter((t) => t[1] !== v))} />)}
        <Tip size="large" label="Size" value="Large" />
        <Tip label="Locked" value="Admin only" disabled onReset={() => {}} />
      </div>
    );
  },
};
