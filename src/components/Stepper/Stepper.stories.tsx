import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stepper } from './Stepper';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/Forms/Stepper',
  component: Stepper,
  args: { label: 'Quantity', defaultValue: 2, min: 0, max: 10 },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Input: Stepper', '158-76', 'Minus, number, plus. Light and Dark come from the theme.') } } },
} satisfies Meta<typeof Stepper>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Limits: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 24 }}>
      <Stepper label="At minimum" defaultValue={0} />
      <Stepper label="At maximum" defaultValue={10} max={10} />
      <Stepper label="Disabled" disabled />
    </div>
  ),
};
