import type { Meta, StoryObj } from '@storybook/react-vite';
import { NumberInput } from './NumberInput';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/Forms/Input Number',
  component: NumberInput,
  args: { label: 'Width', defaultValue: 36, unit: 'in', min: 0, max: 120, size: 'medium' },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Input: Number', '158-74', 'Size × State; Measurement unit and increment/decrement controls. Arrow keys step the value.') } } },
} satisfies Meta<typeof NumberInput>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const SizesAndStates: Story = {
  render: (a) => (
    <div style={{ display: 'grid', gap: 16 }}>
      <NumberInput {...a} size="large" label="Height" defaultValue={84} />
      <NumberInput {...a} label="Width" />
      <NumberInput {...a} size="small" label="Depth" defaultValue={24} />
      <NumberInput {...a} label="Opacity" unit="%" defaultValue={140} max={100} error="Max is 100%" />
      <NumberInput {...a} label="Locked" disabled />
    </div>
  ),
};
