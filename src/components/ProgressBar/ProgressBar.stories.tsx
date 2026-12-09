import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProgressBar } from './ProgressBar';

const meta = { title: 'Components/Progress Bar', component: ProgressBar, parameters: { a11y: { test: 'error' }, docs: { description: { component: 'Figma: Shared → Progress Bar. [Open the spec in Figma](https://www.figma.com/design/YgpJGfmvmgaCQTvgkOYha9/efficiently-Design-System?node-id=160-3991).' } } }, args: { value: 50, state: 'progress', label: 'Uploading 3 files' }, argTypes: { value: { control: { type: 'range', min: 0, max: 100, step: 25 } } }, decorators: [(S) => <div style={{ width: 320 }}><S /></div>] } satisfies Meta<typeof ProgressBar>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Progress: Story = {};
export const Error: Story = { args: { state: 'error', value: 75, message: 'Upload failed' } };
export const Success: Story = { args: { state: 'success', value: 100 } };
