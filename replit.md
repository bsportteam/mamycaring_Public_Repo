# Landing Page Project

## Overview
This is a static HTML landing page for Bsteam/Broscorp, a data-driven application development company. The site was originally built with WordPress and has been exported as static HTML/CSS/JS files.

## Project Structure
- `landingpage/` - Contains all static website files
  - `index.html` - Main landing page
  - `404.html` - Custom 404 error page
  - `assets/` - CSS, JS, fonts, and images
  - `business-intelligence-services/` - Sub-pages for services
  - `etl-solutions/` - ETL solutions pages
  - `cases/` - Case studies page with portfolio showcase
- `server.js` - Express server to serve static files
- `package.json` - Node.js dependencies

## Technology Stack
- **Frontend**: Static HTML, CSS, JavaScript
- **Libraries**: jQuery, Fancybox, Magnific Popup
- **Server**: Node.js with Express (for development)
- **Deployment**: Static hosting

## Development
The project uses a simple Express server to serve the static files on port 5000.

### Running Locally
```bash
npm start
```

The server will start on http://0.0.0.0:5000

## Deployment
The project is configured for static deployment. The `landingpage/` directory contains all the files that will be served in production.

## Features
- Responsive landing page
- Business intelligence services information
- ETL solutions pages
- Case Studies page - Portfolio showcase with AI Assistant, Financial Analytics, Blockchain Analytics, and other project case studies
- Contact forms
- Cookie consent management (Termly)
- Analytics integration (Google Tag Manager, Facebook Pixel)
- Custom 404 Page - Displays when navigating to non-existent pages with branded design

## Available Pages
- `/` - Homepage
- `/cases/` - Case Studies page
- `/etl-solutions/` - ETL Solutions page
- `/business-intelligence-services/` - Business Intelligence Services page
- Any other URL - 404 Not Found page

## Notes
- The site includes third-party integrations (reCAPTCHA, Termly, analytics) that may show console errors in development but are handled gracefully
- Cache control headers are set to prevent caching issues during development
- Original WordPress references remain in the HTML but don't affect functionality
- All navigation links use absolute paths (e.g., `/cases/`, `/etl-solutions/`) instead of relative paths to ensure consistent navigation from any page
