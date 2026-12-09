import type { Meta, StoryObj } from '@storybook/react-vite';
import { Thumbnail } from './Thumbnail';
import { specLine } from '../../utils/figma';

const img = `data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f1ea"/><stop offset="1" stop-color="#d9d2c3"/></linearGradient></defs><rect width="120" height="120" fill="url(#g)"/><rect x="52" y="22" width="16" height="60" rx="3" fill="#2a2a2a"/><circle cx="60" cy="88" r="10" fill="#2a2a2a"/></svg>')}`;
const meta = {
  title: 'Components/Thumbnail',
  component: Thumbnail,
  args: { src: img, alt: 'Robe hook, matte black', size: 'medium' },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Thumbnail', '158-92119', 'Type: Image, No image, Unavailable, Loading × Size: Small 44, Medium 120, Large 200.') } } },
} satisfies Meta<typeof Thumbnail>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const TypesAndSizes: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, max-content)', gap: 16, alignItems: 'start' }}>
      {(['small', 'medium', 'large'] as const).map((s) => [
        <Thumbnail key={s + 1} size={s} src={img} alt="Robe hook" />,
        <Thumbnail key={s + 2} size={s} type="no-image" />,
        <Thumbnail key={s + 3} size={s} type="unavailable" />,
        <Thumbnail key={s + 4} size={s} type="loading" />,
      ])}
    </div>
  ),
};
