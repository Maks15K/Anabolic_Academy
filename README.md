# Anabolic Academy

A modern, educational website about anabolic steroids, their uses, risks, comparisons and buy options. This project is designed for informational purposes and features a clean, responsive design with dynamic product listings and interactive features, with buy opportunities.

## Features
- **Home Page:** Introduction to Anabolic Academy and steroid education.
- **Steroid Library:** Dynamically generated product cards for various steroids, with details and buying options.
- **Product Details:** Dedicated buying page for each product, including large images, descriptions, quantity selection, and suggestions for other products.
- **FAQ Section:** Accordion-style frequently asked questions for easy navigation.
- **Contact Information:** Professional footer with email, phone, and social media links.
- **Responsive Design:** Works well on desktop and mobile devices.

## Technologies Used
- HTML5
- CSS3 (with custom styles in `styles.css` and `styles1.css`)
- JavaScript (dynamic rendering and interactivity)

## How It Works
- Product cards are generated dynamically in `steroids.html` using JavaScript classes (`Product`, `Catalog`).
- Clicking "Buy Now" opens a dedicated `buy.html` page for the selected product, showing details and purchase options.
- The FAQ section uses an accordion for better UX, powered by JavaScript.
- All pages share a consistent, modern look and feel.

## Setup
1. Clone or download the project files.
2. Place all files in a single directory (see structure below).
3. Open `index.html` in your browser to start exploring.

### Project Structure
```
index.html
steroids.html
buy.html
script.js
styles.css
styles1.css
images/
    logo.jpg
    cbum.jpeg
    dianabol.jpg
    healthprob.jpg
    trenbalon.png
    winstrol.jpg
    togy.jpg
    metan.jpg
    testo.jpg
    nadralon.jpg
```

## Customization
- Add or edit products in `script.js` and `buy.html` as needed.
- Update images in the `images/` folder for new products.
- Adjust styles in `styles.css` and `styles1.css` for branding.

## Contact
For questions or suggestions, reach out via email or social media links in the footer.
