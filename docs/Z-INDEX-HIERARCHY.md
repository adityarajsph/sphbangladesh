# Z-Index Hierarchy Documentation

This document explains the z-index stacking order used in the SPH Bangladesh website to ensure proper layering of UI elements.

## Z-Index Values

| Element | Z-Index | Location | Purpose |
|---------|---------|----------|---------|
| **FloatingCTA** | `z-30` | `src/components/layout/FloatingCTA.jsx` | Floating action buttons (WhatsApp, Back to Top) |
| **Sticky Header Wrapper** | `z-[100]` | `src/app/layout.jsx` | Contains TopBar and Navbar, sticks to top |
| **Modal Overlay** | `z-[200]` | `src/components/ui/Modal.jsx` | Lead form modal, overlays entire page |
| **Mobile Menu Drawer** | `z-[9999]` | `src/components/layout/Navbar.jsx` | Full-screen mobile navigation, highest priority |

## Why This Order?

### 1. FloatingCTA (z-30)
- Needs to float above page content
- Should be below header when scrolling
- Lowest priority among overlays

### 2. Sticky Header (z-100)
- Must stay above all page content
- Should be below modals
- Hamburger button must be clickable on mobile

### 3. Modal (z-200)
- Overlays the entire page including header
- Should be below mobile menu
- Used for lead forms and important interactions

### 4. Mobile Menu (z-9999)
- Highest priority - must be visible when opened
- Full-screen overlay on mobile/tablet
- Cannot be blocked by any other element

## Common Issues Solved

### Issue: Mobile menu behind page content
**Solution:** Set mobile menu drawer to `z-[9999]` to ensure it's above everything

### Issue: Hamburger button not clickable
**Solution:** Set sticky header wrapper to `z-[100]` to ensure it's above page content

### Issue: Modal behind header
**Solution:** Set modal to `z-[200]` to ensure it overlays header but stays below mobile menu

## Development Guidelines

When adding new overlaying elements:

1. **Below page content:** Use `z-10` to `z-20`
2. **Above page content, below header:** Use `z-30` to `z-90`
3. **Above header, below modals:** Use `z-[101]` to `z-[199]`
4. **Above modals, below mobile menu:** Use `z-[201]` to `z-[9998]`
5. **Critical full-screen overlays:** Use `z-[9999]` or higher

**Important:** Always test on mobile devices to ensure touch targets are accessible!
