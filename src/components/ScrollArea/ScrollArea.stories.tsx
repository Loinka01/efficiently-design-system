import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScrollArea } from './ScrollArea';
import { specLine } from '../../utils/figma';

const rows = Array.from({ length: 24 }, (_, i) => (
  <p key={i} style={{ margin: 0, padding: '8px 12px', borderBottom: '1px solid var(--eff-border-subtle)', font: 'var(--eff-text-style-body-medium)', color: 'var(--eff-text-primary)' }}>
    Item {i + 1}: Robe hook, matte black
  </p>
));
const meta = {
  title: 'Components/ScrollArea',
  component: ScrollArea,
  args: { label: 'Selected items', size: 6, height: 240, width: 320, children: rows },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Scrollbar', '158-94', 'Scrollable region with thin token-colored scrollbars (4, 6 or 8 px). Focusable so keyboard users can scroll it.') } } },
} satisfies Meta<typeof ScrollArea>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 24 }}>
      {([4, 6, 8] as const).map((s) => (
        <ScrollArea key={s} {...args} label={`Scrollbar ${s} px`} size={s} width={220} />
      ))}
    </div>
  ),
};
