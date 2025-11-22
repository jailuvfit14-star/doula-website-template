# Soft Womb Doula Care - Website Template

A beautiful, fully responsive website template designed for doula businesses. Built with vanilla HTML, CSS, and JavaScript—no frameworks, no build tools, just clean and easy-to-customize code.

## ✨ Features

- **4 Complete Pages**: Home, Services, About, Contact
- **Mobile-First Responsive Design**: Looks great on all devices
- **Accessible**: Semantic HTML, good contrast, clear focus states
- **Easy to Customize**: CSS variables for colors and fonts, well-commented code
- **Interactive Elements**: Mobile navigation, FAQ accordion, form validation
- **Soft & Ethereal Aesthetic**: Perfect for womb-centered, healing-focused brands

## 🛠️ Tech Stack

- **HTML5**: Semantic, accessible markup
- **CSS3**: Modern, mobile-first styling with CSS Grid and Flexbox
- **Vanilla JavaScript**: No dependencies, no framework bloat

## 📂 File Structure

```
doula-website-template/
├── index.html           # Home page
├── services.html        # Services & packages page
├── about.html           # About the doula page
├── contact.html         # Contact form page
├── styles/
│   └── style.css        # Global stylesheet
├── scripts/
│   └── main.js          # Interactive behaviors
├── assets/
│   └── images/          # Placeholder for your images
└── README.md            # This file
```

## 🚀 How to Use

### 1. Preview the Site

Simply open `index.html` in your web browser to see the template in action.

### 2. Deploy Online

You can deploy this site for free using:

- **GitHub Pages**: Push to GitHub and enable Pages in settings
- **Netlify**: Drag and drop the folder to deploy
- **Vercel**: Connect your repo for automatic deployment
- **Any web hosting**: Upload files via FTP to your host

## 🎨 Customization Guide

### Change Colors

Open `styles/style.css` and edit the CSS variables at the top of the file:

```css
:root {
  --color-primary: #F4C7B8;        /* Main brand color */
  --color-secondary: #E8BCB2;      /* Secondary color */
  --color-accent: #F5D5C8;         /* Accent color */
  --color-background: #FFFCFA;     /* Page background */
  --color-text: #4A3F3F;           /* Main text color */
  --color-text-light: #7A6F6F;     /* Lighter text */
}
```

Change these hex codes to match your brand!

### Change Fonts

#### Option 1: Use Different Google Fonts

