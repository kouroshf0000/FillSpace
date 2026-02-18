const currencyFormatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
});

let activeProperty = null;

function formatType(type) {
    const map = {
        retail: 'Retail',
        office: 'Office',
        event: 'Event Space',
        studio: 'Studio',
        restaurant: 'Restaurant'
    };
    return map[type] || type;
}

function getPropertyFromQuery() {
    const params = new URLSearchParams(window.location.search);
    const requestedId = params.get('id');

    if (requestedId && propertiesDatabase[requestedId]) {
        return propertiesDatabase[requestedId];
    }

    return propertiesDatabase['FS-001-BB-2026'];
}

function renderHeader(property) {
    document.getElementById('propertyTitle').textContent = property.title;
    document.getElementById('propertyBreadcrumb').textContent = property.title;
    document.getElementById('propertyLocation').textContent = property.locationName;
    document.getElementById('propertyId').textContent = property.id;
}

function renderGallery(property) {
    const galleryGrid = document.getElementById('galleryGrid');
    const imageCount = Math.max(5, property.images || 5);

    galleryGrid.innerHTML = Array.from({ length: imageCount })
        .map((_, index) => `<div class="gallery-item"><span>${property.title} • Photo ${index + 1}</span></div>`)
        .join('');
}

function renderOverview(property) {
    document.getElementById('propertyTypeBadge').textContent = formatType(property.type);
    document.getElementById('sqftValue').textContent = `${property.sqft.toLocaleString()} sq ft`;
    document.getElementById('availabilityValue').textContent = property.availabilityText || 'Available soon';
    document.getElementById('typeValue').textContent = formatType(property.type);
    document.getElementById('propertyDescription').textContent = property.description;
    document.getElementById('fullAddress').textContent = property.fullAddress;
    document.getElementById('locationDescription').textContent = property.locationDescription;
    document.getElementById('ownerName').textContent = property.ownerName;
}

function renderAmenities(property) {
    const amenitiesGrid = document.getElementById('amenitiesGrid');
    const amenities = property.amenitiesList || [];

    amenitiesGrid.innerHTML = amenities
        .map((amenity) => `<span class="amenity-item">${amenity.name}</span>`)
        .join('');
}

function renderPrice(property) {
    document.getElementById('priceDisplay').textContent = currencyFormatter.format(property.price);
    updatePricingBreakdown();
}

function updatePricingBreakdown() {
    if (!activeProperty) {
        return;
    }

    const monthlyRent = activeProperty.price;
    const serviceFee = monthlyRent * 0.1;
    const securityDeposit = monthlyRent;
    const totalDue = monthlyRent + serviceFee + securityDeposit;

    document.getElementById('monthlyRent').textContent = currencyFormatter.format(monthlyRent);
    document.getElementById('serviceFee').textContent = currencyFormatter.format(serviceFee);
    document.getElementById('securityDeposit').textContent = currencyFormatter.format(securityDeposit);
    document.getElementById('totalDue').textContent = currencyFormatter.format(totalDue);
}

function renderSimilarProperties(property) {
    const allProperties = Object.values(propertiesDatabase);

    const similar = allProperties
        .filter((candidate) => candidate.id !== property.id)
        .sort((a, b) => {
            const aScore = (a.type === property.type ? 2 : 0) + (a.location === property.location ? 1 : 0);
            const bScore = (b.type === property.type ? 2 : 0) + (b.location === property.location ? 1 : 0);
            return bScore - aScore;
        })
        .slice(0, 3);

    const similarSpaces = document.getElementById('similarSpaces');
    similarSpaces.innerHTML = similar.map((item) => `
        <article class="space-card" onclick="window.location.href='property-detail.html?id=${item.id}'">
            <div class="space-image">${item.featured ? '<span class="space-badge">Featured</span>' : ''}</div>
            <div class="space-content">
                <span class="space-type">${formatType(item.type)}</span>
                <h3>${item.title}</h3>
                <p class="space-location">${item.locationName}</p>
                <div class="space-details">
                    <span>${item.sqft.toLocaleString()} sq ft</span>
                    <span>${item.availabilityText}</span>
                </div>
                <div class="space-footer">
                    <div class="space-price">${currencyFormatter.format(item.price)} <span>/mo</span></div>
                    <a class="btn-text" href="property-detail.html?id=${item.id}" onclick="event.stopPropagation()">View details</a>
                </div>
            </div>
        </article>
    `).join('');
}

function initializeDateInput() {
    const dateInput = document.getElementById('moveInDate');
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const minDate = `${yyyy}-${mm}-${dd}`;
    dateInput.min = minDate;
    dateInput.value = minDate;
}

async function submitPropertyLead(event) {
    event.preventDefault();

    if (!activeProperty) {
        return;
    }

    const form = event.target;
    const payload = Object.fromEntries(new FormData(form).entries());

    const moveInDate = document.getElementById('moveInDate').value;
    const rentalPeriod = Number(document.getElementById('rentalPeriod').value || 1);
    const totalDue = activeProperty.price + (activeProperty.price * 0.1) + activeProperty.price;

    try {
        await fetch('/api/property-requests', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        alert(
            `Request submitted for ${activeProperty.title}.\n\n` +
            `Move-in: ${moveInDate}\n` +
            `Term: ${rentalPeriod} month(s)\n` +
            `Estimated due at booking: ${currencyFormatter.format(totalDue)}`
        );
    } catch (error) {
        alert(
            `Request captured for ${activeProperty.title}.\n\n` +
            `Connect this form to backend endpoint: /api/property-requests`
        );
    }

    form.reset();
    initializeDateInput();
    updatePricingBreakdown();
}

function shareProperty() {
    if (!activeProperty) {
        return;
    }

    const shareData = {
        title: `${activeProperty.title} | FillSpace`,
        text: `Check out this mid-term commercial listing on FillSpace.`,
        url: window.location.href
    };

    if (navigator.share) {
        navigator.share(shareData).catch(() => {});
        return;
    }

    if (navigator.clipboard) {
        navigator.clipboard.writeText(window.location.href).then(() => {
            alert('Listing URL copied to clipboard.');
        });
        return;
    }

    alert(`Share this URL: ${window.location.href}`);
}

function saveProperty() {
    if (!activeProperty) {
        return;
    }

    const savedIds = JSON.parse(localStorage.getItem('fillspace_saved_properties') || '[]');
    if (!savedIds.includes(activeProperty.id)) {
        savedIds.push(activeProperty.id);
    }
    localStorage.setItem('fillspace_saved_properties', JSON.stringify(savedIds));
    alert('Saved to your favorites.');
}

function contactOwner() {
    if (!activeProperty) {
        return;
    }

    alert(
        `Contact request sent to ${activeProperty.ownerName}.\n\n` +
        `In production, this would open secure in-app messaging.`
    );
}

function bootstrapPropertyDetail() {
    if (typeof propertiesDatabase === 'undefined') {
        return;
    }

    activeProperty = getPropertyFromQuery();
    renderHeader(activeProperty);
    renderGallery(activeProperty);
    renderOverview(activeProperty);
    renderAmenities(activeProperty);
    renderPrice(activeProperty);
    renderSimilarProperties(activeProperty);
    initializeDateInput();
    document.getElementById('propertyLeadId').value = activeProperty.id;

    const rentalPeriodSelect = document.getElementById('rentalPeriod');
    rentalPeriodSelect.addEventListener('change', updatePricingBreakdown);
    document.getElementById('propertyLeadForm').addEventListener('submit', submitPropertyLead);
}

document.addEventListener('DOMContentLoaded', bootstrapPropertyDetail);
