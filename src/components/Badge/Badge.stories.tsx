import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatusBadge, CountBadge, type BadgeStatus } from './Badge';
import { specLine } from '../../utils/figma';

const statuses: [BadgeStatus, string][] = [['danger', 'Rejected'], ['warning', 'Pending'], ['highlight', 'Pre-client review'], ['info', 'Submitted'], ['success', 'Approved'], ['bidding', 'Bidding'], ['neutral', 'No ID']];
const meta = {
  title: 'Components/Label',
  component: StatusBadge,
  args: { status: 'success', variant: 'subtle', children: 'Approved' },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Label', '158-92110', 'Status badge: Status × Style (Subtle, Filled, Dot). Count badge: Counter label page.') } } },
} satisfies Meta<typeof StatusBadge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllStatuses: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, max-content)', gap: '12px 24px', alignItems: 'center' }}>
      {statuses.map(([s, t]) => (['subtle', 'filled', 'dot'] as const).map((v) => <StatusBadge key={s + v} status={s} variant={v}>{t}</StatusBadge>))}
    </div>
  ),
};
export const Counter: Story = {
  name: 'Counter label',
  parameters: { docs: { description: { story: specLine('Counter label', '158-92112') } } },
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <CountBadge count={3} label="3 unread comments" />
      <CountBadge count={12} tone="danger" label="12 overdue items" />
      <CountBadge count={140} tone="neutral" label="140 items" />
    </div>
  ),
};
