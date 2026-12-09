import type { Meta, StoryObj } from '@storybook/react-vite';
import { DataTable, type Column } from './DataTable';
import { StatusBadge } from '../Badge/Badge';
import { specLine } from '../../utils/figma';

interface Row { id: string; item: string; room: string; qty: number; status: string; price: string }
const rows: Row[] = [
  { id: '1', item: 'Robe hook, matte black', room: 'Bath 1', qty: 2, status: 'Approved', price: '$96.00' },
  { id: '2', item: 'Undermount sink', room: 'Kitchen', qty: 1, status: 'Submitted', price: '$420.00' },
  { id: '3', item: 'Pendant light, brass', room: 'Kitchen', qty: 3, status: 'Pending', price: '$1,125.00' },
  { id: '4', item: 'Towel bar, 24 in', room: 'Bath 2', qty: 1, status: 'Rejected', price: '$64.00' },
  { id: '5', item: 'Faucet, single handle', room: 'Bath 1', qty: 1, status: 'Approved', price: '$310.00' },
];
const tone = { Approved: 'success', Submitted: 'info', Pending: 'warning', Rejected: 'danger' } as const;
const columns: Column<Row>[] = [
  { key: 'item', header: 'Item', sortable: true },
  { key: 'room', header: 'Room', sortable: true },
  { key: 'qty', header: 'Qty', sortable: true, align: 'end', width: 64 },
  { key: 'status', header: 'Status', render: (r) => <StatusBadge status={tone[r.status as keyof typeof tone]}>{r.status}</StatusBadge> },
  { key: 'price', header: 'Total', align: 'end' },
];
const meta = {
  title: 'Components/Data table',
  component: DataTable<Row>,
  args: { caption: 'Item schedule', columns, rows, showCaption: true },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Data table', '158-92118', 'Table cell: Type (Header, Body) × State (Default, Hover, Selected). Sortable headers use aria-sort.') } } },
} satisfies Meta<typeof DataTable<Row>>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Sortable: Story = {};
export const Selectable: Story = { args: { selectable: true } };
