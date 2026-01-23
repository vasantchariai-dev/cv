# Contributing to vchari.uk

This guide helps you maintain and update the website.

## Making Quick Updates

### Updating "Currently" Section

The easiest way to keep the site fresh is to update what you're currently thinking about.

1. Open `data/currently.json`
2. Edit the items array:
   ```json
   {
     "items": [
       "Your new interest #1",
       "Your new interest #2",
       "Your new interest #3"
     ],
     "lastUpdated": "2026-01-23"
   }
   ```
3. Update the `lastUpdated` date
4. Commit and push

### Adding New Writing

1. Open `index.html`
2. Find the "Writing" section (around line 130)
3. Add a new list item:
   ```html
   <li><a href="https://your-article-url.com" target="_blank" rel="noopener noreferrer">Article Title</a> <span class="year">(2026)</span></li>
   ```

### Adding New Career Highlights

1. Open `index.html`
2. Find the "Career highlights" section
3. Add a new list item with optional links:
   ```html
   <li>Your new achievement or role</li>
   ```

### Updating Career Stations (Train Animation)

1. Open `index.html`
2. Find the `.stations` div (around line 40)
3. Add or modify station divs:
   ```html
   <div class="station" data-year="2026" style="top: 95%;">New Role</div>
   ```
   - Adjust `top` percentage (0-100%) to position along the track
   - Earlier positions = higher percentage

## Making Design Changes

### Changing Colors

Edit `styles/main.css` at the top:

```css
:root {
  --navy: #1a2744;      /* Headers, text, accents */
  --rust: #d35400;      /* Links, highlights, train */
  --cream: #f5f2eb;     /* Background */
  --sky: #5dade2;       /* Accent color */
  --text: #2c3e50;      /* Body text */
}
```

Dark mode colors are defined under `[data-theme="dark"]`.

### Changing Fonts

1. Replace the Google Fonts link in `index.html` (in the `<head>`)
2. Update the CSS variable in `styles/main.css`:
   ```css
   --font-base: 'Your New Font', sans-serif;
   ```

### Adjusting Spacing

Edit spacing variables in `styles/main.css`:

```css
:root {
  --spacing-xs: 0.5rem;
  --spacing-sm: 1rem;
  --spacing-md: 2rem;
  --spacing-lg: 4rem;
  --spacing-xl: 6rem;
}
```

## Adding New Features

### Adding a New Section

1. In `index.html`, add a new section after an existing one:
   ```html
   <section class="section your-section-name">
     <h2>Section Title</h2>
     <p>Your content here</p>
   </section>
   ```

2. The CSS will automatically style it with the railway aesthetic

### Adding the Train Whistle Sound

1. Find or create a train whistle sound (1-2 seconds, MP3 format)
2. Save it as `assets/sounds/whistle.mp3`
3. The easter egg will automatically work

See `assets/sounds/README.md` for sound resources.

### Adding Images

For profile photos or illustrations:

1. Add image to `assets/images/`
2. Reference in HTML:
   ```html
   <img src="assets/images/your-image.jpg" alt="Description" />
   ```
3. Optimize images first:
   - Use WebP format if possible
   - Compress with TinyPNG or similar
   - Add appropriate width/height attributes

## Testing Changes

### Before Committing

1. **Visual check**: Open `index.html` in multiple browsers
2. **Mobile check**: Test responsive design (Chrome DevTools)
3. **Accessibility**: Tab through the page with keyboard
4. **Dark mode**: Toggle the railway signal, check both themes
5. **Performance**: Run Lighthouse in Chrome DevTools

### Accessibility Checklist

- [ ] All images have alt text
- [ ] Headings are in correct order (h1 → h2 → h3)
- [ ] Links have descriptive text
- [ ] Color contrast is sufficient (4.5:1 minimum)
- [ ] Site works with keyboard only
- [ ] Site works without JavaScript

## Deployment

### GitHub Pages

After committing changes:

```bash
git add .
git commit -m "Description of changes"
git push origin main
```

GitHub Pages will automatically deploy.

### Netlify / Vercel

These platforms auto-deploy when you push to the main branch.

### Manual Deployment

Upload these files to your hosting:
- `index.html`
- `styles/`
- `scripts/`
- `assets/`
- `data/`
- `robots.txt`
- `sitemap.xml`

## Performance Tips

1. **Optimize images**: Use WebP, compress files
2. **Minimize HTTP requests**: Keep external resources minimal
3. **Lazy load**: For future images, add `loading="lazy"`
4. **Cache static assets**: Configure in your hosting platform

## Updating Dependencies

This site intentionally has minimal dependencies:
- Google Fonts (DM Sans) - loaded from CDN
- No JavaScript frameworks
- No build tools

To change fonts or remove Google Fonts:
1. Remove the `<link>` tag in `index.html`
2. Use system fonts in CSS or self-host fonts

## Troubleshooting

### "Currently" section is empty
- Check `data/currently.json` exists
- Check JSON syntax is valid
- Check browser console for errors

### Train animation not working
- Check browser console for JavaScript errors
- Ensure user hasn't enabled "reduce motion" in OS settings
- Try different browser

### Dark mode not persisting
- Check browser localStorage is enabled
- Check for JavaScript errors in console

### Layout issues on mobile
- Clear browser cache
- Check responsive breakpoints in CSS
- Test in Chrome DevTools device mode

## Getting Help

1. Check the browser console for errors
2. Validate HTML: https://validator.w3.org/
3. Validate CSS: https://jigsaw.w3.org/css-validator/
4. Test accessibility: https://wave.webaim.org/

## Best Practices

- **Commit often** with clear messages
- **Test locally** before pushing
- **Keep it simple** - don't over-engineer
- **Maintain the aesthetic** - bold, geometric, minimal
- **Update the sitemap** when adding new sections
- **Check mobile** - most visitors will be on phones

## File Size Guidelines

- Keep total page size under 500KB
- Individual images: under 200KB
- Sound file (whistle): under 100KB
- Aim for sub-2-second load time on 3G

## Future Enhancements

Consider adding:
- Blog/writing section with RSS feed
- Structured data (JSON-LD) for better SEO
- Progressive Web App (PWA) features
- Contact form integration
- Analytics (privacy-respecting)

Remember: Keep the site fast, accessible, and true to the Scandinavian railway poster aesthetic.
