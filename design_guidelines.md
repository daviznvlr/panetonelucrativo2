# Design Guidelines: Panetone Gourmet Lucrativo - Sales Landing Page

## Design Approach

**Reference-Based Strategy**: Drawing inspiration from premium food e-commerce (Eataly, Goldbelly) combined with digital course platforms (Skillshare, Teachable) - emphasizing appetizing visual presentation with strong conversion-focused design patterns.

**Core Principles**:
- Food-first visual storytelling with high-quality imagery
- Trust-building through social proof and detailed value demonstration
- Clear, compelling conversion path with strategic CTAs
- Warmth and accessibility matching Brazilian market expectations

## Typography System

**Font Families** (Google Fonts):
- Headlines: Playfair Display (700, 900) - elegant, premium feel for gourmet product
- Body/UI: Inter (400, 500, 600) - clean, highly readable for content

**Hierarchy**:
- Hero Headline: 4xl/5xl mobile, 6xl/7xl desktop, font-black
- Section Headlines: 3xl/4xl mobile, 5xl desktop, font-bold
- Subheadings: xl/2xl, font-semibold
- Body Text: base/lg, font-normal, leading-relaxed
- CTA Buttons: lg/xl, font-semibold, uppercase tracking-wide
- Feature Cards: lg headlines, base body

## Layout & Spacing System

**Tailwind Spacing Units**: Consistently use 4, 6, 8, 12, 16, 20, 24 for predictable rhythm

**Container Strategy**:
- Full-width hero and conversion sections
- Content sections: max-w-7xl for main content areas
- Text-heavy sections: max-w-4xl for optimal reading
- Section vertical padding: py-16 mobile, py-24 desktop

**Grid Patterns**:
- Benefits section: 1 column mobile, 2 columns tablet, 3 columns desktop
- Recipe showcase: 2 columns mobile, 3-4 columns desktop masonry-style
- Testimonials: 1 column mobile, 2 columns desktop

## Page Structure & Sections

### 1. Hero Section (Full viewport ~90vh)
- Large background image: Professional photo of golden, glistening gourmet panetone with festive ambiance
- Centered content overlay with semi-transparent backdrop blur
- Headline: "PANETONE GOURMET LUCRATIVO"
- Subheadline: "Transforme sua paixão por confeitaria em um negócio doce, lucrativo e irresistível!"
- Primary CTA button (xl size) with backdrop blur
- Trust badge: "35 Receitas Exclusivas + Estratégias Completas de Lucro"

### 2. Problem/Solution Section (py-20)
- Two-column layout (stacks on mobile)
- Left: Compelling problem statement with the exact copy provided
- Right: High-quality image of someone baking panetones
- Max-w-6xl container

### 3. What's Inside Section (py-24)
- Headline: "O Que Você Vai Receber"
- Grid of 9 feature cards (3x3 desktop, 1 column mobile) representing each chapter
- Each card: Icon, chapter title, brief description
- Standout card for "35 Receitas Exclusivas" - slightly larger/elevated
- Gap-6 between cards

### 4. Benefits Showcase (py-20, background treatment)
- 3-column grid (stacks mobile)
- Each benefit with custom illustration/icon
- Benefits: "Baixo Investimento Inicial", "Precificação Lucrativa", "Divulgação Simples"
- Short punchy descriptions under each

### 5. Recipe Preview Gallery (py-24)
- Headline: "Algumas das 35 Receitas Exclusivas"
- Masonry grid showcasing 6-8 panetone varieties with mouthwatering photos
- Each image card: Recipe name overlay on hover
- Serves as visual proof of variety and quality

### 6. Social Proof Section (py-20)
- Headline: "Veja Quem Já Está Lucrando"
- 2-column testimonial cards (1 column mobile)
- Each testimonial: Photo, name, quote, result metric
- Include 4-6 testimonials with specific revenue/client numbers

### 7. For Whom Section (py-16)
- Centered content, max-w-4xl
- Headline: "Este Guia é Para Você Se..."
- Checklist format with 6-8 qualifying statements
- Clear, encouraging tone

### 8. Guarantee/Risk Reversal (py-20, distinctive background)
- Centered badge/seal design
- Guarantee headline and terms
- Reinforces trust and reduces purchase friction

### 9. Final CTA Section (py-24)
- Prominent headline: "Comece Sua Jornada Lucrativa Hoje"
- Pricing display (large, clear)
- List of everything included (quick scan format)
- Extra-large CTA button
- Payment options/security badges below
- Countdown timer element (optional urgency)

### 10. FAQ Section (py-20)
- Accordion-style 6-8 questions
- Addresses common objections: investment needed, time required, technical skills, etc.

### 11. Footer (py-12)
- Contact information
- Privacy/terms links
- Social media icons
- Copyright notice
- Keep minimal and professional

## Component Library

**CTA Buttons**:
- Primary: Extra padding (px-8 py-4), large text, strong shadow, backdrop-blur when over images
- Secondary: Outlined variant, same sizing
- Hover states: Subtle scale (scale-105) and shadow increase

**Feature Cards**:
- Rounded corners (rounded-xl)
- Padding: p-6 to p-8
- Subtle shadow (shadow-lg)
- Hover: Gentle lift effect (translate-y with transition)

**Image Treatments**:
- Rounded corners throughout (rounded-lg to rounded-2xl)
- Subtle overlay gradients on hero images for text readability
- Aspect ratios: 16:9 for hero, 4:3 for food photos, 1:1 for testimonial portraits

**Testimonial Cards**:
- Border or subtle background differentiation
- Padding: p-6
- Quote marks styled as decorative element
- Customer photo: Small circular (w-16 h-16), positioned top-left or integrated

## Images Required

1. **Hero Background**: Professional, warm-lit photo of gourmet panetone(s) - artisanal presentation with festive decorations, shallow depth of field
2. **Problem/Solution Section**: Authentic photo of person in home kitchen baking/preparing panetones
3. **Recipe Gallery**: 6-8 high-quality photos of different panetone varieties (chocolate, fruits, nuts, etc.)
4. **Testimonial Photos**: 4-6 customer portrait photos (diverse, authentic-looking)
5. **Benefits Icons/Illustrations**: Simple, custom illustrations for low investment, pricing, and marketing concepts

## Accessibility & Polish

- All images include descriptive alt text in Portuguese
- Minimum touch target size: 44x44px for all interactive elements
- Form inputs (if any): Consistent height (h-12), clear labels, focus states
- Maintain 4.5:1 contrast ratio for all text
- Smooth scroll behavior for anchor links to sections

## Animation Strategy

**Minimal, purposeful animations only**:
- Fade-in on scroll for section headlines (once, subtle)
- CTA button pulse on hero (gentle, draws attention)
- Card hover lifts (transform transition)
- NO complex scroll-triggered animations, parallax, or loading animations

This design balances emotional appeal of premium food photography with clear, conversion-focused information architecture - creating a professional sales page that builds trust and drives action.