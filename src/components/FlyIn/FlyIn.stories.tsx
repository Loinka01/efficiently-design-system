import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { FlyIn } from './FlyIn';
import { Button } from '../Button/Button';
import { TextField } from '../TextField/TextField';
import { Textarea } from '../Textarea/Textarea';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/Fly-In',
  component: FlyIn,
  args: { open: false, onClose: () => {}, title: 'Item settings', children: null },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Fly-In', '158-71', 'Right fly-in: Title, Close, Footer. Native <dialog>: focus trap, Escape, scrim.') } } },
} satisfies Meta<typeof FlyIn>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (a) => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open item settings</Button>
        <FlyIn {...a} open={open} onClose={() => setOpen(false)}
          footer={<><Button type="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={() => setOpen(false)}>Save</Button></>}>
          <div style={{ display: 'grid', gap: 16 }}>
            <TextField label="Item name" size="large" defaultValue="Robe hook, matte black" fullWidth />
            <TextField label="SKU" size="large" defaultValue="K-97625" fullWidth />
            <Textarea label="Installer note" defaultValue="" placeholder="Height, alignment, blocking" />
          </div>
        </FlyIn>
      </>
    );
  },
};
