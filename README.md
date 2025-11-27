# EPCOS Distributor Website

This is a comprehensive website for EPCOS (TDK-EPCOS) electronic components distribution, representing LiTong Electronics as an authorized distributor. The website includes detailed product information, application solutions, technical support resources, and company information.

## Project Structure

```
epcos-website/
├── index.html                    # Main homepage
├── favicon.ico                   # Favicon file
├── robots.txt                    # Crawler instructions
├── sitemap.xml                   # XML sitemap for SEO
├── assets/
│   ├── css/
│   │   └── style.css             # Main stylesheet
│   ├── js/
│   │   ├── main.js               # Main JavaScript functionality
│   │   └── page-specific.js      # Page-specific JavaScript
│   ├── images/                   # Website images and placeholders
│   └── docs/                     # Documentation files
├── products/                     # Product category pages
│   ├── index.html                # Products main page
│   ├── aluminum-electrolytic/
│   │   ├── index.html            # Aluminum electrolytic category page
│   │   └── *.html                # Model-specific pages (B43504, B43547, etc.)
│   ├── film-capacitors/
│   │   ├── index.html            # Film capacitors category page
│   │   └── *.html                # Model-specific pages (B32671, B32673, etc.)
│   ├── inductors-ferrites/
│   │   ├── index.html            # Inductors category page
│   │   └── *.html                # Model-specific pages
│   ├── protection-devices/
│   │   ├── index.html            # Protection devices category page
│   │   └── *.html                # Model-specific pages (B72220S, B72200S, etc.)
│   └── sensors/
│       ├── index.html            # Sensors category page
│       └── *.html                # Model-specific pages (B57163, B59400, etc.)
├── solutions/                    # Application solution pages
│   ├── index.html                # Solutions main page
│   ├── photovoltaic-inverter.html # PV inverter solution
│   ├── industrial-drive.html     # Industrial drive solution
│   ├── automotive-obc.html       # Automotive OBC solution
│   ├── telecom-protection.html   # Telecom protection solution
│   └── home-appliance.html       # Home appliance solution
├── support/                      # Technical support pages
│   ├── index.html                # Support main page
│   ├── application-notes/        # Technical application notes
│   ├── resources/                # Technical resources
│   ├── tools/                    # Design tools and calculators
│   └── *.html                    # Support category pages
├── news/                         # News and industry updates
│   ├── index.html                # News main page
│   ├── industry*.html            # Industry update articles
│   ├── technical*.html           # Technical articles
│   └── *.html                    # News articles
├── about/                        # Company information
│   └── index.html                # About us page
├── contact/                      # Contact information
│   └── index.html                # Contact us page
└── solutions/
    └── comparison.html           # Product comparison tool
```

## Features

### Product Categories
- **Aluminum Electrolytic Capacitors**: B43504, B43547, B43740, B43505, B43741 series
- **Film Capacitors**: B32671, B32673, B32672, B32652, B32669 series
- **Inductors & Ferrites**: Common mode chokes and power inductors
- **Protection Devices**: Varistors, gas discharge tubes, TBU protectors
- **Sensors**: NTC/PTC thermistors and temperature sensors

### Solution Applications
- Photovoltaic inverter DC-link support
- Industrial drive power filtering
- Automotive OBC magnetic components
- Telecom base station protection
- Home appliance motor protection

### Technical Resources
- Application notes and guides
- Selection tools and calculators
- Design resources and reference designs
- Technical documentation
- Product comparison tools

### SEO & Technical Optimization
- Full schema.org markup implementation
- Responsive design for all devices
- Optimized for performance and accessibility
- Comprehensive meta tags and Open Graph
- SEO-friendly URL structure

## Content Focus
- Technical specifications and application notes
- Industry-specific solutions and implementation guides
- Comprehensive component documentation
- Global office information and contact details
- Engineering best practices and design resources

## Target Markets
- Automotive electronics
- Industrial power systems
- Telecommunications infrastructure
- Consumer electronics
- Renewable energy systems
- Home appliances

## Standards Compliance
- Automotive: AEC-Q200 qualified components
- Safety: IEC 60384-14X and Y capacitors
- Industrial: Various IEC standards for components
- EMI/EMC: Compliance with relevant standards

## Contact Information
- Global offices across 6 continents
- Technical support team for all regions
- Multiple contact methods (email, WhatsApp, WeChat)
- 24/5 technical hotline for urgent matters

The website is designed to be deployed on Cloudflare Pages with the custom domain epcos.elec-distributor.com.