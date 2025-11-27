# EPCOS Distributor Website - Product Catalog Documentation

## Product Category Framework

### Core Product Categories
The EPCOS product catalog is organized into four primary categories with multiple subcategories and series:

1. **Capacitors**
   - Aluminum Electrolytic Capacitors
   - Film Capacitors
   - Ceramic Capacitors
   - Power Capacitors

2. **Inductors & Magnetic Components**
   - Power Inductors
   - Common Mode Chokes
   - Transformers
   - Ferrite Materials & Cores

3. **Protection Devices**
   - Varistors (MOV)
   - Gas Discharge Tubes
   - PPTC Components
   - TBU (Time Based Unit) Components

4. **Sensors & Components**
   - NTC/PTC Thermistors
   - Temperature Sensors
   - Pressure Sensors
   - Humidity Sensors

## Detailed Product Category Specifications

### 1. Aluminum Electrolytic Capacitors

#### Category Overview
High-capacity capacitors for power applications, known for high ripple current capability and long operational life in demanding applications.

#### Subcategories & Series

##### A. SMD Aluminum Electrolytic
- **Series B43505/B43506**: High-temperature, long-life SMD capacitors
  - Voltage Range: 6.3V to 63V
  - Capacitance Range: 330µF to 15000µF
  - Temperature Range: -40°C to +105°C
  - Applications: DC-Link, power supplies, automotive

- **Series B43741**: Ultra-long life SMD capacitors
  - Voltage Range: 10V to 80V
  - Capacitance Range: 100µF to 4700µF
  - Extended Life: Up to 8000 hours at +105°C
  - Applications: Industrial, renewable energy

##### B. Through-Hole Aluminum Electrolytic
- **Series B43547**: General purpose high-temperature capacitors
  - Voltage Range: 16V to 500V
  - Capacitance Range: 10µF to 56000µF
  - Life Expectancy: 2000 to 8000 hours at +105°C
  - Applications: Consumer electronics, industrial equipment

- **Series B43740**: High-ripple current capacitors
  - Voltage Range: 10V to 450V
  - Capacitance Range: 10µF to 150000µF
  - Ripple Current: Up to 3.4A
  - Applications: Inverters, motor drives, UPS systems

- **Series B43504**: Snap-in terminal capacitors
  - Voltage Range: 16V to 500V
  - Capacitance Range: 330µF to 220000µF
  - Diameters: 35mm to 100mm
  - Applications: High-power industrial applications

#### Technical Parameters Table Template
```
Model Number | Series | Capacitance | Voltage | ESR | Ripple Current | Life Hours | Size
B43504-A5000  | B43504 | 5000µF     | 450V   | 27mΩ| 5.1A          | 8000h     | 70x119.5mm
B43547-A2200  | B43547 | 22000µF    | 400V   | 35mΩ| 4.2A          | 2000h     | 80x200mm
```

#### Application Notes
- **Life Calculation**: Detailed formulas for calculating operational life based on application conditions
- **Ripple Current Derating**: Guidance for derating at elevated temperatures
- **Mounting Considerations**: Polarization, vibration, and orientation guidelines

#### FAE Commentary
Technical experts' insights on optimal series selection for specific applications, including comparisons between competing technologies.

### 2. Film Capacitors

#### Category Overview
Self-healing film capacitors for AC applications, motor drives, and power electronics with excellent stability and long life.

#### Subcategories & Series

##### A. Metallized Polypropylene (PP)
- **Series B32671**: Standard AC filter capacitors
  - Voltage Range: 250VAC to 1000VAC
  - Capacitance Range: 0.1µF to 200µF
  - Self-healing properties for high reliability
  - Applications: EMI/RFI filtering, motor run applications

- **Series B32673**: High dv/dt capacitors
  - Voltage Range: 250VAC to 1250VAC
  - dv/dt Rating: Up to 2000 V/µs
  - Low inductance design
  - Applications: IGBT snubber circuits, switching power supplies

- **Series B32672**: High-frequency applications
  - Low ESR at high frequencies
  - Temperature stable characteristics
  - Applications: Resonant circuits, high-frequency power supplies

##### B. Metallized Polyester (PET)
- **Series B32652**: General purpose DC capacitors
  - Voltage Range: 50V to 630V
  - Capacitance Range: 100pF to 27µF
  - Cost-effective solution for general applications
  - Applications: Decoupling, timing circuits

