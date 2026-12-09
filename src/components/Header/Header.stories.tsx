import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppHeader, ProjectSubheader } from './Header';
import { specLine } from '../../utils/figma';

const links = ['Projects', 'Catalog', 'Library', 'Team', 'Reports'].map((l) => ({ id: l.toLowerCase(), label: l }));
const tabs = ['Summary', 'Plans', 'Item Schedule', 'Scope', 'Books', 'Project Catalog', 'Images', 'Documents'].map((l) => ({ id: l.toLowerCase(), label: l }));
const meta = {
  title: 'Components/Header',
  component: AppHeader,
  args: { links, active: 'projects' },
  parameters: { layout: 'fullscreen', a11y: { test: 'error' }, docs: { description: { component: specLine('Header', '158-92115', 'App header + Project subheader built from Logo and Header link (State: Default, Active).') } } },
  decorators: [(S) => <div style={{ margin: -24 }}><S /></div>],
} satisfies Meta<typeof AppHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const App: Story = {};
export const WithProjectSubheader: Story = {
  render: (a) => (
    <>
      <AppHeader {...a} />
      <ProjectSubheader project="Hudson Yards, Apt 12B" tabs={tabs} active="summary" unreadComments />
    </>
  ),
};
