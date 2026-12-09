import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ButtonGroup } from './ButtonGroup';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/Button - Group',
  component: ButtonGroup,
  args: { label: 'Units', value: 'in', onChange: () => {}, options: [{ value: 'in', label: 'Inches' }, { value: 'ft', label: 'Feet' }, { value: 'cm', label: 'Centimeters' }, { value: 'm', label: 'Meters', disabled: true }] },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Button - Group', '158-57', 'Button group item: Position (Left, Middle, Right, Single) × State (Default, Hover, Selected, Disabled).') } } },
} satisfies Meta<typeof ButtonGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = { render: (a) => { const [v, setV] = useState(a.value); return <ButtonGroup {...a} value={v} onChange={setV} />; } };
export const SmallWithIcons: Story = {
  render: () => {
    const [v, setV] = useState('grid');
    return <ButtonGroup label="View" size="small" value={v} onChange={setV} options={[{ value: 'grid', label: 'Grid view', icon: 'grid', iconOnly: true }, { value: 'list', label: 'List view', icon: 'list', iconOnly: true }]} />;
  },
};
