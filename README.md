# Gradient Background Generator

A powerful Next.js application for creating stunning SVG gradient backgrounds with real-time preview and customizable color palettes.

## Features

- **Real-time Preview**: See your gradient backgrounds update instantly as you modify colors
- **Color Wheel Selection**: Intuitive color wheel interface for easy color selection
- **Two Color Modes**:
  - **Free Mode**: Independently select two colors for your gradient
  - **Recommended Mode**: Choose a color and let the AI recommend complementary colors using professional color harmony algorithms
- **Color Harmony Algorithms**:
  - **Complementary**: Colors opposite each other on the color wheel
  - **Analogous**: Colors adjacent to each other on the color wheel
  - **Triadic**: Three colors evenly spaced on the color wheel
  - **Tetradic**: Four colors evenly spaced on the color wheel
  - **Monochromatic**: Variations of a single hue
- **Custom Color Palettes**: Add up to 8 colors to create unique gradients
- **Preset Templates**: Choose from professionally designed color combinations
- **API Integration**: Generate gradients programmatically via REST API
- **SVG Export**: Download your creations as high-quality SVG files
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Getting Started

Read the documentation at https://opennext.js.org/cloudflare.

## Develop

Run the Next.js development server:

```bash
npm run dev
# or similar package manager command
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Preview

Preview the application locally on the Cloudflare runtime:

```bash
npm run preview
# or similar package manager command
```

## Deploy

Deploy the application to Cloudflare:

```bash
npm run deploy
# or similar package manager command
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

## Testing

To test the color harmony algorithms and color utilities:

```bash
npx tsx test-color-utils.ts
```

This will run comprehensive tests for all color conversion functions and color harmony algorithms.

## Using the Color Selector

### Free Mode
1. Select "Free Mode"
2. Drag the two color indicators on the color wheel to select your desired colors
3. Alternatively, use the color pickers or enter hex codes directly

### Recommended Mode
1. Select "Recommended Mode"
2. Choose a color harmony algorithm from the options:
   - **Complementary**: High contrast colors
   - **Analogous**: Harmonious adjacent colors
   - **Triadic**: Vibrant three-color combinations
   - **Tetradic**: Rich four-color palettes
   - **Monochromatic**: Subtle single-hue variations
3. Select your primary color - the second color will be automatically recommended
4. Fine-tune the primary color to see different recommendations

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!
