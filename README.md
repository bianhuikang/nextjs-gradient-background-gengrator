# Gradient Background Generator

A powerful Next.js application for creating stunning SVG gradient backgrounds with real-time preview and advanced color selection features.

## Features

- **Real-time Preview**: See your gradient backgrounds update instantly as you modify colors
- **Interactive Color Wheel**: Visual color selection with intuitive HSL-based color wheel
- **Dual Selection Modes**:
  - **Free Selection Mode**: Manually select any color using the interactive color wheel
  - **Recommendation Mode**: AI-powered color harmony suggestions based on color theory
- **Color Harmony Algorithms**: 
  - Complementary (互补色)
  - Analogous (相似色)
  - Triadic (三色组)
  - Split Complementary (分裂互补色)
  - Square (方形色彩)
  - Monochromatic (单色系)
  - Smart Recommendation (智能推荐)
- **Preset Templates**: Choose from professionally designed color combinations
- **API Integration**: Generate gradients programmatically via REST API
- **SVG Export**: Download your creations as high-quality SVG files
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Built-in Testing**: Comprehensive test suite for color algorithms

## Getting Started

Read the documentation at https://opennext.js.org/cloudflare.

## Develop

Run the Next.js development server:

```bash
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Testing

Run the built-in test suite to verify color algorithm functionality:

```bash
# Start the dev server first
npm run dev

# Then visit the test page
open http://localhost:3000/test
```

The test page will automatically run all tests and display results, including:
- Color space conversions (HEX ↔ RGB ↔ HSL)
- Color harmony algorithm validation
- Smart recommendation logic
- Color wheel position calculations

## Preview

Preview the application locally on the Cloudflare runtime:

```bash
npm run preview
# or
pnpm preview
```

## Deploy

Deploy the application to Cloudflare:

```bash
npm run deploy
# or
pnpm deploy
```

## Custom Domain

The deployed application is available at:

**gbg.nuclearrockstone.xyz**

Configure your DNS and Cloudflare settings accordingly (add the appropriate CNAME/A records and route the domain to your Cloudflare deployment).

## API Usage

Generate gradients programmatically using the REST API:

```
GET https://gbg.nuclearrockstone.xyz/api?colors=hex_FF0000&colors=hex_00FF00&width=800&height=600
```

### Parameters:
- `colors`: Hex colors with `hex_` prefix (e.g., `hex_FF0000` for red)
- `width`: Image width in pixels (100-2000)
- `height`: Image height in pixels (100-2000)

## Color Selection Features

### Free Selection Mode
In this mode, you can:
- Click and drag on the color wheel to select any hue and saturation
- Adjust lightness with the slider
- Add up to 8 colors manually
- Delete unwanted colors
- Randomize colors with one click

### Recommendation Mode
This mode uses color theory to suggest harmonious color combinations:

1. **Select a base color** using the color wheel
2. **Choose a harmony type** or use Smart Recommendation
3. **System automatically generates** the optimal color palette

#### Available Harmony Types:

| Type | Description | Best For |
|------|-------------|----------|
| **Complementary** | Colors opposite on the color wheel | High contrast, vibrant designs |
| **Analogous** | Adjacent colors on the wheel | Harmonious, serene designs |
| **Triadic** | Three evenly spaced colors | Balanced, colorful designs |
| **Split Complementary** | Base color + two adjacent to its complement | Strong visual contrast with less tension |
| **Square** | Four evenly spaced colors | Diverse yet balanced palettes |
| **Monochromatic** | Variations of a single hue | Elegant, minimalist designs |
| **Smart** | AI-selected based on color properties | Automatic optimal selection |

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── route.ts          # API endpoint for SVG generation
│   ├── test/
│   │   └── page.tsx          # Test page for color algorithms
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Main application page
├── components/
│   ├── ui/                   # UI components (Button, Card, Input)
│   ├── ColorWheel.tsx        # Interactive color wheel component
│   ├── LightnessSlider.tsx   # Lightness adjustment slider
│   └── ColorPicker.tsx       # Main color picker with dual modes
├── hooks/
│   └── useGradientGenerator.tsx  # Gradient generation logic
├── lib/
│   ├── services/
│   │   └── gradientGenerator.ts  # SVG generation service
│   ├── __tests__/
│   │   └── colorUtils.test.ts    # Test suite for color utilities
│   ├── colorUtils.ts         # Color space conversions & harmony algorithms
│   ├── constants.ts          # Color presets
│   └── utils.ts              # Utility functions
```

## Color Algorithm Implementation

The application implements standard color theory algorithms:

### HSL Color Space
- **Hue**: 0-360 degrees representing the color type
- **Saturation**: 0-100% representing color intensity
- **Lightness**: 0-100% representing brightness

### Harmony Calculations
All harmony types are calculated based on hue rotation in the HSL color space:

```typescript
// Complementary: 180° rotation
const complementary = (hsl.h + 180) % 360;

// Analogous: ±30° from base
const analogous1 = (hsl.h - 30 + 360) % 360;
const analogous2 = (hsl.h + 30) % 360;

// Triadic: 120° intervals
const triadic1 = (hsl.h + 120) % 360;
const triadic2 = (hsl.h + 240) % 360;
```

### Smart Recommendation Logic
The smart algorithm selects harmony type based on color properties:
- **Low saturation** (< 20%): Monochromatic
- **High saturation + High lightness** (> 80%, > 60%): Complementary
- **Very dark or very light** (< 30% or > 70% lightness): Analogous
- **Medium range**: Triadic

## Technologies Used

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: Radix UI + Custom components
- **Icons**: Lucide React
- **Deployment**: Cloudflare Pages via OpenNext

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Learn More

To learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial
- [Color Theory - Adobe](https://color.adobe.com/create/color-wheel) - understand color harmonies
- [HSL Color Space](https://en.wikipedia.org/wiki/HSL_and_HSV) - technical details on HSL

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

---

Built with ❤️ using Next.js and Tailwind CSS
