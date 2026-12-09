import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dialog, type DialogProps } from './Dialog';
import { Button } from '../Button/Button';
import { TextField } from '../TextField/TextField';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/Dialog',
  component: Dialog,
  args: { open: false, onClose: () => {}, title: 'Dialog title', subtitle: 'Supporting subtitle', size: 'medium', showClose: true, children: null },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Dialog', '158-65', 'Size: Small 400, Medium 560, Large 720; Subtitle, Close, Footer. Native <dialog>: focus trap, Escape, scrim.') } } },
} satisfies Meta<typeof Dialog>;
export default meta;
type Story = StoryObj<typeof meta>;

function Demo(a: Partial<DialogProps> & { trigger: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>{a.trigger}</Button>
      <Dialog {...(a as DialogProps)} open={open} onClose={() => setOpen(false)}
        footer={<><Button type="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={() => setOpen(false)}>Save</Button></>}>
        {a.children}
      </Dialog>
    </>
  );
}

export const Playground: Story = { render: (a) => <Demo {...a} trigger="Open dialog">Dialog content goes here. Swap this slot for your own content.</Demo> };
export const Sizes: Story = {
  render: (a) => (
    <div style={{ display: 'flex', gap: 12 }}>
      {(['small', 'medium', 'large'] as const).map((s) => <Demo key={s} {...a} size={s} title={`${s[0]!.toUpperCase()}${s.slice(1)} dialog`} trigger={`Open ${s}`}>Width follows the Figma Size variant.</Demo>)}
    </div>
  ),
};
export const WithForm: Story = {
  render: (a) => (
    <Demo {...a} title="Rename room" subtitle="The new name is shown on every plan sheet." trigger="Rename room">
      <TextField label="Room name" size="large" defaultValue="Kitchen" fullWidth />
    </Demo>
  ),
};
