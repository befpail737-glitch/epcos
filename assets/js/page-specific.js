/*
 * EPCOS Distributor Website - Page Specific JavaScript
 * Contains page-specific functionality and utilities for different sections of the website
 */

// Product selector functionality for product pages
function initProductSelector() {
    const productSelectors = document.querySelectorAll('.product-selector');
    
    productSelectors.forEach(selector => {
        selector.addEventListener('change', function() {
            const selectedValue = this.value;
            updateProductDisplay(selectedValue);
        });
    });
}

// Update product display based on selection
function updateProductDisplay(productId) {
    // This would normally update product images, specs, and availability
    console.log('Displaying product:', productId);
    
    // Example: Load product data via AJAX in a real implementation
    // loadProductData(productId);
}

// Initialize product filters on category pages
function initProductFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filterType = this.dataset.filter;
            
            productCards.forEach(card => {
                if (filterType === 'all' || card.classList.contains(filterType)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
            
            // Update active state
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Initialize solution comparison tool
function initSolutionComparison() {
    const compareElements = document.querySelectorAll('.compare-checkbox');
    
    compareElements.forEach(element => {
        element.addEventListener('change', function() {
            updateSolutionComparison();
        });
    });
}

// Update solution comparison view
function updateSolutionComparison() {
    const selectedSolutions = document.querySelectorAll('.compare-checkbox:checked');
    
    if (selectedSolutions.length > 1 && selectedSolutions.length <= 3) {
        const solutionIds = Array.from(selectedSolutions).map(el => el.value);
        // In a real implementation, would show comparison table
        console.log('Comparing solutions:', solutionIds);
    } else if (selectedSolutions.length > 3) {
        alert('Please select a maximum of 3 solutions for comparison');
        selectedSolutions[selectedSolutions.length - 1].checked = false;
    }
}

// Initialize technical documentation search
function initDocSearch() {
    const searchInput = document.querySelector('.doc-search');
    const searchButton = document.querySelector('.doc-search-btn');
    
    if (searchInput && searchButton) {
        searchButton.addEventListener('click', performDocSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performDocSearch();
            }
        });
    }
}

// Perform technical documentation search
function performDocSearch() {
    const searchInput = document.querySelector('.doc-search');
    if (searchInput) {
        const query = searchInput.value.trim();
        if (query) {
            // In real implementation, would redirect to search results page
            console.log('Searching documentation for:', query);
            alert(`Documentation search for: "${query}"\n\nThis would display actual search results in a real implementation.`);
        }
    }
}

// Initialize parameter tables (sortable)
function initParameterTables() {
    const tables = document.querySelectorAll('.param-table');
    
    tables.forEach(table => {
        const headers = table.querySelectorAll('th');
        
        headers.forEach(header => {
            header.style.cursor = 'pointer';
            header.addEventListener('click', function() {
                sortTableByColumn(table, Array.from(headers).indexOf(header));
            });
        });
    });
}

// Sort table by column (simple implementation)
function sortTableByColumn(table, columnIndex) {
    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));
    
    rows.sort((a, b) => {
        const aValue = a.cells[columnIndex].textContent.trim();
        const bValue = b.cells[columnIndex].textContent.trim();
        
        // Try to parse as number if possible
        const aNum = parseFloat(aValue.replace(/[^\d.-]/g, ''));
        const bNum = parseFloat(bValue.replace(/[^\d.-]/g, ''));
        
        if (!isNaN(aNum) && !isNaN(bNum)) {
            return aNum - bNum;
        }
        
        return aValue.localeCompare(bValue);
    });
    
    // Reorder rows in table
    rows.forEach(row => tbody.appendChild(row));
}

// Initialize thermal calculator
function initThermalCalculator() {
    const calcBtn = document.getElementById('thermalCalcBtn');
    if (calcBtn) {
        calcBtn.addEventListener('click', performThermalCalculation);
    }
}

// Perform thermal calculation
function performThermalCalculation() {
    const powerDissipation = parseFloat(document.getElementById('powerDissipation').value);
    const thermalResistance = parseFloat(document.getElementById('thermalResistance').value);
    const ambientTemp = parseFloat(document.getElementById('ambientTemp').value);
    
    if (isNaN(powerDissipation) || isNaN(thermalResistance) || isNaN(ambientTemp)) {
        alert('Please enter valid values for all parameters.');
        return;
    }
    
    const junctionTemp = ambientTemp + (powerDissipation * thermalResistance);
    
    document.getElementById('junctionTempResult').textContent = `${junctionTemp.toFixed(2)}°C`;
    document.getElementById('thermalCalculation').style.display = 'block';
}