#### Technical Parameters Table Template
```
Model Number | Series | Type   | Capacitance | Voltage | ESL | tanδ   | Size
B32671-6300   | B32671 | PP     | 10µF       | 630VAC | 2nH | 0.0015%| 27.5x16x6mm
B32673-1200   | B32673 | PP     | 1µF        | 1200VAC| 1.5nH| 0.0012%| 40x25x10mm
```

#### Application Notes
- **dv/dt Calculations**: Formulas for calculating voltage stress in switching applications
- **Temperature Coefficients**: Stability characteristics across temperature range
- **Frequency Response**: Impedance characteristics for different applications

#### FAE Commentary
Expert advice on film vs. electrolytic selection, specific applications where film capacitors excel, and circuit implementation tips.

### 3. Inductors & Magnetic Components

#### Category Overview
Power inductors, EMI filters, and magnetic cores for power conversion and filtering applications.

#### Subcategories & Series

##### A. Power Inductors
- **SMD Power Inductors**: High-current inductors for DC/DC converters
  - Current Rating: Up to 100A
  - Inductance Range: 0.1µH to 1000µH
  - Low DCR for efficiency
  - Applications: Buck, Boost, and SEPIC converters

- **Wirewound Power Inductors**: High-current through-hole solutions
  - Current Rating: Up to 100A
  - Saturation characteristics
  - Applications: High-power industrial supplies

##### B. EMI Filters
- **Common Mode Chokes**
  - Impedance: 10Ω to 2000Ω at 100MHz
  - Current Rating: 0.1A to 40A
  - Applications: EMI suppression in power supplies and digital equipment

- **Ferrite Components**
  - Material options: High permeability, high frequency
  - Shape variations: Beads, cores, clips
  - Applications: High frequency noise suppression

#### Technical Parameters Table Template
```
Model Number | Type           | Inductance | Current | DCR   | SRF    | Size
CKT-100H      | Common Mode    | 10mH      | 2.5A   | 0.8Ω  | 25MHz  | 25.4mm
LPS4012       | SMD Power      | 4.7µH     | 6.2A   | 25mΩ  | 120MHz | 4.0x4.0x1.2mm
```

#### Application Notes
- **Saturation Characteristics**: Guidelines for avoiding magnetic saturation
- **DC Resistance Impact**: Efficiency calculations for power applications
- **Temperature Effects**: Performance changes with temperature

#### FAE Commentary
Recommendations for inductor selection based on switching frequency, current requirements, and efficiency targets.

### 4. Protection Devices

#### Category Overview
Overvoltage and overcurrent protection devices for equipment safety and reliability.

#### Subcategories & Series

##### A. Varistors (MOV - Metal Oxide Varistors)
- **Series B72220S**: Standard radial leaded varistors
  - Voltage Range: 18V to 680V
  - Energy Rating: Up to 200J
  - Applications: AC line protection, DC protection

- **Series B72221S**: Disc diameter 5mm to 20mm
  - Voltage Range: 18V to 680V
  - Higher energy handling capacity
  - Applications: Heavy-duty protection applications

##### B. Gas Discharge Tubes
- **Series B72200**: Two-electrode GDTs
  - DC Sparkover: 75V to 10000V
  - Fast response for high-energy surges
  - Applications: Telecom line protection

- **Series B72201**: Three-electrode GDTs
  - Gas mixture technology
  - Precise voltage breakdown
  - Applications: Precision protection requirements

#### Technical Parameters Table Template
```
Model Number | Type    | Voltage | Current | Capacitance | Response | Applications
B72220S075K  | Varistor| 75V    | 6kA    | 150pF      | <1ns     | AC line protection
B72200-A75   | GDT     | 75V    | 20kA   | 2.5pF      | 0.1-1µs  | Telecom protection
```

#### Application Notes
- **Clamping Calculations**: Understanding clamping voltage and let-through energy
- **Coordination**: Proper coordination with secondary protection
- **Life Expectancy**: Factors affecting protection device life

#### FAE Commentary
Guidance on protection coordination, specific application challenges, and reliability considerations.

### 5. Sensors & Thermistors

#### Category Overview
Temperature, pressure, and humidity sensors for monitoring and control applications.

#### Subcategories & Series

