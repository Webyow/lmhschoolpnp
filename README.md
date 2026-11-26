# Lions Montessori Signature Website

A standalone multi-page website rebuilt from the supplied Lions Montessori website archive.

## Design
- Brand-led colour palette sampled from the school's wordmark and crest: school blue, warm yellow, white and deep blue.
- Responsive desktop and mobile navigation with grouped dropdown menus.
- Full-screen three-image hero carousel with autoplay, arrows, pagination and pause control.
- Page title and breadcrumb banner above the content on every inner page.
- Admission enquiry modal that opens on the first visit in a browser tab, can be closed, and can be reopened from the header.
- Dedicated sections for school story, vision, mission, motto, academics, facilities, people, celebrations, gallery, admissions, documents and contact.
- Individual HTML pages for the 50 source-site sections/pages.
- Original school photos and supplied PDF documents retained.
- Gallery lightbox, keyboard escape close, mobile navigation and reduced-motion support.

## Run locally
Open `index.html`, or serve this directory with a local static server, e.g. `python -m http.server 8000`.

## Important before launch
- Verify contact numbers, working hours, school address, admission rules, staff designations and all page content with the school.
- The enquiry form opens a prefilled email to `lmhschool1988@gmail.com`; it does not save submissions to a database. Connect a secure backend or form service if enquiries must be stored and tracked.
- Verify the supplied PDF documents and update them where required.
- Test all links and layouts on real mobile devices before deploying.

This is a static front-end site. It does not include a CMS, server-side form handling, or a student/parent login portal.