// Initialize life prediction calculator
function initLifeCalculator() {
    const calcBtn = document.getElementById('lifeCalcBtn');
    if (calcBtn) {
        calcBtn.addEventListener('click', performLifeCalculation);
    }
}

// Perform life calculation for capacitors
function performLifeCalculation() {
    const ratedTemp = parseFloat(document.getElementById('ratedTemp').value) || 105;
    const actualTemp = parseFloat(document.getElementById('actualTemp').value);
    const ratedLife = parseFloat(document.getElementById('ratedLife').value) || 8000;
    const voltageRatio = parseFloat(document.getElementById('voltageRatio').value) || 1.0;
    
    if (isNaN(actualTemp) || isNaN(ratedLife) || isNaN(voltageRatio)) {
        alert('Please enter valid values for temperature, rated life, and voltage ratio.');
        return;
    }
    
    // Life calculation using Arrhenius equation (simplified)
    // Life doubles for every 10°C decrease from rated temperature
    const tempFactor = Math.pow(2, (ratedTemp - actualTemp) / 10);
    const voltageFactor = Math.pow(2, (1.0 - voltageRatio) / 0.1);
    const estimatedLife = ratedLife * tempFactor * voltageFactor;
    
    document.getElementById('lifeResult').textContent = `${estimatedLife.toFixed(0)} hours`;
    document.getElementById('lifeYearsResult').textContent = `${(estimatedLife / 8760).toFixed(1)} years`;
    
    // Display warning if voltage ratio is too high
    if (voltageRatio > 1.0) {
        document.getElementById('voltageWarning').style.display = 'block';
    } else {
        document.getElementById('voltageWarning').style.display = 'none';
    }
}

// Initialize ripple current calculator
function initRippleCalculator() {
    const calcBtn = document.getElementById('rippleCalcBtn');
    if (calcBtn) {
        calcBtn.addEventListener('click', performRippleCalculation);
    }
}

// Calculate ripple current effects
function performRippleCalculation() {
    const rmsCurrent = parseFloat(document.getElementById('rmsCurrent').value);
    const esr = parseFloat(document.getElementById('esr').value) || 0.1;
    
    if (isNaN(rmsCurrent) || isNaN(esr)) {
        alert('Please enter valid values for RMS current and ESR.');
        return;
    }
    
    const powerLoss = rmsCurrent * rmsCurrent * esr; // P = I²R
    const tempRise = powerLoss * 10; // Simplified thermal resistance assumption
    
    document.getElementById('powerLossResult').textContent = `${powerLoss.toFixed(3)} W`;
    document.getElementById('tempRiseResult').textContent = `${tempRise.toFixed(1)} °C`;
    
    if (powerLoss > 1.0) {
        document.getElementById('rippleWarning').style.display = 'block';
    } else {
        document.getElementById('rippleWarning').style.display = 'none';
    }
}

// Initialize component selection tools
function initComponentsSelector() {
    const selectorForms = document.querySelectorAll('.component-selector-form');
    
    selectorForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(form);
            const params = Object.fromEntries(formData);
            
            // In real implementation, would calculate optimal components
            console.log('Component selection parameters:', params);
            selectOptimalComponents(params);
        });
    });
}

// Select optimal components based on requirements
function selectOptimalComponents(params) {
    // This is a simplified implementation
    // In a real implementation, would query database or API
    const voltageReq = parseFloat(params.voltage);
    const capacitanceReq = parseFloat(params.capacitance);
    const currentReq = parseFloat(params.current);
    
    let recommendations = [];
    
    // Simulated component selection algorithm
    if (capacitanceReq && voltageReq) {
        if (voltageReq > 400) {
            recommendations.push({
                partNumber: 'B43740 AxxxxMP',
                description: 'High voltage aluminum electrolytic',
                reason: 'High voltage rating with good ripple current capability'
            });
        } else {
            recommendations.push({
                partNumber: 'B32673 CxxxxK',
                description: 'High dv/dt film capacitor',
                reason: 'Excellent for high-frequency applications'
            });
        }
    }
    
    displayComponentRecommendations(recommendations);
}

// Display component recommendations
function displayComponentRecommendations(recommendations) {
    const resultArea = document.getElementById('recommendationResult');
    if (!resultArea) return;
    
    if (recommendations.length === 0) {
        resultArea.innerHTML = '<p>No suitable components found for the specified requirements.</p>';
        return;
    }
    
    let html = '<h3>Recommended Components</h3><div class="recommendation-list">';
    
    recommendations.forEach(rec => {
        html += `
            <div class="recommendation-item">
                <h4>${rec.partNumber}</h4>
                <p><strong>Description:</strong> ${rec.description}</p>
                <p><strong>Reason:</strong> ${rec.reason}</p>
                <button class="btn btn-outline" onclick="requestSample('${rec.partNumber}')">Request Sample</button>
            </div>
        `;
    });
    
    html += '</div>';
    resultArea.innerHTML = html;
}

