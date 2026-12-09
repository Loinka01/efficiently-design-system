import type { Meta, StoryObj } from '@storybook/react-vite';
import { Spinner } from './Spinner';

const meta = { title: 'Components/Spinner', component: Spinner, parameters: { a11y: { test: 'error' }, docs: { description: { component: 'Figma: Shared → Spinner. [Open the spec in Figma](https://www.figma.com/design/YgpJGfmvmgaCQTvgkOYha9/efficiently-Design-System?node-id=160-4281).' } } }, args: { color: 'blue', size: 24, label: 'Loading items' } } satisfies Meta<typeof Spinner>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Colors: Story = {
  render: () => <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}><Spinner color="blue" /><Spinner color="grey" /><span style={{ background: 'var(--eff-surface-chrome)', padding: 8, display: 'inline-flex' }}><Spinner color="white" /></span></div>,
};
