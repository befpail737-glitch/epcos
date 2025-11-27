# EPCOS Distributor Website - Technical Specifications

## Framework and Deployment

### Frontend Framework
- **Technology Stack**: HTML5 + CSS3 (with Flexbox/Grid)
- **Responsive Design**: Mobile-first approach with media queries
- **Performance**: Optimized for fast loading times (< 3 seconds globally)
- **Cross-browser Compatibility**: Chrome, Firefox, Safari, Edge

### Deployment Platform
- **Platform**: Cloudflare Pages
- **Domain**: epcos.elec-distributor.com
- **SSL Certificate**: Let's Encrypt via Cloudflare
- **CDN**: Cloudflare's global content delivery network
- **Build Configuration**: Static site deployment with gzip compression

## SEO and Metadata Optimization

### URL Structure
- **Static URLs**: Clean, descriptive URLs without query parameters
- **Hierarchy**: Logical URL structure reflecting site architecture
- **Example**: `/products/aluminum-electrolytic-capacitors/series-B43504`

### Meta Tags
- **Title Tag**: EPCOS代理商_TDK爱普科斯授权一级代理_力通电子_现货供应
- **Meta Description**: 力通是 EPCOS (TDK-Electronics) 官方授权一级代理商，供应 EPCOS 铝电解电容、薄膜电容、电感、铁氧体磁芯、压敏电阻、NTC/PTC 热敏电阻等全系列被动元件。提供原装正品、技术支持和优势价格，欢迎咨询。
- **Meta Keywords**: EPCOS代理, EPCOS代理商, 爱普科斯代理, TDK-EPCOS代理
- **Open Graph Tags**: Proper social media sharing tags
- **Twitter Cards**: Optimized for Twitter sharing

### Breadcrumb Navigation
- **Implementation**: Structured navigation showing path from homepage
- **Schema**: BreadcrumbList JSON-LD markup
- **Placement**: Below header on all internal pages

### Sitemap
- **Format**: XML sitemap (sitemap.xml)
- **Content**: All product pages, articles, and solution pages
- **Update Frequency**: Automated generation with new content
- **Submission**: Google Search Console and Bing Webmaster Tools

## Page Structure and Content Requirements

### Homepage Structure
1. **Hero Banner**
   - Emphasis on "TDK-EPCOS 全球领先的被动元件合作伙伴"
   - Industrial quality visuals
   - Primary CTA: "获取技术咨询"

2. **Core Advantages Section**
   - German factory channel
   - Extensive inventory
   - High-voltage, high-power capacitor technical support

3. **Core Product Areas**
   - Capacitors (Aluminum, Film)
   - Inductors & Magnetic Components
   - Protection Devices
   - Sensors

4. **Solutions & Applications**
   - Industrial Drives
   - Renewable Energy
   - Automotive Electronics

5. **Latest News**
   - Company updates
   - EPCOS product releases

6. **Final CTA**
   - Quote request
   - Sample request

### Product Center Requirements
- **Category Pages**: Individual pages for each product category
- **Parameter Tables**: Filterable tables with model numbers, specifications
- **Schema Markup**: JSON-LD Product schema for each component
- **Descriptive Content**: 200-300 words per category
- **FAQ Modules**: 3-5 technical questions per category
- **CTA Elements**: Download spec sheets, request samples, inventory check, technical consultation

### Technical Support Section
- **Categories**: Selection guides, application notes, EMC troubleshooting, failure analysis
- **Tagging System**: DC-Link, PFC, Snubber, NTC, EMC filtering
- **Cross-linking**: Links to related products and solutions
- **Author Pages**: FAE professional profiles

### Solutions Section
- **Industry-Focused**: 5 solution pages targeting specific applications
  1. Photovoltaic inverter DC-Link support (film caps focus)
  2. Industrial VFD power filtering (electrolytic & EMI filters)
  3. Automotive OBC magnetics (ferrite cores & transformers)
  4. 5G base station protection (gas tubes & varistors)
  5. Appliance motor protection (CBB caps & NTC)

### News Center
- **Classification**: Company news and industry updates
- **Schema Markup**: NewsArticle structured data
- **External References**: Links to authoritative sources

