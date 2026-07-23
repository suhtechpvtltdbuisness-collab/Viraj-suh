# Image SEO inventory

The application now uses semantic filenames and `next/image` for the critical
images. Keep the original source assets optimized and replace them with
WebP/AVIF derivatives when the brand supplies final photography.

## Critical OpenGraph Images Needed:

### 1. cash-for-gold-lajpat-nagar.jpg
- **Size:** 1200x630px
- **Format:** JPG
- **Content:** Professional banner with "Cash for Gold Lajpat Nagar" text, gold jewelry imagery, Viraj Jewellers branding
- **Usage:** Facebook, LinkedIn OpenGraph sharing
- **Location:** `/public/images/`

### 2. cash-for-gold-payment.jpg
- **Size:** 1200x675px (Twitter preferred)
- **Format:** JPG
- **Content:** Similar to OG image but optimized for Twitter card
- **Usage:** Twitter card sharing
- **Location:** `/public/images/`

### 3. viraj-jewellers-logo.jpg
- **Size:** 512x512px
- **Format:** PNG with transparent background
- **Content:** Company logo
- **Usage:** Schema.org organization logo, favicon
- **Location:** `/public/images/`

### 4. gold-jewellery-evaluation.jpg
- **Size:** 1200x800px
- **Format:** JPG
- **Content:** Store front photo or interior of Lajpat Nagar location
- **Usage:** LocalBusiness schema image
- **Location:** `/public/images/`

The current images are operational placeholders. Before launch, confirm that
the final logo, store/location photo, Open Graph crop, and Twitter crop are
owned by the business and export responsive WebP/AVIF versions. Every rendered
image has descriptive alt text and a responsive `sizes` hint where applicable.
