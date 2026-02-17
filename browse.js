// Sample data for spaces (in a real app, this would come from an API)
const spacesData = [
    {
        id: 1,
        title: "Downtown Retail Storefront",
        type: "retail",
        location: "back-bay",
        locationName: "Back Bay, Boston",
        price: 3500,
        sqft: 1200,
        availability: "immediate",
        amenities: ["wifi", "utilities"],
        featured: true
    },
    {
        id: 2,
        title: "Creative Studio Space",
        type: "studio",
        location: "cambridge",
        locationName: "Cambridge, MA",
        price: 2200,
        sqft: 800,
        availability: "30-days",
        amenities: ["wifi", "parking", "furnished"],
        featured: false
    },
    {
        id: 3,
        title: "Seaport Pop-Up Venue",
        type: "event",
        location: "seaport",
        locationName: "Seaport, Boston",
        price: 5800,
        sqft: 2000,
        availability: "immediate",
        amenities: ["wifi", "utilities", "parking"],
        featured: true
    },
    {
        id: 4,
        title: "South End Gallery Space",
        type: "retail",
        location: "south-end",
        locationName: "South End, Boston",
        price: 2800,
        sqft: 950,
        availability: "immediate",
        amenities: ["wifi"],
        featured: false
    },
    {
        id: 5,
        title: "Kendall Square Office",
        type: "office",
        location: "cambridge",
        locationName: "Kendall Square, Cambridge",
        price: 4200,
        sqft: 1500,
        availability: "30-days",
        amenities: ["wifi", "utilities", "furnished"],
        featured: false
    },
    {
        id: 6,
        title: "Downtown Co-Working Space",
        type: "office",
        location: "downtown",
        locationName: "Downtown, Boston",
        price: 3100,
        sqft: 1100,
        availability: "immediate",
        amenities: ["wifi", "utilities", "furnished"],
        featured: false
    },
    {
        id: 7,
        title: "Newbury Street Boutique",
        type: "retail",
        location: "back-bay",
        locationName: "Newbury Street, Back Bay",
        price: 6500,
        sqft: 1800,
        availability: "60-days",
        amenities: ["wifi", "utilities"],
        featured: true
    },
    {
        id: 8,
        title: "Restaurant Space - Kitchen Ready",
        type: "restaurant",
        location: "seaport",
        locationName: "Seaport District, Boston",
        price: 8500,
        sqft: 2500,
        availability: "30-days",
        amenities: ["wifi", "utilities", "parking"],
        featured: false
    },
    {
        id: 9,
        title: "Photography Studio",
        type: "studio",
        location: "cambridge",
        locationName: "Central Square, Cambridge",
        price: 1800,
        sqft: 600,
        availability: "immediate",
        amenities: ["wifi", "parking"],
        featured: false
    },
    {
        id: 10,
        title: "Event Hall & Performance Space",
        type: "event",
        location: "south-end",
        locationName: "South End, Boston",
        price: 7200,
        sqft: 3000,
        availability: "60-days",
        amenities: ["wifi", "utilities", "parking"],
        featured: false
    },
    {
        id: 11,
        title: "Modern Office Suite",
        type: "office",
        location: "back-bay",
        locationName: "Back Bay, Boston",
        price: 4800,
        sqft: 1400,
        availability: "immediate",
        amenities: ["wifi", "utilities", "furnished", "parking"],
        featured: false
    },
    {
        id: 12,
        title: "Artisan Workshop",
        type: "studio",
        location: "downtown",
        locationName: "Downtown Crossing, Boston",
        price: 2500,
        sqft: 900,
        availability: "30-days",
        amenities: ["wifi"],
        featured: false
    }
];

let filteredSpaces = [...spacesData];

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    renderSpaces(filteredSpaces);
    updateResultsCount();
});

