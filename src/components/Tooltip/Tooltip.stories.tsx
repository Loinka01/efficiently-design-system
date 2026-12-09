import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tooltip } from './Tooltip';
import { Button } from '../Button/Button';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  args: { content: 'Tooltip text', placement: 'top', children: <Button type="secondary">Hover or focus me</Button> },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Tooltip', '158-103', 'Arrow: None, Top, Bottom, Left, Right. Appears on hover and focus, Escape hides it.') } } },
} satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { decorators: [(S) => <div style={{ padding: 48 }}><S /></div>] };
export const Placements: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, max-content)', gap: '72px 160px', padding: '56px 120px' }}>
      {(['top', 'bottom', 'left', 'right'] as const).map((p) => <Tooltip key={p} content={`Placement ${p}`} placement={p} open><Button type="secondary">{p}</Button></Tooltip>)}
      <Tooltip content="No arrow" arrow={false} open><Button type="secondary">no arrow</Button></Tooltip>
    </div>
  ),
};
