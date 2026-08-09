---
name: Chakhriya Korada Portfolio
description: An editorial navy-and-ice portfolio for a product designer and creative technologist.
colors:
  navy-950: "#071A2B"
  navy-800: "#0C2740"
  blue-500: "#3D7EA6"
  ice-blue: "#DCEAF2"
  off-white: "#F7F8F6"
  white: "#FFFFFF"
  text-primary: "#101820"
  text-secondary: "#60717D"
  border: "#D6DEE3"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(4rem, 8vw, 8.5rem)"
    fontWeight: 400
    lineHeight: 0.84
    letterSpacing: "-0.045em"
  interface:
    fontFamily: "Inter, sans-serif"
    fontSize: "clamp(1rem, 0.18vw + 0.97rem, 1.125rem)"
    lineHeight: 1.7
spacing:
  gutter: "clamp(20px, 4vw, 72px)"
  section: "clamp(80px, 11vw, 160px)"
layout:
  container: "90rem"
  grid: "12-column editorial concept, collapsing to one column below 768px"
motion:
  easing: "cubic-bezier(0.22, 1, 0.36, 1)"
  reveal: "fade-up and image mask reveals, once per viewport entry"
---

# Design System: Chakhriya Korada Portfolio

## Overview

The portfolio is an editorial evidence trail for recruiters and hiring teams. Navy fields establish focus; white and off-white surfaces give project imagery and long-form case studies room to breathe; ice blue marks action and navigation. The visual language is composed from type, image scale, whitespace, and subtle motion rather than atmospheric effects.

## Visual world

- **Navy 950** anchors the hero, contact close, and selected internship rhythm.
- **Navy 800** supports secondary dark surfaces and project evidence.
- **White / off-white** carry the reading experience and selected work.
- **Blue 500** is the single active accent for labels, controls, links, and focus.
- **Ice blue** is the light accent used on navy surfaces.
- No cloud video, cloud PNG, haze, parallax, pointer effect, WebGL, or decorative 3D layer is part of the homepage.

## Typography

Cormorant Garamond carries the hero, section titles, project titles, and other editorial statements. Inter carries navigation, metadata, body copy, controls, and technical detail. Display type uses clamp-based sizing and negative tracking; body text stays within a comfortable reading measure.

## Page structure

The homepage follows recruiter scanning order: Hero, Selected Work, Internship Experience, About, Capabilities, Education, Activities, Certificates, and Contact. Selected work uses alternating image-led rows instead of a uniform card grid. Education is a responsive list, activities retain their mobile disclosure behavior, and certificates retain the stacked carousel.

## Components and states

- The sticky header switches between navy-on-hero and translucent white-on-document states.
- Primary actions are ice-blue pills on navy and outlined navy controls on light surfaces, all at least 44px tall.
- Project imagery receives only a restrained 1.028 scale on fine-pointer hover.
- Skills are typography-led lists; icons are supporting recognition, not the layout structure.
- Contact is a single navy closing field with clean dividers rather than individual cards.
- Focus states use a visible blue outline. Reduced motion removes entrance and hover transitions while keeping content visible.

## Responsive behavior

Desktop uses an asymmetric two-column hero and alternating project rows within a 90rem container. At 1024px the grid tightens; below 768px the page becomes one column with 20–24px gutters, stacked project media, two-column fact/details groups where readable, and no absolute-positioned primary layout.
