import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ItemCard } from './Card';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/Card',
  component: ItemCard,
  args: { title: 'Robe hook, matte black', meta: 'Kohler · K-97625', price: '$48.00' },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Card', '158-92120', 'Item card: State (Default, Hover, Selected, Loading); Price.') } } },
} satisfies Meta<typeof ItemCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const States: Story = {
  render: (a) => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
      <ItemCard {...a} />
      <ItemCard {...a} selected />
      <ItemCard {...a} price={undefined} title="Towel bar, 24 in, polished chrome" />
      <ItemCard {...a} loading />
    </div>
  ),
};
export const Grid: Story = {
  render: () => {
    const items = ['Robe hook, matte black', 'Towel bar, 24 in', 'Undermount sink', 'Faucet, single handle', 'Shower head, rain', 'Toilet paper holder'];
    const [sel, setSel] = useState<string[]>([]);
    return (
      <div role="group" aria-label="Catalog items" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, 152px)', gap: 16 }}>
        {items.map((t, i) => <ItemCard key={t} title={t} meta={`Kohler · K-9762${i}`} price={`$${(48 + i * 37).toFixed(2)}`} selected={sel.includes(t)} onSelect={() => setSel(sel.includes(t) ? sel.filter((x) => x !== t) : [...sel, t])} />)}
      </div>
    );
  },
};
