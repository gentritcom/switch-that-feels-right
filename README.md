# The switch that feels right

Two on/off switches that look the same. One moves like the switch on a Mac.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="switches-dark.gif">
  <img src="switches-light.gif" width="800" alt="Two orange switches turn on and off together, first at full speed, then slowed down. The copy slows to a stop. The real one goes slightly too far, then settles. Dashes underneath draw each movement.">
</picture>

First at full speed, then slowed down. Each dash is a moment of the movement. Orange is where it goes slightly too far, then settles.

In a picture they're the same switch. Press both on my [Good Design](https://gentrit.com/good-design/?from=github) page and your hand notices the difference before you can explain it. Or download this folder and open `index.html`.

## Use it

Copy `switch.css` next to your page, then add these lines:

```html
<link rel="stylesheet" href="switch.css">

<label>
  Morning alarm
  <input class="switch" type="checkbox" role="switch">
</label>
```

The switch needs no script. Two settings are yours to change:

```css
.switch {
  --switch-unit: 1.5px;    /* 1px is the size on a Mac */
  --switch-color: #0a7d4f;
}
```

Put them after `switch.css`, or yours lose.

## The movement

Size and movement were read from the switch in macOS 26. The orange is mine.

| | The real one | The copy |
|---|---|---|
| Turning on | 474.4 ms | 220 ms |
| Turning off | 459.4 ms | 220 ms |
| Wait before it moves | 6.2 ms | none |
| Goes too far by | 4.5% | nothing |
| Curve | 40 steps along a spring | `cubic-bezier(.2, 0, 0, 1)` |

The switch is 54 by 24. Its knob is 32 by 20 and travels 18.

## For everyone

- Keyboard: Tab to it, Space to flip it. The outline shows where you are.
- Screen reader: it's a real checkbox with the switch role. The label is its name, so write a good one.
- Reduced motion: no movement at all. It's simply on or off.
- Dragging: the knob doesn't follow your finger. Let go on the switch and it flips. Slide off first and nothing happens.

It also turns around for right-to-left pages and follows the colours of Windows contrast themes. If your page has a dark side, set `color-scheme` and the switch follows.

## Small print

Apple is not involved in this.

The [licence](LICENSE) lets you use it in your own work. More of what I think about these things is in [The last 20%](https://gentrit.com/notes/the-last-20-percent/?from=github).
