import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ColorPicker, planPalette } from './ColorPicker';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/ColorPicker',
  component: ColorPicker,
  args: { label: 'Wall color', value: planPalette[5].value, onChange: () => {} },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Colorpicker', '158-62', 'Swatch trigger with a palette popover. Arrow keys move between swatches, Enter picks, Escape closes.') } } },
} satisfies Meta<typeof ColorPicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const [v, setV] = useState<string | null>(args.value as string | null);
    return <ColorPicker {...args} value={v} onChange={setV} />;
  },
};
export const States: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      <ColorPicker label="Selected" value={planPalette[0].value} onChange={() => {}} />
      <ColorPicker label="No color" value={null} onChange={() => {}} />
      <ColorPicker label="Mixed selection" value="multiple" onChange={() => {}} />
      <ColorPicker label="Disabled" value={planPalette[3].value} onChange={() => {}} disabled />
    </div>
  ),
};
