import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from './Link';
import { specLine } from '../../utils/figma';

const meta = {
  title: 'Components/Link',
  component: Link,
  args: { children: 'View spec sheet', href: '#', size: 'medium', variant: 'default' },
  parameters: { a11y: { test: 'error' }, docs: { description: { component: specLine('Link', '158-80', 'Also covers Link with Icon (158-81).') } } },
} satisfies Meta<typeof Link>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Variants: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>
      <Link href="#">Default link</Link>
      <Link href="#" size="small">Small link</Link>
      <Link href="#" icon="download">Download PDF</Link>
      <Link href="#" icon="chevronRight" iconPosition="right">See all items</Link>
      <Link href="https://example.com" external>Manufacturer website</Link>
      <p style={{ margin: 0, font: 'var(--eff-text-style-body-medium)' }}>Inline text with a <Link href="#" variant="subtle">subtle link</Link> inside.</p>
    </div>
  ),
};
