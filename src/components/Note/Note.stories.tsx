import type { Meta, StoryObj } from '@storybook/react-vite';
import { Note } from './Note';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/Note',
  component: Note,
  args: { children: 'Prices include the trade discount for this project.' },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Note', '158-84', 'Shared Note card plus tone variants for inline guidance.') } } },
} satisfies Meta<typeof Note>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Tones: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      <Note tone="info" title="Heads up">The supplier updates prices every Monday.</Note>
      <Note tone="success">All 24 items are approved by the client.</Note>
      <Note tone="warning" title="2 items are out of stock">Pick an alternative or wait for the restock date.</Note>
      <Note tone="danger">The spec sheet for this item failed to upload.</Note>
    </div>
  ),
};