##### A. NTC Thermistors
- **Radial Leaded NTC**: Standard through-hole thermistors
  - Resistance Range: 100Ω to 1MΩ
  - B-Value: 2000K to 5000K
  - Applications: Temperature measurement and compensation

- **SMD NTC**: Surface mount temperature sensors
  - Small package sizes
  - Fast thermal response
  - Applications: Space-constrained temperature measurement

##### B. PTC Thermistors
- **Polymer PTC (PPTC)**: Resettable overcurrent protection
  - Hold Current: 20mA to 11A
  - Voltage Rating: 6V to 600V
  - Applications: Overcurrent protection in power supplies

#### Technical Parameters Table Template
```
Model Number | Type | Resistance | Tolerance | B-Value | Tolerance | Size
B57164P0103  | NTC  | 10kΩ      | ±5%      | 3984K   | ±1%       | Radial
B58920A0103  | NTC  | 10kΩ      | ±1%      | 3435K   | ±1%       | SMD 0603
```

#### Application Notes
- **Resistance vs. Temperature**: R/T curves and linearization techniques
- **Self-Heating Effects**: Power dissipation considerations
- **Interfacing**: Signal conditioning for sensor applications

#### FAE Commentary
Specific application guidance for temperature measurement and control, troubleshooting common issues.

## Product Documentation Requirements

### Data Sheet Integration
- **Parameter Tables**: Comprehensive specifications in sortable tables
- **Graphical Data**: Curves and characteristics in high-resolution graphics
- **Package Information**: Detailed mechanical drawings
- **Ordering Codes**: Clear explanation of model numbering systems

### Visual Content Strategy
- **Product Images**: High-resolution images showing construction and dimensions
- **Application Diagrams**: Circuit examples and implementation guides
- **Comparison Charts**: Series-to-series comparison matrices
- **Technical Drawings**: Mechanical and layout information

### Interactive Features
- **Filtering**: Filter products by technical parameters (voltage, capacitance, current, etc.)
- **Comparison Tool**: Compare up to 4 products side by side
- **Parametric Search**: Advanced search by specific technical requirements
- **Availability Check**: Real-time inventory status (if integrated)

## Content Depth Requirements

### Category Pages (200-300 words)
- Overview of technology and applications
- Key benefits and differentiators
- Application examples
- How to select the right series

### Series Pages (400-500 words)
- Detailed technology explanation
- Specific product advantages
- Technical comparison with alternatives
- Application examples
- Selection guidelines

### Individual Product Pages (600-800 words)
- Complete technical specifications
- Detailed applications
- Implementation guidelines
- Performance characteristics
- Related products and accessories
- Design-in resources

## Technical Support Integration

### Selection Guides
- "How to Select Aluminum Electrolytic Capacitors for Power Applications"
- "Film Capacitor Selection for EMI Filtering"
- "Thermistor Selection for Temperature Measurement"

### FAQ Sections
- Common questions for each product category
- Application-specific challenges
- Troubleshooting guidelines
- Installation and handling concerns

### Design Resources
- SPICE models where available
- CAD models for mechanical integration
- Circuit simulation examples
- Layout guidelines

## SEO Optimization for Product Catalog

### Product-Specific Keywords
- Model numbers and series names
- Technical specifications (e.g., "1000µF 450V")
- Application-specific terms
- Industry-specific terminology

### Schema Markup
- Product schema for individual products
- Offers schema for inventory and pricing
- AggregateRating for products with reviews
- BreadcrumbList for category navigation

## International Product Information

### Global Compliance
- Safety standard certifications (UL, CSA, VDE, etc.)
- Environmental compliance information (RoHS, REACH)
- Regional approvals and certifications
- Manufacturing location information

### Package and Delivery
- Packaging options and specifications
- Delivery timeframes by region
- Minimum order quantities
- Reel quantities for SMD components

## Quality and Authenticity Verification

### Genuine Product Assurance
- TDK-EPCOS authenticity certificates
- Supply chain tracking information
- Quality control documentation
- Counterfeit detection guidelines

### Technical Documentation
- Original EPCOS technical documentation
- LiTong value-add technical content
- Application engineering notes
- Test data and characterization

## Inventory and Availability Tracking

### Real-Time Status
- Active inventory levels
- Lead time information
- Availability by location
- Alternative product recommendations

### Sample Program
- Sample request process
- Sample quantities and limitations
- Sample tracking system
- Sample feedback collection