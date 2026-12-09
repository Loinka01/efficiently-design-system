import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ToggleButton } from './ToggleButton';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/Button - Toggle',
  component: ToggleButton,
  args: { label: 'Show tags', checked: false, onChange: () => {} },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Button - Toggle', '158-59', 'Hover × Checked × Focused. role="switch" with aria-checked.') } } },
} satisfies Meta<typeof ToggleButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = { render: (a) => { const [c, setC] = useState(a.checked); return <ToggleButton {...a} checked={c} onChange={setC} />; } };
export const States: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      <ToggleButton label="Off" checked={false} onChange={() => {}} />
      <ToggleButton label="On" checked onChange={() => {}} />
      <ToggleButton label="Disabled" checked={false} disabled onChange={() => {}} />
    </div>
  ),
};
