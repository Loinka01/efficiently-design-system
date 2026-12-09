import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Wizard } from './Wizard';
import { Button } from '../Button/Button';
import { specLine } from '../../utils/figma';

const steps = [
  { id: 'info', label: 'Project info', description: 'Name and address' },
  { id: 'plans', label: 'Upload plans', description: 'PDF or DWG' },
  { id: 'rooms', label: 'Rooms', description: 'Add or detect' },
  { id: 'team', label: 'Invite team' },
];
const meta = {
  title: 'Components/Wizard',
  component: Wizard,
  args: { steps, current: 1, label: 'New project' },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Wizard', '158-104', 'Step and Indicator: State (Incompleted, Active, Completed), Label, Description. Completed steps are clickable.') } } },
} satisfies Meta<typeof Wizard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Interactive: Story = {
  render: (a) => {
    const [c, setC] = useState(0);
    return (
      <div style={{ display: 'grid', gap: 24, maxWidth: 640 }}>
        <Wizard {...a} current={c} onStepClick={setC} />
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <Button type="secondary" disabled={c === 0} onClick={() => setC(c - 1)}>Back</Button>
          <Button disabled={c === steps.length} onClick={() => setC(c + 1)}>{c >= steps.length - 1 ? 'Finish' : 'Next'}</Button>
        </div>
      </div>
    );
  },
};
