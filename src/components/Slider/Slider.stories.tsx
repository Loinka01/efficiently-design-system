import type { Meta, StoryObj } from '@storybook/react-vite';
import { Slider } from './Slider';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/Forms/Slider',
  component: Slider,
  args: { label: 'Opacity', defaultValue: 50, format: (v: number) => `${v}%` },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Input: Slider', '158-78', 'Value × Starting Point (Left, Center) × Size × Disabled. Native range input.') } } },
} satisfies Meta<typeof Slider>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Variants: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      <Slider label="Opacity" defaultValue={75} format={(v) => `${v}%`} />
      <Slider label="Rotation" origin="center" min={-180} max={180} defaultValue={35} format={(v) => `${v}°`} />
      <Slider label="Zoom" min={25} max={200} step={25} defaultValue={100} format={(v) => `${v}%`} />
      <Slider label="Disabled" defaultValue={30} disabled />
    </div>
  ),
};
