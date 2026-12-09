import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from './Checkbox';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/Forms/Checkbox',
  component: Checkbox,
  args: { label: 'Control label' },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Checkbox & Radio Buttons', '158-61', 'Value: Off, On, Indeterminate × State: Default, Hover, Focused, Disabled.') } } },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, max-content)', gap: '12px 32px' }}>
      <Checkbox label="Off" />
      <Checkbox label="On" defaultChecked />
      <Checkbox label="Indeterminate" indeterminate />
      <Checkbox label="Off, disabled" disabled />
      <Checkbox label="On, disabled" defaultChecked disabled />
      <Checkbox label="Mixed, disabled" indeterminate disabled />
    </div>
  ),
};
export const SelectAll: Story = {
  name: 'Select all (indeterminate)',
  render: () => {
    const rooms = ['Kitchen', 'Bath 1', 'Bath 2'];
    const [sel, setSel] = useState<string[]>(['Kitchen']);
    const all = sel.length === rooms.length;
    return (
      <div style={{ display: 'grid', gap: 8 }}>
        <Checkbox label="All rooms" checked={all} indeterminate={!all && sel.length > 0} onChange={() => setSel(all ? [] : rooms)} />
        <div style={{ display: 'grid', gap: 8, paddingLeft: 24 }}>
          {rooms.map((r) => <Checkbox key={r} label={r} checked={sel.includes(r)} onChange={() => setSel(sel.includes(r) ? sel.filter((x) => x !== r) : [...sel, r])} />)}
        </div>
      </div>
    );
  },
};
