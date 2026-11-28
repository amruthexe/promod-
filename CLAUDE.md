# Video Editor Portfolio — Media & Resume Enhancement

## Important Context


Name : Pramod

This is an **existing video editor portfolio website**. Do **not** rebuild the website from scratch.

The goal is to enhance the existing portfolio by adding the client's actual **video work and resume** while preserving the existing design system, layout, responsiveness, and functionality unless an improvement is clearly necessary.

I have already placed the client's media assets inside the project's **`resource/` folder**.

### Assets

- Look inside `resource/` and identify all available video files.
- Look inside `resource/` and identify the resume file.
- Use the **actual files from `resource/`**.
- Do not create placeholder videos, fake thumbnails, dummy resume content, or invented project information.
- Do not ask me to manually provide the filenames if you can inspect the `resource/` folder yourself.

---

# Apple Design Skill — REQUIRED

Use the installed **Apple Design Skill** when implementing these changes.

Follow Apple-inspired design principles:

- Minimal
- Elegant
- Premium
- Precise
- Clean typography
- Strong visual hierarchy
- Generous whitespace
- Subtle motion
- Refined interactions
- High-quality media presentation
- Responsive across desktop, tablet, and mobile
- Avoid unnecessary decoration
- Avoid excessive gradients, shadows, borders, or visual noise

The website should feel like a **premium creative professional's portfolio**, not a generic template.

Do not blindly copy Apple's website. Use the Apple Design Skill as the design and interaction quality reference while maintaining the portfolio's existing visual identity.

---

# 1. Add the Video Portfolio

Inspect all video files inside `resource/`.

Create or improve a dedicated **Video / Work / Showreel** section using the client's real videos.

### Video presentation

The videos should be treated as the primary content of the portfolio.

Use a visually impressive layout such as:

- Large featured/showreel video
- Supporting project videos
- Clean project cards or cinematic media tiles
- Strong thumbnail presentation
- Clear project titles
- Optional category/type labels where appropriate

Do not make the section look like a generic YouTube grid.

Prioritize **large visual storytelling and cinematic presentation**.

### Video interaction

Implement polished interactions:

- Smooth hover states
- Subtle scale/transform effects
- Elegant play controls
- Smooth transitions
- Clear loading states
- Video playback controls where appropriate
- Muted autoplay only when appropriate and respectful of browser policies
- Pause videos when they leave the viewport if autoplay is used
- Avoid multiple videos playing audio simultaneously

Use lazy loading and appropriate media handling so the portfolio remains performant.

---

# 2. Use the Actual Video Assets

Before implementing the UI:

1. Inspect the `resource/` folder.
2. Identify the video formats, dimensions, duration, and available files.
3. Determine which videos are best suited as:
   - Featured/showreel
   - Main portfolio projects
   - Supporting work
4. Use the real assets directly.

If thumbnails/posters are not available, create an elegant video presentation that can gracefully use the video's first frame or an appropriate generated/derived poster if the existing project setup supports it.

Do not invent project details that are not present in the provided assets or existing website content.

---

# 3. Add the Resume

Use the actual resume located inside `resource/`.

Add a polished **Resume / About / Experience** area to the portfolio.

The resume should be easy to discover without overpowering the portfolio.

Include an obvious CTA such as:

**View Resume**

and/or

**Download Resume**

The resume should open/download correctly.

If the resume is a PDF, provide a professional PDF viewing/downloading experience.

Do not modify the actual resume content unless absolutely necessary.

---

# 4. Resume Presentation

The resume CTA should fit naturally into the existing portfolio.

Possible placement:

- About section
- Hero secondary CTA
- Navigation
- Dedicated Resume section
- Contact section

Choose the placement that makes the most sense based on the **existing website structure**.

Do not add unnecessary sections simply to fit the resume.

---

# 5. Preserve the Existing Website

Before making changes, inspect the existing project carefully.

Understand:

- Existing page structure
- Components
- Routing
- Styling system
- Typography
- Colors
- Responsive behavior
- Animations
- Existing navigation
- Existing portfolio sections
- Existing reusable components

Then integrate the videos and resume into the existing architecture.

### Do NOT:

- Rebuild the entire website
- Replace the current design unnecessarily
- Remove existing sections without a strong reason
- Change unrelated functionality
- Introduce unnecessary dependencies
- Break existing responsive layouts
- Replace the existing typography system without reason
- Create a completely different visual identity

