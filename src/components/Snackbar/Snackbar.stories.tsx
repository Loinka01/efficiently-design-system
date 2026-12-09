import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Snackbar } from './Snackbar';
import { Button } from '../Button/Button';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/Snackbar',
  component: Snackbar,
  args: { message: 'Changes saved to the plan.', type: 'info', actionLabel: 'Undo', onClose: () => {} },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Snackbar', '158-97', 'Type: Info, Success, Warning, Error; Action, Close. Info/Success/Warning use role="status", Error uses role="alert".') } } },
} satisfies Meta<typeof Snackbar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Types: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      <Snackbar type="info" message="Changes saved to the plan." actionLabel="Undo" onClose={() => {}} />
      <Snackbar type="success" message="12 items added to Kitchen." onClose={() => {}} />
      <Snackbar type="warning" message="2 items are out of stock." actionLabel="Review" />
      <Snackbar type="error" message="Couldn't upload the spec sheet." actionLabel="Retry" onClose={() => {}} />
    </div>
  ),
};
export const Triggered: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <div style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>
        <Button onClick={() => setOpen(true)}>Save changes</Button>
        {open && <Snackbar message="Changes saved to the plan." actionLabel="Undo" onAction={() => setOpen(false)} onClose={() => setOpen(false)} duration={6000} />}
      </div>
    );
  },
};
