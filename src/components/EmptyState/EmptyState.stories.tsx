import type { Meta, StoryObj } from '@storybook/react-vite';
import { EmptyState } from './EmptyState';
import { Button } from '../Button/Button';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/Blankslate',
  component: EmptyState,
  args: { type: 'no-results', title: 'No results found', description: 'Try a different keyword or clear the filters.', action: <Button type="secondary">Clear filters</Button> },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Blankslate', '158-92117', 'Empty state: Type (No results, No data, First use, Error); Action.') } } },
} satisfies Meta<typeof EmptyState>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Types: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 320px)', gap: 16 }}>
      <EmptyState type="no-results" title="No results found" description="Try a different keyword or clear the filters." action={<Button type="secondary">Clear filters</Button>} />
      <EmptyState type="no-data" title="No items yet" description="Items you add to this room will show up here." />
      <EmptyState type="first-use" title="Start your first plan" description="Upload a floor plan to place items on it." action={<Button>Upload plan</Button>} />
      <EmptyState type="error" title="Couldn't load items" description="Check your connection and try again." action={<Button type="secondary">Retry</Button>} />
    </div>
  ),
};
