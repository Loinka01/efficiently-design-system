import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField } from './TextField';
import { specLine } from '../../utils/figma';

const search = <svg viewBox="0 0 24 24"><path fill="currentColor" d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" /></svg>;

const meta = {
  title: 'Components/Forms/Input',
  component: TextField,
  args: { label: 'Item ID', placeholder: 'e.g. PL-101', size: 'medium' },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Input', '158-73', 'Size × State (Default, Hover, Focused, Error, Disabled). Hover and focus come from CSS.') } } },
} satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Sizes: Story = {
  render: (a) => <div style={{ display: 'grid', gap: 16 }}>{(['large', 'medium', 'small'] as const).map((s) => <TextField key={s} {...a} size={s} label={`Size ${s}`} />)}</div>,
};
export const States: Story = {
  render: (a) => (
    <div style={{ display: 'grid', gap: 16 }}>
      <TextField {...a} label="Default" defaultValue="Sink, undermount" />
      <TextField {...a} label="With helper" helperText="Use the code from the spec book" />
      <TextField {...a} label="Error" defaultValue="PL 101" error="Item ID can't contain spaces" />
      <TextField {...a} label="Disabled" defaultValue="Locked by admin" disabled />
    </div>
  ),
};
export const WithSuffixAndIcon: Story = {
  render: (a) => (
    <div style={{ display: 'grid', gap: 16 }}>
      <TextField {...a} label="Width" type="number" defaultValue="36" suffix="in" />
      <TextField {...a} size="large" label="Search catalog" rightIcon={search} />
    </div>
  ),
};
