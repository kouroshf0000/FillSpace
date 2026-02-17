# FillSpace Backend System Documentation

## Overview
Complete user authentication and dashboard system for both tenants and property owners.

## System Architecture

### User Types
1. **Tenants** - Looking for commercial space
2. **Property Owners** - Listing commercial properties

### Authentication Flow
```
Visitor → Sign Up (Choose Account Type) → Create Account → Onboarding → Dashboard
        ↓
Visitor → Log In → Dashboard (based on account type)
```

## Files Created

### Authentication Pages
1. **login.html** - Login page with account type toggle
2. **signup.html** - Signup with account type selection
3. **auth.css** - Styling for all auth pages
4. **auth.js** - Authentication logic and user management

### Tenant Dashboard (To Be Created)
1. **dashboard-tenant.html** - Main tenant dashboard
2. **onboarding-tenant.html** - Tenant verification process
3. **tenant-profile.html** - Profile management
4. **tenant-bookings.html** - View and manage bookings

### Owner Dashboard (To Be Created)
1. **dashboard-owner.html** - Main owner dashboard
2. **onboarding-owner.html** - Property owner setup
3. **owner-listings.html** - Manage property listings
4. **owner-bookings.html** - View booking requests

## Features

### Tenant Features
- ✅ Credit check upload/request
- ✅ Business verification
- ✅ Background screening
- ✅ Payment method management
- ✅ Occupation and income information
- ✅ Booking history
- ✅ Saved properties
- ✅ Messages with owners

### Owner Features
- ✅ Multiple property listings
- ✅ Property details (name, description, location, price, amenities)
- ✅ Availability calendar
- ✅ Acceptable uses configuration
- ✅ Photo upload (stock photos provided)
- ✅ Booking requests management
- ✅ Tenant verification review
- ✅ Analytics and earnings

## Data Storage

### LocalStorage Structure
```javascript
{
  fillspace_users: [...],           // All user accounts
  fillspace_current_user: {...},    // Current logged in user
  fillspace_properties: [...],      // All properties
  fillspace_bookings: [...]         // All bookings
}
```

### User Object
```javascript
{
  id: 'user_12345',
  accountType: 'tenant' | 'owner',
  firstName: 'John',
  lastName: 'Doe',
  email: 'john@example.com',
  phone: '+1234567890',
  verified: false,
  profile: {
    // Tenant-specific
    occupation: '',
    annualIncome: 0,
    creditScore: 0,
    backgroundCheck: 'pending',
    
    // Owner-specific
    company: '',
    properties: []
  }
}
```

### Property Object
```javascript
{
  id: 'FS-XXX-XXX-XXXX',
  ownerId: 'user_12345',
  title: '',
  description: '',
  type: 'retail' | 'office' | 'event' | 'studio' | 'restaurant',
  location: '',
  fullAddress: '',
  price: 0,
  sqft: 0,
  availability: 'immediate' | '30-days' | '60-days',
  amenities: [],
  acceptableUses: [],
  photos: [],
  status: 'active' | 'pending' | 'rented'
}
```

### Booking Object
```javascript
{
  id: 'booking_12345',
  propertyId: 'FS-XXX-XXX-XXXX',
  tenantId: 'user_12345',
  ownerId: 'user_67890',
  moveInDate: '2026-03-01',
  rentalPeriod: 3,
  status: 'pending' | 'approved' | 'rejected',
  pricing: {
    monthlyRent: 3500,
    serviceFee: 350,
    securityDeposit: 3500,
    total: 7350
  }
}
```

## Next Steps for Full Implementation

### Phase 1: Core Dashboards ✅ (Next)
- Create tenant dashboard with verification
- Create owner dashboard with listings
- Implement onboarding flows

### Phase 2: Property Management
- Property creation form
- Photo upload system
- Availability calendar
- Amenities selector

### Phase 3: Booking System
- Booking request flow
- Payment integration (Stripe)
- Automated contracts
- Insurance integration

### Phase 4: Messaging & Notifications
- In-app messaging
- Email notifications
- SMS alerts
- Push notifications

### Phase 5: Verification Systems
- Credit check API integration
- Background check service
- Business verification
- Document upload

## Stock Photos Integration

Stock photo sources for properties:
- Unsplash (https://unsplash.com/)
- Pexels (https://pexels.com/)
- Free stock photo sites

Categories needed:
1. Retail storefronts
2. Office spaces
3. Event venues
4. Creative studios
5. Restaurant spaces
6. Pop-up shops

## Security Considerations

### Current (MVP)
- LocalStorage for demo
- Client-side validation
- Session management

### Production Requirements
- Backend API (Node.js/Python)
- PostgreSQL/MongoDB database
- JWT authentication
- HTTPS encryption
- Password hashing (bcrypt)
- CSRF protection
- Rate limiting
- Input sanitization

## API Endpoints (For Production)

### Authentication
- POST /api/auth/signup
- POST /api/auth/login
- POST /api/auth/logout
- POST /api/auth/refresh

### Users
- GET /api/users/me
- PUT /api/users/me
- POST /api/users/verify

### Properties
- GET /api/properties
- GET /api/properties/:id
- POST /api/properties
- PUT /api/properties/:id
- DELETE /api/properties/:id

### Bookings
- GET /api/bookings
- POST /api/bookings
- PUT /api/bookings/:id
- DELETE /api/bookings/:id

## Timeline

### Week 1: Authentication ✅
- Login/Signup pages
- User session management
- Basic authentication

### Week 2: Dashboards (In Progress)
- Tenant dashboard
- Owner dashboard
- Onboarding flows

### Week 3: Property Management
- Create listing form
- Edit/delete listings
- Photo management

### Week 4: Booking System
- Booking request flow
- Approval/rejection
- Calendar integration

### Week 5: Polish & Testing
- Bug fixes
- UI improvements
- Testing

## Demo Credentials (For Testing)

### Tenant Account
- Email: tenant@fillspace.com
- Password: demo1234

### Owner Account
- Email: owner@fillspace.com
- Password: demo1234

These will be auto-created in the system.
