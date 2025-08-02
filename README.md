# Fluid Height

Automatically transition the height of your UI when its content changes.

Just wrap your content  with `FluidHeight` - that's it

```jsx
import { FluidHeight } from 'fluid-height';

function Example() {
  return (
    <FluidHeight>
      <YourContentThatChangesSize />
    </FluidHeight>
  );
}
```

## Installation

```bash
npm install fluid-height
```


## API

### `FluidHeight` Component

Wrap the content you want to have smooth height transition with `FluidHeight`

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `React.ReactNode` | - | The content to animate |
| `transitionDurationMs` | `number` | `300` | Duration of the height transition in milliseconds |
| `transitionTimingFunction` | `string` | `"ease"` | CSS timing function for the transition |


### Basic usage

Default height transition is `300ms ease`

```tsx
<FluidHeight>
  <YourContentThatChangesSize />
</FluidHeight>
```

### Customize transition

```tsx
<FluidHeight
  transitionDurationMs={500}
  transitionTimingFunction="ease-in-out"
>
  <YourContentThatChangesSize />
</FluidHeight>
```


## Browser Support

All Modern browsers

## License

MIT © Manan Tank
