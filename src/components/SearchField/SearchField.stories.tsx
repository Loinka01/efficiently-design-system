import type { Meta, StoryObj } from '@storybook/react-vite';
import { SearchField } from './SearchField';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/Forms/Search field',
  component: SearchField,
  args: { label: 'Search catalog', placeholder: 'Search items, SKU, keyword', size: 'medium', variant: 'field' },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Input: Search', '158-75', 'Size × State (Default, Hover, Focused, Filled) × Style (Pill, Field). Clear button appears when filled.') } } },
} satisfies Meta<typeof SearchField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Variants: Story = {
  render: (a) => (
    <div style={{ display: 'grid', gap: 16 }}>
      <SearchField {...a} variant="pill" label="Search catalog (pill)" />
      <SearchField {...a} variant="field" label="Search catalog (field)" />
      <SearchField {...a} variant="field" size="small" label="Search catalog (small, filled)" defaultValue="robe hook" />
      <SearchField {...a} variant="pill" label="Search manufacturers" defaultValue="Kohler" />
    </div>
  ),
};
