import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ConfirmDialog, type ConfirmDialogProps } from './ConfirmDialog';
import { Button } from '../Button/Button';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/Confirmation Dialog',
  component: ConfirmDialog,
  args: { open: false, message: 'Delete 3 items from Kitchen? This can’t be undone.', onConfirm: () => {}, onCancel: () => {} },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Confirmation Dialog', '158-63', 'Header, Icon, Text, 2nd/3rd button, Checkbox Action. role="alertdialog", focus starts on Cancel.') } } },
} satisfies Meta<typeof ConfirmDialog>;
export default meta;
type Story = StoryObj<typeof meta>;

function Demo({ trigger, ...a }: Partial<ConfirmDialogProps> & { trigger: string }) {
  const [open, setOpen] = useState(false);
  return (<><Button type="secondary" onClick={() => setOpen(true)}>{trigger}</Button><ConfirmDialog {...(a as ConfirmDialogProps)} open={open} onConfirm={() => setOpen(false)} onCancel={() => setOpen(false)} /></>);
}
export const Destructive: Story = { render: (a) => <Demo {...a} trigger="Delete items" /> };
export const WithHeaderAndCheckbox: Story = { render: (a) => <Demo {...a} trigger="Remove room" title="Remove room?" message="Items in this room move to Unassigned." confirmLabel="Remove" checkboxLabel="Don’t ask me again" /> };
export const ThreeButtons: Story = { render: (a) => <Demo {...a} trigger="Leave editor" tone="default" message="You have unsaved changes." confirmLabel="Save" cancelLabel="Discard" extraAction={{ label: 'Save as copy', onClick: () => {} }} /> };
