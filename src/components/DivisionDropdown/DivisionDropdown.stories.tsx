import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { DivisionDropdown, type DivisionGroup } from './DivisionDropdown';
import { specLine } from '../../utils/figma';

const appliances: DivisionGroup[] = [{ items: [
  ['AC', 'AC Accessory'], ['CM', 'Coffee Maker'], ['CS', 'Cooking Surface'], ['DW', 'Dishwasher'], ['FP', 'Fireplace'], ['HTR', 'Heaters'],
  ['HT', 'Hot Tub'], ['LN', 'Laundry'], ['MW', 'Microwave'], ['OT', 'Other'], ['OKU', 'Outdoor Kitchen Unit'], ['OV', 'Ovens'],
  ['PT', 'Part'], ['RF', 'Refrigeration'], ['VN', 'Ventilation'], ['WD', 'Warming Drawer'], ['WP', 'Wine Preservation'],
].map(([code, name]) => ({ code, name })) }];
const doors: DivisionGroup[] = [
  { label: 'Door Hardware', items: [['AC', 'Accessories'], ['BR', 'Barn'], ['DB', 'Deadbolt'], ['ES', 'Entry Set'], ['GT', 'Gate'], ['HN', 'Hinge'], ['KN', 'Knobs'], ['LS', 'Lift and Slide'], ['MP', 'Multipoint']].map(([code, name]) => ({ code, name })) },
  { label: 'Door', items: [['BF', 'Bi-Fold'], ['DFD', 'Double Folding Door'], ['DSD', 'Double Swing Door'], ['EX', 'Exterior'], ['FD', 'Folding Door'], ['IN', 'Interior'], ['PD', 'Pivot Door'], ['PCD', 'Pocket Door'], ['SD', 'Shower Door'], ['SLD', 'Sliding Door'], ['SWD', 'Swinging Door']].map(([code, name]) => ({ code, name })) },
];

const meta = {
  title: 'Components/DivisionDropdown',
  component: DivisionDropdown,
  args: { label: 'Appliance type', groups: appliances, onChange: () => {} },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Division Dropdown', '158-66', 'Select-only combobox for item types within a division, with optional groups. Supports arrows, Home/End and typeahead.') } } },
} satisfies Meta<typeof DivisionDropdown>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const [v, setV] = useState<string | undefined>('DW');
    return <div style={{ width: 280 }}><DivisionDropdown {...args} value={v} onChange={setV} /></div>;
  },
};
export const Grouped: Story = {
  args: { label: 'Door type', groups: doors },
  render: (args) => {
    const [v, setV] = useState<string | undefined>();
    return <div style={{ width: 280 }}><DivisionDropdown {...args} value={v} onChange={setV} /></div>;
  },
};
