---
name: h5-campaign-handoff
description: Turn an H5 campaign prototype into a polished interactive demo with consistent visual identity, navigation and business states. Use for new H5 experiences and explicit redesigns after product readback. Skip exact copies, native apps, admin, utility pages and data edits.
metadata:
  studio-stages: "visual, interaction, preview, review"
  studio-keywords: "H5, campaign, playable demo, prototype handoff, 营销活动, 活动预览"
---

# From business prototype to playable campaign

## Freeze the rules

Read the brief, editable screens, arrows, notes and explicit brand constraints. Map each source key to a page, overlay, state or reference. Keep a short record in app.preserve of the offer, navigation promises, deadlines, limits and resource costs. Check that any invented mock numbers agree with the brief. Leave unresolved assumptions in the delivery notes. Design-time labels, annotations, placeholder geometry and the prototype grid stay on the board.

## Carry the prototype into HTML

Compare identical states before styling. Capture the initial balances, how they were earned, day-by-day progress, dates, labels, costs and routes. A previously claimed day must still be a claimed day. Never replace it with a welcome gift to explain the same balance. Use the same initial state in mock data. Check it before the first click, then assert the exact changes after success, cancel, retry and return.

- For a visual prototype, keep its approved subject, palette roles, type hierarchy, icon family, artwork, module order and first-view action placement. Reuse the selected style. Refine illustration detail, texture, responsive spacing and motion within this direction. Keep a visible route to rewards or other key destinations in the same view when the prototype has one. Do not push it below a taller hero.
- For a requested wireframe or explicit redesign, develop an independent visual language around the same business actions. Preserve the information hierarchy, labels, state meanings and discoverability of every primary route. Never import grey placeholder styling into a polished demo.
- In both cases, map each prominent action to its source and destination. Compare the first screen at 375px at the same state, then check a secondary page and an overlay. Resolve differences in content and action visibility before delivery.

## Finish the scene

Use the approved composition, or design one around the participation verb when a new direction is requested. Sketch the silhouette at thumbnail size. A visitor should recognize what they can do before reading instructions. Use an intentional viewing angle, a tangible object with crafted edge detail, one light source, atmospheric depth, layered occlusion and a restrained material palette. Make the object's physical behavior the main interaction. Give prominent display type its own lettering, distinctive proportions and legible contrast. Preserve approved assets. When art is missing, author reusable local illustrations with paths, gradients, texture, highlights and shadows. Vary silhouettes and internal detail across rewards. Replace emoji placeholders, stock dashboards, generic icon tiles and developer-facing copy.

Write a short artDirection specifying the focal object, assets, palette, type, motion and signature interaction. Use one coherent visual world from invitation through reward. Vary the scale, focal point and composition on secondary pages. Keep the shared style across all surfaces unless a new direction was explicitly requested. Color and glow alone cannot distinguish two campaigns.

## Implement the promise

- At 375px wide compose the first view around the action and visible value. Use a flexible height and reserve the navigation and safe area. Keep supporting content reachable by scrolling. Ensure primary actions remain tappable at 568, 664 and 812px heights. Start new routes at their intended scroll position.
- Connect the first touch to immediate tactile feedback, anticipation and a decisive reveal. Keep gesture alternatives accessible. Skip long transitions for reduced motion. Avoid permanent animation on every object.
- Keep one shared ledger. Derive the winning visual, the settled amount, collected art and history entry from one outcome. Vary repeated play with reproducible mock data. Lock rapid submissions and reject insufficient balances before spending. A cancellation or failed request consumes nothing. A successful retry commits once.
- Guard dependent actions until an asynchronous mutation settles. Disable the affected control and check the pending lock again in its handler, including across route changes. Do not show an insufficient balance from an outdated ledger. Clear locks on both success and failure. In every multi-step test, assert the settled value with an exact visible expect before navigating to a dependent action. Also test rapid input during settlement. Do not use fixed sleeps to hide races.
- Offer visible progress after return. Ensure every promoted affordance works. Supply a deterministic fresh-start flow per major feature. Assert a changed visible value after participation and on return. Exercise a negative path and recovery when relevant.

## Map the interaction to the tools

Start with render_preview_draft. Use each source screen key as screens[].source with a role and a short purpose. Each flow needs source, action, trigger, mutation, exit, failure and steps. Bind each step to a literal data-testid via target. Use a boolean click:true or an input string, then a separate target with the exact expected text in expect. Use real App.tsx and mock.json contents from the first draft. Only submit validate_preview after the playable draft and its review. Never send a placeholder flow to probe the schema.

## Review twice

On the playable draft compare the opening silhouette and action placement to the prototype. Keep the prototype’s crafted identity and distinct product silhouettes. If hiding the text leaves only generic boxes, redesign the scene. On the full demo inspect the entry, motion endpoint, result, secondary page, exit and repeated use. Verify one narrow-height view with real clicks when authorized. Distinguish static checks from observed browser results. Record concrete limitations in app.evidence and the final report.