// Request sample for a component
function requestSample(partNumber) {
    console.log('Sample requested for:', partNumber);
    alert(`Sample request for ${partNumber} has been submitted. Our team will contact you shortly.`);
}

// Initialize application note viewer
function initAppNoteViewer() {
    const noteTabs = document.querySelectorAll('.app-note-tab');
    
    noteTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const noteId = this.dataset.noteId;
            loadApplicationNote(noteId);
        });
    });
}

// Load application note content
function loadApplicationNote(noteId) {
    // In real implementation, would load note content via AJAX
    console.log('Loading application note:', noteId);
    
    // Example content for demonstration
    const exampleContent = {
        'dc-link': `
            <h3>DC-Link Design Application Note</h3>
            <p>Key considerations for designing reliable DC-link circuits:</p>
            <ul>
                <li>Capacitance calculation for voltage ripple requirements</li>
                <li>Ripple current derating for extended life</li>
                <li>Thermal management strategies</li>
                <li>Component coordination for optimal performance</li>
            </ul>
        `,
        'emi-filtering': `
            <h3>EMI Filtering Application Note</h3>
            <p>Design guidelines for effective EMI filters:</p>
            <ul>
                <li>Common vs. differential mode filtering</li>
                <li>Component selection for frequency ranges</li>
                <li>Circuit layout recommendations</li>
                <li>Compliance testing preparation</li>
            </ul>
        `
    };
    
    const contentArea = document.getElementById('appNoteContent');
    if (contentArea) {
        contentArea.innerHTML = exampleContent[noteId] || '<p>Application note content would load here in a real implementation.</p>';
    }
}

// Initialize technical resource filter
function initResourceFilter() {
    const filterInputs = document.querySelectorAll('.resource-filter');
    
    filterInputs.forEach(input => {
        input.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            filterResources(searchTerm);
        });
    });
}

// Filter technical resources
function filterResources(searchTerm) {
    const resourceCards = document.querySelectorAll('.resource-card');
    
    resourceCards.forEach(card => {
        const cardText = card.textContent.toLowerCase();
        card.style.display = cardText.includes(searchTerm) ? 'block' : 'none';
    });
}

// Initialize comparison tables
function initComparisonTables() {
    const compareButtons = document.querySelectorAll('.add-compare-btn');
    
    compareButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.dataset.productId;
            addToCompare(productId);
        });
    });
}

// Add product to comparison
function addToCompare(productId) {
    let compareList = JSON.parse(sessionStorage.getItem('compareList')) || [];
    
    if (compareList.length >= 3) {
        alert('Maximum of 3 products can be compared at once.');
        return;
    }
    
    if (!compareList.includes(productId)) {
        compareList.push(productId);
        sessionStorage.setItem('compareList', JSON.stringify(compareList));
        updateCompareButtonStates();
    }
}

// Update button states based on comparison status
function updateCompareButtonStates() {
    const compareList = JSON.parse(sessionStorage.getItem('compareList')) || [];
    const compareButtons = document.querySelectorAll('.add-compare-btn');
    const compareLink = document.getElementById('compareLink');
    
    compareButtons.forEach(button => {
        const productId = button.dataset.productId;
        button.textContent = compareList.includes(productId) ? 'Remove from Compare' : 'Add to Compare';
        button.classList.toggle('added', compareList.includes(productId));
    });
    
    if (compareList.length > 1) {
        compareLink.style.display = 'inline';
        compareLink.href = `/compare?ids=${compareList.join(',')}`;
    } else {
        compareLink.style.display = 'none';
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initProductSelector();
    initProductFilters();
    initSolutionComparison();
    initDocSearch();
    initParameterTables();
    initThermalCalculator();
    initLifeCalculator();
    initRippleCalculator();
    initComponentsSelector();
    initAppNoteViewer();
    initResourceFilter();
    initComparisonTables();
    
    // Run initial updates
    updateCompareButtonStates();
    
    console.log('Page-specific scripts initialized');
});

// Export functions for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initProductSelector,
        initProductFilters,
        initSolutionComparison,
        updateSolutionComparison,
        initDocSearch,
        performDocSearch,
        initParameterTables,
        sortTableByColumn,
        initThermalCalculator,
        performThermalCalculation,
        initLifeCalculator,
        performLifeCalculation,
        initRippleCalculator,
        performRippleCalculation,
        initComponentsSelector,
        selectOptimalComponents,
        displayComponentRecommendations,
        requestSample,
        initAppNoteViewer,
        loadApplicationNote,
        initResourceFilter,
        filterResources,
        initComparisonTables,
        addToCompare,
        updateCompareButtonStates
    };
}