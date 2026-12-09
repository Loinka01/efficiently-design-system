import type { Meta, StoryObj } from '@storybook/react-vite';
import { Sidebar } from './Sidebar';
import { NavList } from '../NavList/NavList';
import { Checkbox } from '../Checkbox/Checkbox';
import { specLine } from '../../utils/figma';

const nav = [
  { id: 'images', label: 'Project images', icon: 'image' as const, meta: '24' },
  { id: 'docs', label: 'Documents', icon: 'folder' as const, meta: '8' },
  { id: 'downloads', label: 'Downloads', icon: 'download' as const },
];
const meta = {
  title: 'Components/Sidebar',
  component: Sidebar,
  args: { title: 'Project files', theme: 'dark', children: null },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Sidebar', '158-95', 'Theme: Dark, Light × Paddings. Slot for navigation or filters.') } } },
  decorators: [(S) => <div style={{ height: 360, display: 'flex' }}><S /></div>],
} satisfies Meta<typeof Sidebar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Dark: Story = { render: (a) => <Sidebar {...a}><NavList label="Project files" items={nav} selected="images" /></Sidebar> };
export const LightWithFilters: Story = {
  render: () => (
    <Sidebar title="Filters" theme="light">
      <div style={{ display: 'grid', gap: 8 }}>
        {['Plumbing', 'Electrical', 'Furniture', 'Lighting'].map((d, i) => <Checkbox key={d} label={d} defaultChecked={i < 2} />)}
      </div>
    </Sidebar>
  ),
};
