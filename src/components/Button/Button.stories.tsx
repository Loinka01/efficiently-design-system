import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';

const meta = {
  title: 'Components/Button - Action',
  component: Button,
  args: { children: 'Button', type: 'primary', size: 'medium' },
  parameters: { docs: { description: { component: 'Figma: Components → Button - Action (Type × Size × State). Spec: Ready.' } } },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Types: Story = {
  render: (a) => <div style={{ display: 'flex', gap: 12 }}>{(['primary', 'secondary', 'dark', 'ghost', 'outline'] as const).map((t) => <Button key={t} {...a} type={t}>{t}</Button>)}</div>,
};
export const Sizes: Story = {
  render: (a) => <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>{(['large', 'medium', 'small', 'xsmall'] as const).map((s) => <Button key={s} {...a} size={s}>{s}</Button>)}</div>,
};
export const Disabled: Story = { args: { disabled: true } };
