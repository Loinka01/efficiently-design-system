import type { Meta, StoryObj } from '@storybook/react-vite';
import { Breadcrumbs } from './Breadcrumbs';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/Breadcrumbs',
  component: Breadcrumbs,
  args: { items: [{ label: 'Projects' }, { label: 'Hudson Yards, Apt 12B' }, { label: 'Catalog' }, { label: 'Robe hook' }] },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Breadcrumbs', '158-92113', 'Breadcrumb item: Type (Link, Current) × State. The last item gets aria-current="page".') } } },
} satisfies Meta<typeof Breadcrumbs>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Short: Story = { args: { items: [{ label: 'Catalog' }, { label: 'Plumbing' }] } };
