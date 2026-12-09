import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Cropper, type CropRect } from './Cropper';
import { specLine } from '../../utils/figma';

const img = `data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9e3d7"/><stop offset="1" stop-color="#bfb39d"/></linearGradient></defs><rect width="480" height="320" fill="url(#g)"/><rect x="60" y="200" width="360" height="70" rx="8" fill="#7d6b55"/><rect x="90" y="140" width="300" height="70" rx="20" fill="#9c8150"/><rect x="330" y="60" width="18" height="90" fill="#2b3646"/><circle cx="339" cy="52" r="26" fill="#d7aa66"/></svg>')}`;

const meta = {
  title: 'Components/Cropper',
  component: Cropper,
  args: { src: img, alt: 'Living room with a sofa and a floor lamp' },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Cropper Frame', '158-60', 'Crop frame for the Image editor. Drag the frame or its corners; arrow keys move it (Shift for 10 px), Alt + arrows resize it.') } } },
} satisfies Meta<typeof Cropper>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const [r, setR] = useState<CropRect>({ x: 80, y: 40, w: 300, h: 220 });
    return (
      <div style={{ display: 'grid', gap: 8 }}>
        <Cropper {...args} value={r} onChange={setR} />
        <span style={{ font: 'var(--eff-text-style-body-small)', color: 'var(--eff-text-secondary)' }}>
          x {Math.round(r.x)}, y {Math.round(r.y)}, {Math.round(r.w)} × {Math.round(r.h)}
        </span>
      </div>
    );
  },
};
