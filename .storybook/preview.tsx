import type { Preview } from '@storybook/react-vite';
import '../src/styles/global.css';

const preview: Preview = {
  globalTypes: {
    theme: { description: 'Color mode (Figma Color collection: Light / Dark)', toolbar: { title: 'Theme', icon: 'mirror', items: ['light', 'dark'], dynamicTitle: true } },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (Story, ctx) => {
      document.documentElement.dataset.theme = ctx.globals.theme;
      return <div data-theme={ctx.globals.theme} style={{ padding: 24, background: 'var(--eff-surface-default)', minHeight: '100vh', boxSizing: 'border-box', color: 'var(--eff-text-primary)' }}><Story /></div>;
    },
  ],
  parameters: { layout: 'fullscreen', controls: { expanded: true } },
};
export default preview;
