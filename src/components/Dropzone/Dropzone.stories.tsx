import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dropzone } from './Dropzone';
import { specLine } from '../../utils/figma';

const img = `data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><rect width="120" height="80" fill="#d9d2c3"/><rect x="20" y="44" width="80" height="20" rx="4" fill="#7d6b55"/></svg>')}`;
const meta = {
  title: 'Components/Dropzone',
  component: Dropzone,
  args: { onFiles: () => {}, accept: 'image/*', hint: 'JPG or PNG, up to 10 MB' },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Drag & Drop', '158-67', 'File drop area with a keyboard-reachable "browse" button. States: idle, drag over, loading, error, preview.') } } },
} satisfies Meta<typeof Dropzone>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Large: Story = {};
export const Compact: Story = { args: { size: 'compact' } };
export const States: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 300px)', gap: 16 }}>
      <Dropzone {...args} size="compact" loading />
      <Dropzone {...args} size="compact" error="The file is larger than 10 MB." />
      <Dropzone {...args} size="compact" previewSrc={img} />
    </div>
  ),
};
