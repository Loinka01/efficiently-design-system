import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { NavList } from './NavList';
import { specLine } from '../../utils/figma';

const items = [
  { id: 'images', label: 'Project images', icon: 'image' as const, meta: '24' },
  { id: 'docs', label: 'Documents', icon: 'folder' as const, meta: '8' },
  { id: 'downloads', label: 'Downloads', icon: 'download' as const },
  { id: 'archive', label: 'Archive', icon: 'inbox' as const, disabled: true },
];
const meta = {
  title: 'Components/Nav list',
  component: NavList,
  args: { items, selected: 'images', label: 'Project sections' },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Nav list', '158-92114', 'Nav item: State (Default, Hover, Selected, Disabled); Icon, Meta. Selected item has aria-current="page".') } } },
} satisfies Meta<typeof NavList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = { render: (a) => { const [s, setS] = useState(a.selected); return <NavList {...a} selected={s} onSelect={setS} />; } };
