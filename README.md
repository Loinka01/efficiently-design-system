# efficiently Design System

Design tokens and React components for the **efficiently** design system, synced with the Figma library
[efficiently Design System](https://www.figma.com/design/YgpJGfmvmgaCQTvgkOYha9) (v0.11.0).

| Layer | Where |
| --- | --- |
| Figma variables export | `figma/variables.json` |
| Tokens (W3C DTCG) | `tokens/*.json`: primitives, color.light / color.dark, dimension, typography, text-styles, elevation |
| Built tokens (Style Dictionary 5) | `build/css/tokens.css` (`:root`), `build/css/tokens.dark.css` (`[data-theme="dark"]`), `build/js`, `build/json` |
| Components | `src/components`: Button, Input, Select, Text area, Checkbox, Radio, Toggle, Label, Counter label, Pill, Avatar, Tooltip, Dialog, Tabs, Snackbar, Search field, Breadcrumbs, Link, Card, Skeleton, Dropdown Menu, Blankslate, Nav list, Button - Icon, Button - Toggle, Button - Group, Input Number, Stepper, Slider, Header, Sidebar, Fly-In, Data table, Confirmation Dialog, Note, Tips, Thumbnail, Wizard, Control Label, Button - Floating, Colorpicker, Scale Control, Scrollbar, Cropper Frame, Drag & Drop, Division Dropdown, Pagination, Progress Bar, Spinner |
| Docs | Storybook: https://loinka01.github.io/efficiently-design-system/ (deployed from `main`), locally `npm run storybook` |

## Use

```css
@import '@efficiently/design-system/build/css/tokens.css';
@import '@efficiently/design-system/build/css/tokens.dark.css';

.card { background: var(--eff-surface-default); color: var(--eff-text-primary); box-shadow: var(--eff-elevation-card); border-radius: var(--eff-radius-lg); }
```

Switch theme with `data-theme="dark"` on `<html>` or any container. Light/Dark map 1:1 to the modes of the Figma Color collection.

## Naming

Figma variable path → CSS variable with the `eff` prefix: `text/primary` → `--eff-text-primary`, `color/blue/500` → `--eff-color-blue-500`,
`spacing/16` → `--eff-spacing-16`, text style `Label/Large` → `--eff-text-style-label-large` (font shorthand), effect `Elevation/Card` → `--eff-elevation-card`.
Components use semantic tokens only. Exceptions are the contrast fixes marked in `field.css`, `Badge.css`, `Snackbar.css` and `DropdownMenu.css`, where the Figma token pair fails WCAG 1.4.3 (to be fixed in Figma).

## Scripts

- `npm run tokens`: Figma export → `tokens/` → `build/`
- `npm run storybook` / `npm run build-storybook`
- `npm run typecheck`

## Components ↔ Figma

| React | Figma page | Figma props |
| --- | --- | --- |
| `Button` | Components → Button - Action | Type, Size, State, Label, Left/Right icon |
| `Pagination` | Components → Pagination (Shared) | Version V1, Page Selected, Go To Page |
| `ProgressBar` | Components → Progress Bar (Shared) | Percent, State |
| `Spinner` | Components → Spinner (Shared) | Color, Angle (animation) |
| `TextField` | Components → Input | Size, State, Label, Value, Suffix, Helper, Right icon |
| `Select` | Components → Input: Select | Size, State, Label, Value, Helper |
| `Textarea` | Components → Text area | State, Label, Counter |
| `Checkbox` | Components → Checkbox & Radio Buttons | Value (Off/On/Indeterminate), State, Label |
| `Radio`, `RadioGroup` | Components → Checkbox & Radio Buttons (Shared Radio Button) | Checked, Disabled |
| `Toggle` | Components → Slide Toggle | Size, Value, State, Label |
| `StatusBadge` | Components → Label (Status badge) | Status, Style (Subtle/Filled/Dot) |
| `CountBadge` | Components → Counter label | Tone |
| `Pill` | Components → Pill | Shape, Selected, State, Check, Remove |
| `Avatar`, `AvatarGroup` | Components → Avatar | Type, Size |
| `Tooltip` | Components → Tooltip | Arrow |
| `Dialog` | Components → Dialog | Size, Subtitle, Close, Footer |
| `Tabs` | Components → Tabs | Style (Underline/Segmented), Selected, State |
| `Snackbar` | Components → Snackbar | Type, Action, Close |
| `SearchField` | Components → Input: Search (Search field) | Size, State, Style (Pill/Field) |
| `Breadcrumbs` | Components → Breadcrumbs | Type (Link/Current), State |
| `Link` | Components → Link, Link with Icon | Size, icon, external |
| `ItemCard` | Components → Card (Item card) | State, Price |
| `Skeleton` | Components → Skeleton | Shape |
| `DropdownMenu` | Components → Dropdown Menu | Menu item State, Icon |
| `EmptyState` | Components → Blankslate (Empty state) | Type, Action |
| `NavList` | Components → Nav list (Nav item) | State, Icon, Meta |
| `IconButton` | Components → Button - Icon | Type, Size, Selected, Disabled, Loading |
| `ToggleButton` | Components → Button - Toggle | Checked, Hover, Focused |
| `ButtonGroup` | Components → Button - Group (Button group item) | Position, State |
| `NumberInput` | Components → Input: Number | Size, State, Measurement |
| `Stepper` | Components → Input: Stepper | Value, min/max |
| `Slider` | Components → Input: Slider | Value, Starting Point, Disabled |
| `AppHeader`, `ProjectSubheader`, `Logo` | Components → Header | Header link State |
| `Sidebar` | Components → Sidebar | Theme, Paddings |
| `FlyIn` | Components → Fly-In (Right Fly-in) | Title, Close, Footer |
| `DataTable` | Components → Data table (Table cell) | Type, State; sort, selection |
| `ConfirmDialog` | Components → Confirmation Dialog | Header, Icon, 2nd/3rd button, Checkbox Action |
| `Note` | Components → Note | Text; tone, title |
| `Tip` | Components → Tips | Label, Value, Reset, Size, Disabled |
| `Thumbnail` | Components → Thumbnail | Type, Size |
| `Wizard` | Components → Wizard (Step, Indicator) | State, Label, Description |
| `ControlLabel` | Components → Control Label | Size, Color, Bold, Disabled, Info Icon |
| `FloatingButton` | Components → Button - Floating | Size, Hovered, Disabled |
| `ColorPicker` | Components → Colorpicker | Selected, None, Multiple, Disabled |
| `ScaleControl` | Components → Scale Control | Not set, Set (1/2″ … 1/128″) |
| `ScrollArea` | Components → Scrollbar | Size 4 / 6 / 8 |
| `Cropper` | Components → Cropper Frame | Frame, corner handles, grid |
| `Dropzone` | Components → Drag & Drop | Large / Compact × Idle, Active, Loading, Error, Preview |
| `DivisionDropdown` | Components → Division Dropdown | Plain list, Grouped |

Each component page in Figma has a spec (12 blocks: usage, anatomy, properties, states, tokens, a11y, themes, changelog).
