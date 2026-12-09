import type { Meta, StoryObj } from '@storybook/react-vite';
import { Select } from './Select';
import { specLine } from '../../utils/figma';

const options = [{ value: 'pl', label: 'Plumbing' }, { value: 'el', label: 'Electrical' }, { value: 'fn', label: 'Furniture' }, { value: 'ls', label: 'Lighting', disabled: true }];
const meta = {
  title: 'Components/Forms/Select',
  component: Select,
  args: { label: 'Division', options, placeholder: 'Choose division', size: 'medium' },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Input: Select', '158-77', 'Size × State. Native select keeps keyboard and screen reader behavior.') } } },
} satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Sizes: Story = {
  render: (a) => <div style={{ display: 'grid', gap: 16 }}>{(['large', 'medium', 'small'] as const).map((s) => <Select key={s} {...a} size={s} label={`Size ${s}`} />)}</div>,
};
export const States: Story = {
  render: (a) => (
    <div style={{ display: 'grid', gap: 16 }}>
      <Select {...a} label="Selected" defaultValue="pl" />
      <Select {...a} label="Error" error="Pick a division" />
      <Select {...a} label="Disabled" defaultValue="el" disabled />
    </div>
  ),
};
