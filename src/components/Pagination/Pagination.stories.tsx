import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Pagination } from './Pagination';

const meta = { title: 'Components/Pagination', component: Pagination, parameters: { a11y: { test: 'error' }, docs: { description: { component: 'Figma: Shared → Pagination. [Open the spec in Figma](https://www.figma.com/design/YgpJGfmvmgaCQTvgkOYha9/efficiently-Design-System?node-id=160-823).' } } }, args: { page: 1, total: 14, showGoToPage: true, onChange: () => {} } } satisfies Meta<typeof Pagination>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Interactive: Story = {
  render: (a) => { const [p, setP] = useState(a.page); return <Pagination {...a} page={p} onChange={setP} />; },
};
export const Middle: Story = { args: { page: 7 } };
export const Last: Story = { args: { page: 14, showGoToPage: false } };
