# StampFans Substack Onboarding System

A complete web application for onboarding Substack writers to the StampFans physical mail subscription platform.

## Features

### 1. Landing Page
- Value proposition and revenue calculator
- Shows potential earnings based on subscriber count
- Testimonials and pricing transparency
- Clear call-to-action

### 2. Onboarding Form
- Collects creator information
- Fetches and previews Substack content
- Configures format preferences (postcard, letter, zine)
- Sets pricing tier

### 3. Content Preview
- Shows how Substack posts will look as physical mail
- Interactive format switcher
- Accurate dimensions for each format type
- Explains the monthly workflow

### 4. Creator Dashboard
- Overview with key metrics (subscribers, revenue, conversion rate)
- Subscriber management and growth tracking
- Content upload interface
- Settings and payment configuration

## Getting Started

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

This will start the development server at `http://localhost:3000`

### Build for Production
```bash
npm run build
```

The built files will be in the `dist` directory, ready to deploy.

### Preview Production Build
```bash
npm run preview
```

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool and dev server
- **CSS** - Vanilla CSS for styling (no dependencies)

## Integration Options

### Option 1: Standalone Hosting
Deploy the built files to any static hosting service (Netlify, Vercel, etc.)

### Option 2: Embed in Softr
1. Build the project (`npm run build`)
2. Host the built files on a CDN
3. Embed using an iframe in your Softr site:
```html
<iframe src="https://your-cdn.com/onboarding" width="100%" height="800px"></iframe>
```

### Option 3: Integration with Existing Backend
Connect the form submission in `OnboardingForm.jsx` to your existing API:

```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  
  // Add your API call here
  const response = await fetch('https://api.stampfans.com/creators/onboard', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  });
  
  // Continue with existing flow
  onComplete({...formData, substackPreview});
};
```

## Customization

### Colors
The main brand colors can be changed in the CSS files:
- Primary gradient: `#667eea` to `#764ba2`
- Change these values throughout the component CSS files

### Calculator Defaults
Edit `/src/components/LandingPage.jsx`:
- `conversionRate`: Default 5% conversion rate
- `creatorCut`: Default 70% revenue share

### Mock Data
The Substack fetch simulation in `OnboardingForm.jsx` uses mock data. Replace the `setTimeout` with an actual API call to Substack's RSS or API.

## Project Structure

```
src/
├── components/
│   ├── LandingPage.jsx       # Marketing page with calculator
│   ├── LandingPage.css
│   ├── OnboardingForm.jsx     # Creator info collection
│   ├── OnboardingForm.css
│   ├── ContentPreview.jsx     # Mail format preview
│   ├── ContentPreview.css
│   ├── Dashboard.jsx          # Creator management interface
│   └── Dashboard.css
├── App.jsx                    # Main app with routing logic
├── App.css
├── main.jsx                   # React entry point
└── index.css                  # Global styles
```

## Next Steps

1. **Connect to Real Data**: Replace mock Substack data with actual API calls
2. **Add Authentication**: Implement user login/signup
3. **Payment Integration**: Connect Stripe for creator payouts
4. **Backend API**: Build endpoints for:
   - Creator registration
   - Subscriber management
   - Content upload and storage
   - Mailing list generation
5. **PDF Upload**: Implement the PDF upload widget you've been working on
6. **Email Integration**: Send welcome emails and notifications

## License

Proprietary - StampFans.com