1. Go to [Google Fonts](https://fonts.google.com)
2. Select your fonts
3. Copy the `<link>` tag and replace the one in the `<head>` of each HTML file
4. Update the CSS variables in `styles/style.css`:

```css
:root {
  --font-heading: 'YourHeadingFont', serif;
  --font-body: 'YourBodyFont', sans-serif;
}
```

#### Option 2: Use System Fonts (Faster Load)

Remove the Google Fonts link and update the CSS variables to use system fonts:

```css
:root {
  --font-heading: Georgia, serif;
  --font-body: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}
```

### Change Content

#### Update Business Name

Search for "Soft Womb Doula Care" across all `.html` files and replace with your business name.

#### Update Pages

Each HTML page is clearly structured with comments. Edit the text inside the HTML tags:

```html
<h1>Sacred support for your womb, your birth, your becoming</h1>
<!-- Change the text between <h1> and </h1> -->
```

#### Update Services & Packages

In `services.html`, find the package cards and edit:

```html
<h3>Roots Package</h3>
<p>Your description here</p>
<ul>
  <li>Your service item here</li>
</ul>
```

#### Update FAQ

In `services.html`, find the FAQ section and edit the questions and answers:

```html
<button class="faq-question">
  Your question here?
</button>
<div class="faq-answer">
  <p>Your answer here.</p>
</div>
```

### Add Images

1. **Add your images** to the `assets/images/` folder
2. **Update image references** in the HTML:

```html
<!-- Example: Replace placeholder with your image -->
<img src="assets/images/profile.jpg" alt="Your name">
```

**Recommended image names** referenced in the template:
- `profile.jpg` - Your portrait photo (About page)
- `birth-support.jpg` - Birth support imagery
- `postpartum-care.jpg` - Postpartum care imagery
- `womb-circles.jpg` - Virtual circles imagery

**Image size recommendations**:
- Profile photo: 500px × 500px (square)
- Service images: 800px × 600px (landscape)

### Update Contact Information

In `contact.html`, update the email address:

```html
<a href="mailto:hello@softwombdoulacare.com">
  hello@softwombdoulacare.com
</a>
```

Replace with your actual email.

Also update the service area and contact details in the sidebar.

### Adjust Spacing

All spacing uses CSS variables. Edit these in `styles/style.css`:

```css
:root {
  --spacing-xs: 0.5rem;    /* 8px */
  --spacing-sm: 1rem;      /* 16px */
  --spacing-md: 2rem;      /* 32px */
  --spacing-lg: 3rem;      /* 48px */
  --spacing-xl: 4rem;      /* 64px */
  --spacing-2xl: 6rem;     /* 96px */
}
```

## 🎯 Page-Specific Notes

### Home Page (index.html)

- **Hero section**: Update headline and subtext
- **Service cards**: Edit the 3 cards under "What I Offer"
- **Testimonials**: Replace with your own client quotes
- **CTA button**: Links to contact page

### Services Page (services.html)

- **Packages**: Edit the 3 package cards (Roots, Bloom, Nest)
- **Add-ons**: Update the 4 add-on service cards
- **FAQ**: Edit questions and answers (accordion functionality is automatic)

### About Page (about.html)

- **Story**: Replace with your personal journey
- **Values**: Edit the 4 value/pillar cards
- **Credentials**: Update certifications and training

### Contact Page (contact.html)

- **Form fields**: Already set up with validation
- **Support info**: Update service area, response time, etc.
- **Email**: Replace with your actual email address

## 📱 Mobile Navigation

The mobile hamburger menu is fully functional and will automatically show on screens smaller than 768px.

## ✅ Form Validation

The contact form includes front-end validation:

- Required fields are marked with *
- Email format is validated
- Success message appears on submit (no backend required)

**To connect to a real form backend**, you can:

1. Use [Formspree](https://formspree.io) (free tier available)
2. Use [Netlify Forms](https://www.netlify.com/products/forms/) (if hosted on Netlify)
3. Add your own backend API endpoint

## ♿ Accessibility Features

- Semantic HTML5 elements
- ARIA labels on interactive elements
- Skip-to-main-content link for keyboard users
- Good color contrast ratios
- Focus states on all interactive elements

## 📝 Customization Checklist

- [ ] Update business name across all pages
- [ ] Change colors in CSS variables
- [ ] Update fonts (if desired)
- [ ] Replace all placeholder text with your content
- [ ] Add your images to `assets/images/`
- [ ] Update image sources in HTML
- [ ] Edit services and packages
- [ ] Update FAQ questions and answers
- [ ] Replace email address
- [ ] Update service area and contact info
- [ ] Add testimonials from real clients
- [ ] Update credentials and training
- [ ] Test all links
- [ ] Test on mobile devices

## 🐛 Troubleshooting

**Navigation not working?**
- Make sure `scripts/main.js` is linked in all HTML files
- Check browser console for errors

**Styles not loading?**
- Verify `styles/style.css` path is correct
- Check that the file exists

**Images not showing?**
- Confirm images are in `assets/images/` folder
- Check image file names match HTML references
- Ensure file extensions are correct (.jpg, .png, etc.)

## 💡 Tips for Success

1. **Keep it simple**: Don't over-customize initially—start with colors and content
2. **Test on mobile**: Most visitors will view on phones
3. **Use high-quality images**: Invest in professional photos if possible
4. **Update regularly**: Keep testimonials and credentials current
5. **Make it yours**: This template is a starting point—personalize it!

## 📄 License

This template is sold for commercial use. You may:
- Use it for your own doula business
- Customize it as much as you like
- Deploy it to your own domain

You may not:
- Resell this template as-is or modified
- Redistribute the code publicly

## 💌 Support

If you have questions about customization, please refer to this README first. For technical support, contact the template seller.

---

**Built with love for birth workers doing sacred work.** 🌸

May this template serve you as you serve birthing families.