// Render spaces to the grid
function renderSpaces(spaces) {
    const grid = document.getElementById('spacesGrid');
    
    if (spaces.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <h3 style="color: var(--text-secondary); margin-bottom: 1rem;">No spaces found</h3>
                <p style="color: var(--text-secondary);">Try adjusting your filters or search criteria</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = spaces.map(space => `
        <div class="space-card" onclick="viewSpace(${space.id})">
            <div class="space-image">
                ${space.featured ? '<span class="space-badge">Featured</span>' : ''}
            </div>
            <div class="space-content">
                <div class="space-type">${formatType(space.type)}</div>
                <h3>${space.title}</h3>
                <p class="space-location">📍 ${space.locationName}</p>
                <div class="space-details">
                    <span>${space.sqft.toLocaleString()} sq ft</span>
                    <span>•</span>
                    <span>${formatAvailability(space.availability)}</span>
                </div>
                <div class="space-footer">
                    <div class="space-price">$${space.price.toLocaleString()}<span>/mo</span></div>
                    <a href="#" class="btn-text" onclick="event.stopPropagation(); viewSpace(${space.id})">View Details →</a>
                </div>
            </div>
        </div>
    `).join('');
}

// Format space type for display
function formatType(type) {
    const types = {
        'retail': 'Retail',
        'office': 'Office',
        'event': 'Event Space',
        'studio': 'Studio',
        'restaurant': 'Restaurant'
    };
    return types[type] || type;
}

// Format availability
function formatAvailability(availability) {
    const availabilities = {
        'immediate': 'Available Now',
        '30-days': 'Available in 30 Days',
        '60-days': 'Available in 60 Days'
    };
    return availabilities[availability] || availability;
}

// Apply filters
function applyFilters() {
    const types = Array.from(document.querySelectorAll('input[name="type"]:checked'))
        .map(cb => cb.value);
    
    const locations = Array.from(document.querySelectorAll('input[name="location"]:checked'))
        .map(cb => cb.value);
    
    const availabilities = Array.from(document.querySelectorAll('input[name="availability"]:checked'))
        .map(cb => cb.value);
    
    const amenities = Array.from(document.querySelectorAll('input[name="amenity"]:checked'))
        .map(cb => cb.value);
    
    const minPrice = parseInt(document.getElementById('minPrice').value) || 0;
    const maxPrice = parseInt(document.getElementById('maxPrice').value) || Infinity;
    
    const minSqft = parseInt(document.getElementById('minSqft').value) || 0;
    const maxSqft = parseInt(document.getElementById('maxSqft').value) || Infinity;
    
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    filteredSpaces = spacesData.filter(space => {
        // Type filter
        if (types.length > 0 && !types.includes(space.type)) return false;
        
        // Location filter
        if (locations.length > 0 && !locations.includes(space.location)) return false;
        
        // Availability filter
        if (availabilities.length > 0 && !availabilities.includes(space.availability)) return false;
        
        // Amenities filter (space must have all selected amenities)
        if (amenities.length > 0 && !amenities.every(amenity => space.amenities.includes(amenity))) return false;
        
        // Price filter
        if (space.price < minPrice || space.price > maxPrice) return false;
        
        // Square footage filter
        if (space.sqft < minSqft || space.sqft > maxSqft) return false;
        
        // Search term
        if (searchTerm && !space.title.toLowerCase().includes(searchTerm) && 
            !space.locationName.toLowerCase().includes(searchTerm)) return false;
        
        return true;
    });
    
    renderSpaces(filteredSpaces);
    updateResultsCount();
    applySorting();
}

// Clear all filters
function clearFilters() {
    // Uncheck all checkboxes
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
    
    // Clear price and sqft inputs
    document.getElementById('minPrice').value = '';
    document.getElementById('maxPrice').value = '';
    document.getElementById('minSqft').value = '';
    document.getElementById('maxSqft').value = '';
    
    // Clear search
    document.getElementById('searchInput').value = '';
    
    // Reset to all spaces
    filteredSpaces = [...spacesData];
    renderSpaces(filteredSpaces);
    updateResultsCount();
}

// Set price range preset
function setPriceRange(min, max) {
    document.getElementById('minPrice').value = min > 0 ? min : '';
    document.getElementById('maxPrice').value = max < 999999 ? max : '';
    applyFilters();
}

// Update results count
function updateResultsCount() {
    document.getElementById('resultsCount').textContent = filteredSpaces.length;
}

// Perform search
function performSearch() {
    applyFilters();
}

// Allow Enter key to search
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
        
        // Live search as you type
        searchInput.addEventListener('input', function() {
            applyFilters();
        });
    }
});

// Apply sorting
function applySorting() {
    const sortValue = document.getElementById('sortSelect').value;
    
    switch(sortValue) {
        case 'price-low':
            filteredSpaces.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredSpaces.sort((a, b) => b.price - a.price);
            break;
        case 'sqft-low':
            filteredSpaces.sort((a, b) => a.sqft - b.sqft);
            break;
        case 'sqft-high':
            filteredSpaces.sort((a, b) => b.sqft - a.sqft);
            break;
        case 'newest':
            filteredSpaces.sort((a, b) => b.id - a.id);
            break;
        case 'recommended':
        default:
            // Featured first, then by price
            filteredSpaces.sort((a, b) => {
                if (a.featured && !b.featured) return -1;
                if (!a.featured && b.featured) return 1;
                return a.price - b.price;
            });
            break;
    }
    
    renderSpaces(filteredSpaces);
}

// View space details on the property detail page
function viewSpace(id) {
    const propertyIdMap = {
        1: 'FS-001-BB-2026',
        2: 'FS-002-CAM-2026',
        3: 'FS-003-SEA-2026',
        4: 'FS-004-SE-2026',
        5: 'FS-005-KEN-2026',
        6: 'FS-006-DT-2026',
        7: 'FS-007-NEW-2026',
        8: 'FS-008-SEA-2026',
        9: 'FS-009-CEN-2026',
        10: 'FS-010-SE-2026',
        11: 'FS-011-BB-2026',
        12: 'FS-012-DT-2026'
    };

    const mappedId = propertyIdMap[id];
    if (!mappedId) {
        return;
    }

    window.location.href = `property-detail.html?id=${mappedId}`;
}