The new media should feel like it has **always belonged to the website**.

---

# 6. Apple-Level Interaction Quality

Use the Apple Design Skill to refine the experience.

Pay particular attention to:

### Motion

Use subtle, intentional animation:

- Fade/slide reveals
- Smooth hover transitions
- Gentle image/video scaling
- Section transitions
- Micro-interactions
- Smooth modal/video opening if used

Animations should feel natural and premium rather than flashy.

Avoid:

- Excessive bouncing
- Overly long animations
- Random parallax
- Excessive scroll effects
- Gimmicky transitions

### Typography

Use typography to establish hierarchy.

Prioritize:

- Large editorial-style headings
- Clear project titles
- Excellent spacing
- Strong readability
- Consistent font weights
- Responsive typography

### Spacing

Use generous whitespace.

Do not overcrowd the video section.

The media should have enough breathing room to feel premium.

---

# 7. Responsive Design

The video portfolio must work beautifully on:

- Large desktop
- Laptop
- Tablet
- Mobile

On mobile:

- Video cards should remain easy to browse
- Touch interactions should work naturally
- Text should remain readable
- Buttons should be comfortably tappable
- Video dimensions should adapt correctly
- No horizontal overflow
- Resume CTA should remain accessible

Do not simply shrink the desktop design.

Create an intentional mobile experience.

---

# 8. Performance

Because this is a video-heavy portfolio, performance is important.

Implement appropriate optimizations:

- Lazy-load videos that are not immediately visible
- Avoid loading every large video at once
- Use poster images where possible
- Prevent unnecessary video playback
- Optimize rendering
- Avoid layout shifts
- Keep animations performant
- Respect reduced-motion preferences where appropriate

The page should still feel fast despite containing video content.

---

# 9. Accessibility

Make the implementation accessible.

Include:

- Proper button labels
- Keyboard accessibility
- Visible focus states
- Appropriate contrast
- Meaningful text labels
- Accessible video controls
- Reduced-motion support
- Correct semantic HTML

Do not sacrifice accessibility for visual effects.

---

# 10. Content Rules

Use information that already exists in the project and the provided `resource/` assets.

Do not invent:

- Client names
- Company names
- Project descriptions
- Awards
- Experience
- Job titles
- Statistics
- Testimonials
- Fake project results

If some video information is unclear, keep the presentation visually clean rather than inventing details.

---

# 11. Visual Direction

The final result should communicate:

**Professional video editor + cinematic portfolio + premium Apple-level polish.**

Think:

> Minimal creative portfolio  
> + cinematic video presentation  
> + editorial typography  
> + refined motion  
> + Apple-quality interaction design

The videos should be the visual focus.

The interface should stay quiet and let the work speak.

---

# 12. Implementation Process

Follow this order:

### Step 1 — Inspect

Inspect the entire existing project and understand the architecture.

### Step 2 — Inspect Assets

Inspect `resource/` and identify:

- All videos
- Resume
- Any thumbnails/posters/images
- Relevant metadata

### Step 3 — Plan

Determine the best location and structure for:

- Video portfolio/showreel
- Resume CTA

### Step 4 — Implement

Integrate the assets using reusable components and the existing project architecture.

### Step 5 — Apply Apple Design Skill

Refine:

- Typography
- Spacing
- Motion
- Hover states
- Media presentation
- Responsive behavior
- Accessibility

### Step 6 — Test

Verify:

- All videos load/play correctly
- Resume opens/downloads correctly
- Mobile layout works
- Desktop layout works
- No broken links
- No console errors
- No overflow
- No broken existing functionality

### Step 7 — Final Polish

Review the entire page as if this were a **professional video editor's portfolio being presented to potential clients**.

Remove anything that feels generic, cluttered, unnecessary, or unfinished.

---

# Important Final Instruction

**Do not just add the videos and resume mechanically.**

Use the existing portfolio as the foundation and transform the media presentation into a polished, premium experience.

The final result should look **intentional, cinematic, minimal, modern, and professionally art-directed**.

Use the installed **Apple Design Skill** throughout the implementation.

Before finishing, inspect the result visually and make any necessary UI refinements so the new video portfolio and resume feel completely integrated with the existing website.