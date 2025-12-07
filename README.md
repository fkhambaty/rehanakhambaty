# Rehana Khambaty Institute - Website

A beautiful, modern website for Rehana Khambaty Institute promoting Abacus and Vedic Mathematics courses.

## Features

- 🎨 Modern, responsive design with beautiful animations
- 📱 Mobile-first approach
- 📊 Complete Abacus program information (8 levels)
- 🧠 Complete Vedic Math program information (6 levels)
- 📝 Contact form with validation
- 📞 Click-to-call and WhatsApp integration
- 🔄 JSON API for mobile app integration

## Pages

1. **Home** (`index.html`) - Landing page with hero, course overview, benefits, testimonials
2. **Abacus** (`abacus.html`) - Complete 8-level Abacus program with pricing
3. **Vedic Math** (`vedic-math.html`) - Complete 6-level Vedic Math program with pricing
4. **About** (`about.html`) - Institute information, mission, vision
5. **Contact** (`contact.html`) - Contact form, FAQ, location

## File Structure

```
Website/
├── index.html              # Home page
├── abacus.html             # Abacus course page
├── vedic-math.html         # Vedic Math course page
├── about.html              # About us page
├── contact.html            # Contact page
├── css/
│   └── style.css           # Main stylesheet
├── js/
│   └── main.js             # JavaScript functionality
├── api/
│   └── courses.json        # JSON API for mobile app
├── images/                 # Image assets (add your images here)
└── README.md
```

## Running Locally

Simply open `index.html` in a web browser, or use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (npx)
npx serve .

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## Hosting

This is a static website that can be hosted on any web server or static hosting service:

- **GitHub Pages** (free)
- **Netlify** (free tier available)
- **Vercel** (free tier available)
- **AWS S3 + CloudFront**
- **Any traditional web hosting**

### Deploying to GitHub Pages

1. Create a GitHub repository
2. Push all files to the repository
3. Go to Settings → Pages
4. Select "Deploy from a branch" → main branch
5. Your site will be live at `https://username.github.io/repo-name`

### Deploying to Netlify

1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the Website folder
3. Your site will be deployed instantly

## API Endpoint

The website provides a JSON API for the mobile app:

```
GET /api/courses.json
```

This returns all course data, institute information, testimonials, and FAQs.

## Customization

### Update Content

- Edit HTML files directly to change text content
- Update `api/courses.json` for structured data (used by mobile app)

### Change Colors

Edit CSS variables in `css/style.css`:

```css
:root {
    --primary: #0d4f4f;          /* Main teal color */
    --primary-light: #1a7a7a;
    --accent: #d4a853;            /* Gold accent */
    --accent-light: #e8c584;
    /* ... more variables */
}
```

### Update Contact Information

Search and replace these placeholders:
- `+91 9004865889` - Phone number
- `rehankhambaty@gmail.com` - Email

### Add Images

1. Add images to the `images/` folder
2. Reference them in HTML: `<img src="images/your-image.jpg">`

## Course Pricing

### Abacus Program (8 Levels)

| Level | Name | Duration | Price |
|-------|------|----------|-------|
| 1 | Foundation | 3 months | ₹4,999 |
| 2 | Elementary | 3 months | ₹5,499 |
| 3 | Intermediate | 4 months | ₹5,999 |
| 4 | Pre-Advanced | 4 months | ₹6,499 |
| 5 | Advanced | 4 months | ₹6,999 |
| 6 | Expert | 4 months | ₹7,499 |
| 7 | Master | 5 months | ₹7,999 |
| 8 | Grand Master | 6 months | ₹8,999 |

### Vedic Math Program (6 Levels)

| Level | Name | Duration | Price |
|-------|------|----------|-------|
| 1 | Foundation | 2 months | ₹3,999 |
| 2 | Intermediate | 3 months | ₹4,999 |
| 3 | Advanced | 3 months | ₹5,999 |
| 4 | Expert | 4 months | ₹6,999 |
| 5 | Master | 4 months | ₹7,999 |
| 6 | Grand Master | 5 months | ₹8,999 |

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Technologies Used

- HTML5
- CSS3 (with CSS Variables, Flexbox, Grid)
- Vanilla JavaScript (ES6+)
- Google Fonts (Playfair Display, Outfit)
- Font Awesome Icons

## Performance Tips

1. Optimize images before uploading
2. Enable gzip compression on your server
3. Use a CDN for static assets
4. Enable browser caching

## Support

For questions or support:
- Email: info@rehanakhambaty.com
- Phone: +91 98765 43210

---

© 2024 Rehana Khambaty Institute. All Rights Reserved.

