import type { Meta, StoryObj } from '@storybook/react-vite';
import { Textarea } from './Textarea';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/Forms/Text area',
  component: Textarea,
  args: { label: 'Note', defaultValue: 'Install 36" from the floor, centered on the wall.', helperText: 'Visible to the project team', showCounter: true, maxLength: 500 },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Text area', '158-101', 'State: Default, Focused, Error, Disabled; Counter.') } } },
} satisfies Meta<typeof Textarea>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const States: Story = {
  render: (a) => (
    <div style={{ display: 'grid', gap: 24 }}>
      <Textarea {...a} label="Default" />
      <Textarea {...a} label="Empty" defaultValue="" placeholder="Add a note for the installer" />
      <Textarea {...a} label="Error" defaultValue="" error="Note is required" />
      <Textarea {...a} label="Disabled" disabled />
    </div>
  ),
};