## Internal Linking Strategy

### Cross-Linking Requirements
- Product models linked to detail pages
- Application notes linked to related solutions
- Industry terms linked to glossary/education pages
- Solution pages linking to relevant products
- Technical articles referencing specific components

### Navigation Structure
- **Primary Navigation**: Products, Solutions, Support, News, About, Contact
- **Secondary Navigation**: Product subcategories in dropdowns
- **Footer Navigation**: Important pages, contact info, legal
- **Mega Menu**: For extensive product category navigation

## Visual Design and Asset Requirements

### SVG Icons Required
- Aluminum Capacitor: Cylinder shape
- Film Capacitor: Rectangular block
- Inductor: Coil shape
- Transformer: Multiple windings
- NTC Sensor: Thermistor symbol
- Plus general UI icons (news, about, contact)

### Abstract Backgrounds
- Circuit pattern texture
- Magnetic field visualization
- TDK blue color scheme with geometric patterns
- Industrial technology theme

### Image Requirements
- **Alt Attributes**: Descriptive text including keywords
- **File Names**: SEO-friendly names (epcos-aluminum-capacitor-B43504.jpg)
- **Formats**: WebP with fallback to JPEG/PNG
- **Dimensions**: Responsive with appropriate aspect ratios
- **Compression**: Optimized for fast loading

## Performance and Accessibility

### Performance Targets
- **Page Load Time**: Under 3 seconds globally
- **Lighthouse Score**: 90+ for Performance, Accessibility, Best Practices
- **Image Optimization**: Lazy loading for below-fold content
- **Code Splitting**: Critical CSS inlined, non-critical deferred

### Accessibility Standards
- **WCAG 2.1 AA Compliance**: Color contrast ratios, keyboard navigation
- **Semantic HTML**: Proper heading hierarchy, ARIA labels where needed
- **Screen Reader Support**: Descriptive alt text, focus management
- **Language Attributes**: Proper hreflang tags for international content

## Contact and Global Reach

### Contact Information Integration
- **Global Offices**: Display of worldwide contact information
- **Contact Form**: Inquiry form with product selection options
- **Direct Contact**: WhatsApp (+86 15013702378) and WeChat (+86 18612518271)
- **Floating Elements**: Contact information accessible on all pages

## International SEO Considerations

### Regional Keywords
- **Geographic Variants**: EPCOS distributor USA, India, Japan, Korea, Germany, Vietnam
- **Product + Location**: EPCOS capacitor distributor Japan
- **Industry + Location**: EPCOS automotive components USA

### Content Localization
- **English Content**: Primary and secondary keyword optimization
- **Technical Terminology**: Industry-standard English component names
- **Unit Standards**: Both metric and imperial where applicable
- **Currency**: USD and local currency options

## Content Quantity Requirements

### Minimum Content Volume
- **Detail Pages**: 800+ words per article, solution, and news item
- **Product Pages**: Comprehensive specifications and applications
- **Solution Pages**: Technical implementation details and benefits
- **Blog Articles**: Industry insights and technical guidance

## Schema Markup Implementation

### Product Schema
- **JSON-LD Format**: Embedded in product category pages
- **Properties**: Model number, specifications, availability, pricing
- **Update Mechanism**: Dynamic based on inventory data

### Article Schema
- **News and Blog Posts**: NewsArticle structured data
- **Technical Articles**: Article or TechArticle markup
- **Solution Pages**: Solution or Service schema

## Technical Implementation Notes

### HTML Structure
- **Semantic Elements**: header, nav, main, section, article, aside, footer
- **Heading Hierarchy**: Proper H1, H2, H3 structure for SEO
- **Meta Tags**: Comprehensive metadata implementation
- **Link Attributes**: Proper rel="nofollow" for external links where appropriate

### CSS Architecture
- **Methodology**: BEM (Block Element Modifier) naming convention
- **Organization**: Modular CSS with clear sections
- **Responsive Breakpoints**: Mobile, tablet, desktop, large screen
- **Utility Classes**: Helper classes for spacing, typography, visibility