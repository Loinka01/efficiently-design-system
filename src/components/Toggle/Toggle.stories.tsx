import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toggle } from './Toggle';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/Forms/Toggle',
  component: Toggle,
  args: { label: 'Show prices', size: 'large' },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Slide Toggle', '158-96', 'Size: Large, Small × Value: Off, On × State. Exposed as role="switch".') } } },
} satisfies Meta<typeof Toggle>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, max-content)', gap: '12px 32px' }}>
      <Toggle label="Large, off" />
      <Toggle label="Large, on" defaultChecked />
      <Toggle label="Small, off" size="small" />
      <Toggle label="Small, on" size="small" defaultChecked />
      <Toggle label="Disabled, off" disabled />
      <Toggle label="Disabled, on" defaultChecked disabled />
      <Toggle label="Label left" labelPosition="left" defaultChecked />
    </div>
  ),
};
