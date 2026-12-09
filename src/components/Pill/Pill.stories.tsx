import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Pill } from './Pill';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/Pill',
  component: Pill,
  args: { children: 'Pill label', shape: 'rounded', selected: false },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Pill', '158-87', 'Shape × Selected × State; Check and Remove options. Selection is announced with aria-pressed.') } } },
} satisfies Meta<typeof Pill>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, max-content)', gap: '12px 16px' }}>
      {(['rounded', 'squared'] as const).map((s) => [
        <Pill key={s + 1} shape={s}>Default</Pill>,
        <Pill key={s + 2} shape={s} selected showCheck>Selected</Pill>,
        <Pill key={s + 3} shape={s} onRemove={() => {}}>Removable</Pill>,
        <Pill key={s + 4} shape={s} disabled>Disabled</Pill>,
      ])}
    </div>
  ),
};
export const FilterGroup: Story = {
  render: () => {
    const all = ['Plumbing', 'Electrical', 'Furniture', 'Lighting', 'Hardware'];
    const [sel, setSel] = useState(['Plumbing']);
    return (
      <div role="group" aria-label="Filter by division" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {all.map((d) => <Pill key={d} selected={sel.includes(d)} showCheck onClick={() => setSel(sel.includes(d) ? sel.filter((x) => x !== d) : [...sel, d])}>{d}</Pill>)}
      </div>
    );
  },
};
