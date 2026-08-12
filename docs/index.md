---
title: Documentation Home
home: true
---

<section class="home-hero">
  <div class="home-copy">
    <h1>Understand every token.</h1>
    <p class="lede">Foundry Billing brings Azure AI Foundry inventory, usage analytics, PTU planning, and sync operations into one authenticated portal. These guides explain how the system works and how to run it with confidence.</p>
    <div class="hero-actions">
      <a href="development/">Start developing</a>
      <a href="architecture/">Explore the architecture</a>
    </div>
  </div>

  <figure class="system-map">
    <picture>
      <source media="(max-width: 820px)" srcset="images/architecture-overview-mobile.svg">
      <img src="images/architecture-overview.svg" alt="Foundry Billing architecture showing browser and Entra authentication, API endpoints and sync worker, PostgreSQL storage, and Azure discovery sources">
    </picture>
    <figcaption>
      <p><strong>System map</strong><span>Observe · synchronize · analyze</span></p>
    </figcaption>
  </figure>
</section>

<section class="pathways">
  <div class="pathways-intro">
    <h2>Follow the job in front of you.</h2>
    <p>Start with the workflow you need. Every guide is maintained alongside the source, infrastructure, and deployment configuration it describes.</p>
  </div>

  <nav class="guide-list" aria-label="Documentation pathways">
    <a class="guide-link" href="architecture/">
      <span>Understand</span>
      <span><strong>Architecture</strong><small>Trace components, data flow, authentication, storage, and sync.</small></span>
      <span aria-hidden="true">→</span>
    </a>
    <a class="guide-link" href="development/">
      <span>Build</span>
      <span><strong>Development guide</strong><small>Configure secrets, run Aspire, test changes, and manage migrations.</small></span>
      <span aria-hidden="true">→</span>
    </a>
    <a class="guide-link" href="api-reference/">
      <span>Integrate</span>
      <span><strong>API reference</strong><small>Inspect authentication, billing, inventory, analytics, and sync endpoints.</small></span>
      <span aria-hidden="true">→</span>
    </a>
    <a class="guide-link" href="deployment/">
      <span>Ship</span>
      <span><strong>Deployment guide</strong><small>Provision Azure infrastructure, configure Entra ID, and operate updates.</small></span>
      <span aria-hidden="true">→</span>
    </a>
    <a class="guide-link" href="ptu-calculator/">
      <span>Plan</span>
      <span><strong>PTU calculator</strong><small>Understand TPM inputs, sizing logic, pricing profiles, and caveats.</small></span>
      <span aria-hidden="true">→</span>
    </a>
  </nav>
</section>

<section class="coverage" aria-label="Documentation coverage">
  <div>
    <strong>Application</strong>
    <p>.NET 10 Minimal APIs, React with TypeScript, PostgreSQL, and the EF Core schema.</p>
  </div>
  <div>
    <strong>Azure integration</strong>
    <p>Foundry resource discovery, Azure Monitor metrics, Entra authentication, and managed identity.</p>
  </div>
  <div>
    <strong>Operations</strong>
    <p>Aspire development, Terraform deployment, Container Apps, sync behavior, and troubleshooting.</p>
  </div>
</section>
