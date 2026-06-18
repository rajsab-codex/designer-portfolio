# TODO

- [x] Refactor Portfolio gallery:
  - [x] GridGallery autoplay every 4s for projects with 2+ images only
  - [x] Smooth fade transition, pause on hover + focus, resume on leave + blur
  - [x] Show navigation dots only for multi-image projects
  - [x] Ensure hover/focus pause works correctly
- [ ] Refactor modal image viewer:
  - [ ] Stop all grid autoplay immediately when modal opens (remove shared timer condition)
  - [ ] No autoplay in modal
  - [ ] Manual prev/next buttons + clickable dots
  - [ ] Keep current image visible until user changes it
  - [ ] Keyboard: Left/Right navigate images, Escape closes modal
- [ ] Accessibility:
  - [ ] Scope keyboard handlers to modal open state
  - [ ] Ensure focus management remains intact
- [ ] Fix any TS/React/Next/Image issues and run a successful build.
- [x] Upgrade Contact Form submission flow with EmailJS + success modal + WhatsApp deep link
  - [x] Install `@emailjs/browser`
  - [x] Implement EmailJS send in `components/Contact.tsx`
  - [x] Add success modal with WhatsApp/Close actions
  - [x] Add error handling (no form clear on failure)
  - [x] Document Netlify env vars: NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, NEXT_PUBLIC_EMAILJS_PUBLIC_KEY

