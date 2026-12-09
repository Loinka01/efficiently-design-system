import type { Meta, StoryObj } from '@storybook/react-vite';
import { ControlLabel } from './ControlLabel';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/Control Label',
  component: ControlLabel,
  args: { children: 'Control label', size: 'medium', color: 'initial' },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Control Label', '158-64', 'Size (Medium, Small, XSmall) × Color (Initial, Inversed, Grey) × Bold × Disabled; Info Icon.') } } },
  decorators: [(S) => <div style={{ paddingRight: 200 }}><S /></div>],
} satisfies Meta<typeof ControlLabel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Variants: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
      <ControlLabel size="medium">Medium label</ControlLabel>
      <ControlLabel size="small">Small label</ControlLabel>
      <ControlLabel size="xsmall">XSmall label</ControlLabel>
      <ControlLabel bold>Bold label</ControlLabel>
      <ControlLabel color="grey">Grey label</ControlLabel>
      <ControlLabel required>Required label</ControlLabel>
      <ControlLabel info="Used to order items on the spec book">Sort order</ControlLabel>
      <ControlLabel disabled>Disabled label</ControlLabel>
      <div style={{ background: 'var(--eff-surface-inverse)', padding: 8, borderRadius: 4 }}><ControlLabel color="inversed">Inversed label</ControlLabel></div>
    </div>
  ),
};
