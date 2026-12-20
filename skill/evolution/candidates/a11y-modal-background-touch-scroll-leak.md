# Candidate: Modal Overlay Background Body Touch Scroll Leak

Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Displaying modal overlays without locking body scroll or setting touch action boundaries allows touch drag gestures inside the modal to scroll underlying page content; apply overflow hidden to document root and set overscroll-behavior contain.
Source Context: Design system modal dialog backdrop component
Evidence: Mobile browser user scrolling down terms of service modal unintentionally scrolled underlying product checkout form underneath backdrop.
