import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Radio, RadioGroup } from './Radio';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/Forms/Radio',
  component: RadioGroup,
  args: { label: 'Finish', children: null },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Checkbox & Radio Buttons', '158-61', 'Shared Radio Button: Checked × Disabled. Group it in RadioGroup (fieldset + legend).') } } },
} satisfies Meta<typeof RadioGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Group: Story = {
  render: (a) => {
    const [v, setV] = useState('matte');
    return (
      <RadioGroup {...a} value={v} onChange={setV}>
        <Radio value="matte" label="Matte black" />
        <Radio value="chrome" label="Polished chrome" />
        <Radio value="brass" label="Brushed brass" />
        <Radio value="nickel" label="Nickel (out of stock)" disabled />
      </RadioGroup>
    );
  },
};
export const Horizontal: Story = {
  render: (a) => {
    const [v, setV] = useState('in');
    return <RadioGroup {...a} label="Units" direction="horizontal" value={v} onChange={setV}><Radio value="in" label="Inches" /><Radio value="cm" label="Centimeters" /></RadioGroup>;
  },
};
export const DisabledGroup: Story = {
  render: (a) => <RadioGroup {...a} label="Locked" value="a" disabled><Radio value="a" label="Checked" /><Radio value="b" label="Unchecked" /></RadioGroup>,
};
