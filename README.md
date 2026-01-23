# vchari.uk

Personal profile website for Vasant Chari - an innovation, delivery and strategy leader.

Built with AI assistance as an experiment in using technology to create distinctive, human-centered design.

## Design Philosophy

This site draws inspiration from **Scandinavian railway posters** of the 1950s-70s, featuring:

- Bold, limited colour palette (navy, rust, cream, sky blue)
- Strong geometric shapes and clean lines
- Confident sans-serif typography (DM Sans)
- Stylised train illustrations
- Plenty of white space
- Flat design aesthetic

## Features

### Interactive Elements

1. **Scroll-triggered train animation** - A geometric train travels down the page as you scroll, stopping at career milestone "stations"
2. **Dark/light mode toggle** - Styled as a railway signal that switches between day and night modes
3. **Train whistle easter egg** - Click the train for a delightful surprise (with cooldown)
4. **Auto-updating timestamp** - Shows when the site was last updated
5. **Easy content updates** - The "Currently" section loads from a JSON file for quick updates

### Accessibility

- Semantic HTML5 structure
- ARIA labels where appropriate
- Keyboard navigation support (Ctrl/Cmd + D toggles theme)
- Respects `prefers-reduced-motion` for animations
- High contrast mode support
- Focus indicators for keyboard navigation
- Proper heading hierarchy

### Performance

- Static HTML/CSS/JS - no framework overhead
- Minimal dependencies (only Google Fonts)
- Optimized for fast loading
- Progressive enhancement approach
- Mobile-first responsive design

## Project Structure

```
/
├── index.html              # Main HTML file
├── styles/
│   └── main.css           # All styles with CSS custom properties
├── scripts/
│   └── main.js            # Interactive features
├── assets/
│   ├── images/            # (Currently using inline SVG)
│   └── sounds/            # Train whistle sound file
│       └── README.md      # Instructions for adding audio
├── data/
│   └── currently.json     # Easy-to-update "currently" section
└── README.md              # This file
```

## Quick Start

### Local Development

1. Clone the repository
2. Open `index.html` in a browser
3. That's it! No build process needed.

For a local server (recommended):

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000`

### Updating Content

#### Currently Section

Edit `data/currently.json`:

```json
{
  "items": [
    "Your first item",
    "Your second item",
    "Your third item"
  ],
  "lastUpdated": "2026-01-23"
}
```

#### Other Content

Edit the HTML directly in `index.html`. The semantic structure makes it easy to find and update sections.

## Deployment

### GitHub Pages

1. Push your code to GitHub
2. Go to Settings → Pages
3. Select your branch (usually `main`)
4. Save and wait a few minutes
5. Your site will be live at `https://yourusername.github.io/repository-name/`

### Netlify

1. Push your code to GitHub/GitLab/Bitbucket
2. Connect your repository to Netlify
3. Build settings:
   - Build command: (leave empty)
   - Publish directory: `/`
4. Deploy!

Or use Netlify Drop:
- Drag and drop the entire folder to [app.netlify.com/drop](https://app.netlify.com/drop)

### Vercel

1. Push your code to GitHub/GitLab/Bitbucket
2. Import your repository to Vercel
3. Build settings:
   - Framework Preset: Other
   - Build command: (leave empty)
   - Output directory: `./`
4. Deploy!

### Custom Domain

After deploying to Netlify/Vercel/GitHub Pages:

1. Add your custom domain in the platform settings
2. Update your DNS records:
   - For root domain: Add A record or ALIAS
   - For subdomain: Add CNAME record
3. Enable HTTPS (usually automatic)

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Graceful degradation for older browsers
- Works without JavaScript (progressive enhancement)

## Performance Targets

- Lighthouse Performance: 100
- First Contentful Paint: < 1s
- Largest Contentful Paint: < 2.5s
- Total Blocking Time: < 200ms

## Customization

### Colors

Edit CSS custom properties in `styles/main.css`:

```css
:root {
  --navy: #1a2744;
  --rust: #d35400;
  --cream: #f5f2eb;
  --sky: #5dade2;
  --text: #2c3e50;
}
```

### Typography

Change the font family by updating the Google Fonts link in `index.html` and the CSS variable:

```css
:root {
  --font-base: 'Your Font', sans-serif;
}
```

### Train Stations

Edit the station positions and labels in `index.html`:

```html
<div class="station" data-year="2021" style="top: 70%;">Your Label</div>
```

## Optional Enhancements

### Train Whistle Sound

Add a `whistle.mp3` file to `assets/sounds/` for the audio easter egg. See `assets/sounds/README.md` for details.

### Analytics

Add your analytics code before the closing `</body>` tag in `index.html`.

### Contact Form

Consider integrating:
- [Formspree](https://formspree.io/)
- [Netlify Forms](https://www.netlify.com/products/forms/)
- [Getform](https://getform.io/)

## License

This website was built for Vasant Chari. Feel free to use the code structure and design patterns for your own projects, but please replace the personal content.

## Credits

- Built with AI assistance (Claude)
- Inspired by mid-century Scandinavian railway posters
- Font: [DM Sans](https://fonts.google.com/specimen/DM+Sans) by Colophon Foundry

## Questions?

For issues or questions about the code, please open an issue on GitHub.
