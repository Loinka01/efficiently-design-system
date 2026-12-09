import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar, AvatarGroup } from './Avatar';
import { specLine } from '../../utils/figma';

const photo = `data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7aa7ff"/><stop offset="1" stop-color="#2f5bd3"/></linearGradient></defs><rect width="40" height="40" fill="url(#g)"/><circle cx="20" cy="16" r="7" fill="#fff" opacity=".85"/><ellipse cx="20" cy="36" rx="13" ry="9" fill="#fff" opacity=".85"/></svg>')}`;
const meta = {
  title: 'Components/Avatar',
  component: Avatar,
  args: { name: 'Alex Kim', size: 'medium', type: 'initials' },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Avatar', '158-92111', 'Type: Initials, Image, Count, External × Size: Small 24, Medium 32, Large 40.') } } },
} satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const TypesAndSizes: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, max-content)', gap: 16, alignItems: 'center' }}>
      {(['small', 'medium', 'large'] as const).map((s) => [
        <Avatar key={s + 1} size={s} name="Alex Kim" />,
        <Avatar key={s + 2} size={s} name="Alex Kim" src={photo} />,
        <Avatar key={s + 3} size={s} type="count" count={5} />,
        <Avatar key={s + 4} size={s} type="external" name="Mark Lee" />,
      ])}
    </div>
  ),
};
export const Group: Story = {
  render: () => (
    <AvatarGroup max={3}>
      {[<Avatar key="1" name="Alex Kim" />, <Avatar key="2" name="Sam Ortiz" src={photo} />, <Avatar key="3" name="Mark Lee" type="external" />, <Avatar key="4" name="Ann Bell" />, <Avatar key="5" name="Tom Fry" />]}
    </AvatarGroup>
  ),
};
