---
title: Two products, one design system
client: CrowdFarming
system: Oliva DS
order: 1
summary: How I rebuilt CrowdFarming's design system from the token layer up, so a consumer web app and a data-heavy back office could share one component library without forking it.
role: Design System Designer, owner of the multibrand semantic token layer and the Figma component library
team: 2 frontend engineers (CrowdFarming), 1 frontend engineer (Sngular), 1 system owner and governance lead, and me
scope: Public web app and back office
stack: Figma libraries, Style Dictionary, GitHub, CSS custom properties
cover: /images/crowdfarming-tokens.webp
coverAlt: "Pages from the Oliva token documentation: base to semantic mapping, the semantic colour naming anatomy, fluid typography across breakpoints and page spacing tokens."
---

## The challenge

Oliva, CrowdFarming's design system, had grown alongside the product and was no longer fit for what came next: more than one brand and more than one context. The public web app and the back office have very different needs. One sells to consumers; the other is a dense working tool full of tables and data.

The constraint mattered as much as the goal. The rebuild could not freeze delivery, and it had to keep the knowledge already built into the old system rather than start from zero.

## My role

I owned two things end to end: the **multibrand semantic token layer** and the **Figma component library**. The audit, design principles, workflow and contribution model were shaped together with the team. Governance was led by the system owner, and Sngular built the token engine from my token structure.

## Discovery: core or local?

Before building anything, we audited the foundations and component libraries of both the public web app and the back office. The question for every component was simple: is it **core**, shared by every product and owned by the system, or **local**, specific to one product and owned by that team?

That split decided what went into the rebuild. Components still in use stayed; one-off "snowflakes" were either absorbed into a core pattern or left local. It kept the new system small and honest about what it actually had to support.

<figure>
  <img src="/images/crowdfarming-governance.webp" alt="Oliva slides: the library architecture (Foundations, core components, additional components and brand assets), the design system workflow, the contribution flow and the hybrid governance model with design and development owners." loading="lazy" />
  <figcaption>Library architecture, workflow, contribution flow and the hybrid governance model.</figcaption>
</figure>

## The key decision: density that scales with the screen

The decision I'm proudest of is the token structure itself. Density is not a fixed set of values or a separate switch: it scales with screen size across four breakpoints, mobile, tablet, desktop and widescreen. The two products are the system's two brands, and each resolves its own spacing and sizing at every breakpoint in the semantic layer.

<figure class="diagram">
  <img src="/images/crowdfarming-diagram.webp" alt="Diagram: base tokens feed semantic tokens, which feed component tokens. Each product has its own Foundations library, swapped to change theme, and the breakpoint, part of each token's name, sets the density. The same components scale across mobile, tablet, desktop and widescreen." loading="lazy" />
  <figcaption>Oliva's token architecture: three tiers, one Foundations library per product.</figcaption>
</figure>

Base tokens hold the raw options and are unpublished: designers never pick them directly, only through the semantic layer in Foundations. Semantic tokens name intent (surface, text, spacing). Components only read semantic and component tokens, so they never need to know which product or screen size they are in.

This was before Figma supported multiple modes. Each product had its own Foundations library with the same token names, so changing theme meant swapping the Foundations library: every component, wired to those names, updated at once. Breakpoints are part of the token name itself.

That is what allows the higher density the data-heavy back office needs, without a second, compact set of components. Same components, same names, one library to maintain, and no fork to drift out of sync.

### A name that carries its context

Every semantic token reads left to right, from context to state, so anyone can tell where it belongs and what it does:

<p class="anatomy">olivads-light-color-action-content-primary-default<br />namespace · theme · category · role · type · variant · state</p>

The namespace separates the two products (`olivads` and `olivabackds`), and spacing and typography tokens carry the breakpoint in their name, as in `olivads-desktop-space-page-padding-md`. A base value such as `base-color-blue-450` is only ever reached through a name like this.

## From Figma to code

Figma stays the source of truth, and the path to code is automated, so a token change in design reaches both products without anyone retyping a value.

1. Tokens are defined in Figma, in one Foundations library per product, with base, semantic and component levels and the breakpoint in each name.
2. They are exported to JSON and versioned in GitHub.
3. Style Dictionary transforms them into CSS custom properties, one output per product.
4. Components in code consume those variables, so they never hold raw values.

## Rebuilding the Figma library

I rebuilt the library on the new token structure with two rules: QA first, and semantic tokens only. Base tokens aren't even published to designers, so no component can reference a raw colour or base value. Swapping the Foundations library in Figma re-themes every component at once, exactly as switching the CSS does in code.

The rebuild was open to the whole design team rather than done behind closed doors. Designers could follow it, test components as they landed and give feedback through the workflow we had agreed together. Every semantic token is documented in Foundations with its name, value, sample and usage note, per breakpoint.

<figure>
  <img src="/images/crowdfarming-components.webp" alt="The Oliva component sticker sheet in Figma: buttons, button sets, segmented controls, chips, links, alerts, tags and form inputs." loading="lazy" />
  <figcaption>The component sticker sheet: ready-made examples designers can paste into their files.</figcaption>
</figure>

<figure>
  <img src="/images/crowdfarming-foundations.webp" alt="Foundations documentation in Figma: semantic colour by role, typography for mobile, and page padding and gap tokens." loading="lazy" />
  <figcaption>Foundations in Figma: semantic colour, typography and spacing for mobile.</figcaption>
</figure>

## Outcome

CrowdFarming now ships faster and more consistently across both products. One component library serves the consumer app and the back office, and a change made once in the token layer reaches both.

A token system this structured is also what makes AI-assisted design and code generation reliable: a model can only use a design system well if its decisions are named, layered and machine-readable. That is where my current work on agentic design systems starts.
