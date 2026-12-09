import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScaleControl, type Scale } from './ScaleControl';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/ScaleControl',
  component: ScaleControl,
  args: { value: '1/4', onChange: () => {} },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Scale Control', '158-92', 'Plan scale chip in the Plans toolbar. Without a scale it shows the "Set Plan Scale" call to action.') } } },
} satisfies Meta<typeof ScaleControl>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const [v, setV] = useState<Scale | null>(args.value);
    return <ScaleControl value={v} onChange={setV} />;
  },
};
export const NotSet: Story = {
  args: { value: null },
  render: (args) => {
    const [v, setV] = useState<Scale | null>(args.value);
    return <ScaleControl value={v} onChange={setV} />;
  },
};
