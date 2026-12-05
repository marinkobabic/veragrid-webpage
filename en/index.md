# Sanctions and PEP screening that fits your infrastructure – not the other way round.

> Sanctions, PEP, watchlist and adverse-media screening for banks and companies: self-hosted, private cloud or SaaS, multi-tenant, REST API, no Oracle licence.

VeraGrid covers the whole compliance path: name check, match review, four-eyes approval, ongoing monitoring and audit-proof evidence. Every architecture decision stays with you – database, hosting and tenancy model.

- **30+** years of engineering experience in the team
- **2** databases supported, one codebase
- **3** ways to run VeraGrid
- **5** data providers with seven feeds connected

Swiss made · Developed in Zurich

Web: https://www.veragrid.ch/en/ · info@veragrid.ch

## Screening platforms often force trade-offs that compliance and IT teams should not have to accept

- **Too many false positives:** Every unclear hit ties up an analyst. Without tunable search logic, every name variant becomes a ticket – and onboarding waits.
- **Technology lock-in:** A mandated database, cloud or runtime ties you to one vendor’s licences, roadmap and price list – all the more when the product changes owner.
- **Rigid tenancy:** Shared data stores blur isolation; separate installs per entity multiply operations and cost.
- **Opaque decisions:** Overwritten content and rule changes make it hard to prove why a decision was made.

## VeraGrid turns screening into a controlled, efficient and audit-ready process

- **Lower risk:** Sanctions, PEP, watchlist and adverse media in one pass – plus ongoing monitoring, so new exposure is caught after onboarding too.
- **Higher efficiency:** One workflow from request to approval: bulk import, accountable work queues with deadlines, decisions with recorded reasons.
- **Predictable cost and control:** No database licence lock-in, your choice of hosting, per-organisation plans and entitlements with transparent usage.
- **Audit-ready by default:** Every decision keeps its evidence, reasons and approvals; any case can be traced exactly as it was decided.

## Complete screening coverage – with every architecture decision left to you

### Fast, tunable name check

Enter a name, set the threshold (minimum match in per cent) and, if needed, a country reference – hits come from the search index in seconds, filterable by individual, company, vessel, PEP, sanction, crime and nationality. Exact, phonetic and fuzzy matching can be set separately for names, aliases and weak aliases. Fewer false positives, shorter onboarding times.

### No database lock-in

PostgreSQL by default – open source, no licence cost. Oracle Database is supported. Business code contains no vendor-specific SQL. No mandatory Oracle licences, no vendor lock-in.

### Deploy where you need it

Self-hosted, private cloud or managed SaaS – from the same container images, with a Helm chart for Kubernetes. You decide by regulation and cost, not by product limits.

### Multi-tenancy, your way

A shared database with logical separation or a dedicated database per organisation. People switch between organisations without signing in again – and never see anyone else’s data. For banks, corporate groups and service providers with many clients.

### Fits into your landscape

REST API for core banking, CRM, ERP and procurement, plus bulk import of customer and partner lists. Every row is either imported or reported back with its error. No interface project needed to get started.

### Traceable by design

Every check, decision, approval and access is recorded in the audit trail – with the person, the reason and before and after. Screening certificates document inputs, coverage and result. Answers for auditors and supervisors at the push of a button.

## AI is built in, but optional: you decide whether, where and with which model

The AI assistant is off by default. It is switched on per organisation, with a shared or an own provider – any OpenAI-compatible service, including a model running in your own data centre. VeraGrid works fully without AI.

- **Find and understand:** Ask in plain language: “Which hits have been waiting for more than a week?” – the assistant searches the records you may access and explains what it finds.
- **Explain processes:** How does approval work, which permission does a step need, what may only a person do? Answers right in the application instead of a manual.
- **Context of the open screen:** The assistant knows the open screen, record and active filters, opens any screen you may open and prepares routine tasks – by voice too.
- **Clear false positives faster:** Obvious false positives are pre-sorted by fixed, documented rules – not by the model. The analyst approves the list; every hit gets its own rationale and audit entry.

**Guardrails the system enforces:**

- The assistant has exactly your rights – no more
- Every change runs only after you confirm it, and is logged
- Match decisions, recommendations, approvals, policies and permissions stay with people
- An incomplete check is never presented as clean
- Daily and volume limits per organisation

With an external AI provider, personal data and licensed content are sent to that provider. Data processing and licences are therefore settled before switching it on – or you run the model yourself.

## One platform for the whole screening lifecycle

1. **Screen:** Individual check, name check or bulk screening of whole portfolios by file upload.
2. **Investigate:** Compare the hit with the profile, the risk spider chart (five indicators) and the relationship network.
3. **Decide:** Resolve hits with a reason and attach evidence. Recommendation and approval by different people – enforced by the system.
4. **Monitor:** Screen existing customers and partners continuously against new list versions; changes appear as alerts showing before and after.
5. **Prove:** Screening certificate, search history and audit trail – years later, exactly as known at the time of the decision.

Incomplete or failed checks are never reported as “no match”. Missing risk data is shown as “not available”, never as zero.

## For banks: Due diligence with the four-eyes principle

- Customers, beneficial owners, authorised representatives and related parties
- Ownership and control chains as a graph, with evidence on every link
- PEP assessment with roles, checklist and enhanced due diligence
- Work queues with owners, deadlines and escalation
- Add-on transaction analysis: explainable deviations from each account’s own history

## For companies: Onboard business partners safely

- Customers, suppliers, distributors and agents in one register
- Company-specific screening and decision policies
- Country risk from recognised public sources
- Bulk screening and ongoing monitoring of whole portfolios
- Business units and group companies cleanly separated

## See who stands behind a customer – and what is still unverified

Beneficial owners and controlling parties are recorded as a relationship graph, not as free text.

- **Ownership chain as a graph:** Owners and controlling parties with role, share and control type.
- **Evidence on every link:** Source, period and verification status per relationship – gaps stay visible, such as “not verified”.
- **Part of the customer file:** Ownership and control sit next to identity, screening, decisions and history of the same party.

![Screenshot of VeraGrid: the Ownership & control tab of a company with a relationship graph and a table of related parties showing role, share, control, period, evidence and verification status](https://www.veragrid.ch/assets/screens/ownership-control.jpg)

## Run VeraGrid where your risk, regulatory and cost requirements demand – from the same container images

- **Self-hosted** (Your data centre or Kubernetes): Helm chart included; Data never leaves your perimeter; PostgreSQL or your Oracle database.
- **Private cloud** (Your cloud account and region): You control network and access; Same images, same configuration; Built on open, standard building blocks.
- **Managed SaaS** (Operated for you): Fastest time to value; Operations, updates and list refreshes included; Move to self-hosted at any time.

## Multi-tenancy your way: a shared database with logical separation, or a dedicated database per organisation

- **A – Shared database, logical separation:** One application database; every record carries its tenant id and every access is filtered by it. Lean to operate – on Oracle too.
- **B – Database per organisation:** Every organisation gets its own database with its own login role, created automatically. Maximum isolation and an own address per organisation.

### Subcompanies for corporate groups

The companies of a group are run as separate organisations under a parent – each with its own members, rights and records.

- The platform creates subcompanies or lets the parent’s administrators do so, up to a set number
- Per subcompany: its own database or the parent’s database, separated by tenant
- A new subcompany takes over the parent’s kind, plan and licences
- The parent’s administrators see a subcompany’s records only with a membership there; creations and permission changes are logged

In both models provider content lives in its own database, separate from customer data. Access across organisations is only possible through explicit, logged grants.

## VeraGrid fits into your existing landscape instead of replacing it

Screen directly from account opening, supplier onboarding or a nightly portfolio run. Results follow the same case, approval and audit process as manual checks – and statuses flow traceably back to your systems.

- Name check with threshold, country reference, search sensitivity and filters
- Start and query screening runs for registered parties
- Bulk screening by CSV upload with status per job
- Match decisions including reason and evidence

## Supported data sources – provider-neutral and reproducible

You license the data directly from the provider of your choice; VeraGrid loads it, keeps every version and searches it in the index. A new provider is a new adapter – screens and rules stay untouched.

- **Dow Jones Watchlist:** Sanctions, PEPs with family members and close associates, other official lists and relationships between profiles.
- **Dow Jones Adverse Media Entities:** Companies with negative news coverage, for example on corruption, fraud or environmental offences.
- **Dow Jones State-Owned Companies:** State-linked companies with details on state ownership and control.
- **LSEG World-Check:** Sanctions, PEPs, other official lists and adverse media, including native-script names and links between people and companies.
- **dilisense:** Consolidated sanctions, PEP and debarment lists.
- **countryrisk.io:** AML risk score per country for country-risk assessment.
- **Public sources:** World Bank governance indicators and official country lists as a freely available basis for country risk.

Automatic retrieval over HTTPS or SFTP, full and delta files on a schedule. Corrections create new versions, so every record can be read as it was on a given date.

## Why banks and companies choose VeraGrid

A product from engineers with more than 30 years of experience – built for the cloud, your own data centre and the questions of auditors and regulators.

- **More than 30 years of engineering experience:** VeraGrid is backed by more than 30 years of software engineering experience. It shows in a clear modular architecture, automated tests for every change and a codebase designed for long-term maintainability.
- **Cloud-native from the ground up:** Container images and a Helm chart for Kubernetes: VeraGrid runs on any Kubernetes platform, in the cloud and in your own data centre – with the same images and the same configuration.
- **AI you control:** The AI assistant speeds up search and routine work, has exactly your rights and leaves every decision to a person. With a self-hosted model, no data leaves your organisation.
- **No vendor lock-in:** PostgreSQL instead of a mandatory licence, free choice of hosting and data provider, an open REST API. You can always switch – including from SaaS to self-hosting.
- **Audit-ready, not a black box:** Every decision is documented with evidence, rationale and approval and stays readable as it was at the time of the decision. Answers for auditors and regulators without searching.
- **Swiss made:** Developed in Zurich. With self-hosting, all data stays within your perimeter; in a private cloud, in your account and your region.

## Traditional screening software or VeraGrid?

| Criterion | Traditional on-premise solution | VeraGrid |
|---|---|---|
| Operation | Installed in your own data centre | Self-hosted, private cloud or SaaS – the same images |
| Database | Often requires Oracle | PostgreSQL (open source); Oracle supported |
| Tenants | One installation per institution | Shared database or a database per organisation |
| Name check | Fixed search logic | Exact, phonetic and fuzzy matching, tunable per name type |
| Go-live | Interface project per customer | REST API and bulk import from day one |
| Sign-in | User name and password | Passkeys (FIDO2) or password with a second factor |
| Evidence | Logs per module | One audit trail, screening certificates, state at decision time |

The left column describes typical traits of traditional installations, not a specific product.

## Security, governance and auditability are built in, not bolted on

- **Passkeys and MFA:** Phishing-resistant sign-in; the organisation can require passkeys.
- **Separation of duties:** Approver must differ from recommender – enforced on the server.
- **Tenant isolation:** Tenant-scoped data or dedicated databases; support access only by explicit grant.
- **Retention and privacy:** Governed deletion, legal holds and orderly offboarding of organisations.
- **No critical or high findings:** Every delivery is automatically scanned for known vulnerabilities – operating system, runtime and libraries. A release with critical or high findings is not delivered.
- **Analysed code, known components:** Static code analysis and a search for accidentally committed secrets on every change; every container image ships with a software bill of materials (SBOM).

## Key terms in sanctions and PEP screening

- **Sanctions screening:** Comparing customers, business partners and other parties against sanctions lists, for example from the UN, EU, SECO and OFAC, to detect prohibited business relationships.
- **PEP (politically exposed person):** A person holding a prominent public function, together with their family members and close associates. Relationships with PEPs require enhanced due diligence.
- **Watchlist screening:** Checking against further risk lists, for example lists from law-enforcement and supervisory authorities or debarment lists.
- **Adverse media:** Negative news coverage about a person or company, for example on corruption, fraud or money laundering.
- **False positive:** A hit caused only by a similar name that, after review, turns out to be a different person or company.
- **Four-eyes principle:** One person recommends a decision, a second, independent person approves it.
- **Ongoing monitoring:** Existing customers and partners are re-screened automatically whenever lists or profiles change.
- **Multi-tenancy:** Several organisations use the same installation while their data stays strictly separated.
- **Threshold:** Minimum match in per cent from which a profile is shown as a possible hit. A country reference raises the match but never creates a hit on its own.

## Frequently asked questions

### What is VeraGrid?

VeraGrid is software for sanctions, PEP, watchlist and adverse-media screening. Banks and companies use it to screen customers and business partners, investigate hits, approve decisions under the four-eyes principle, monitor their portfolio continuously and prove every check in an audit-proof way.

### Why should we choose VeraGrid?

Because VeraGrid combines complete screening with a free choice of database, hosting and tenancy model. The product is backed by more than 30 years of engineering experience; it is cloud-native yet runs just as well in your own data centre, offers an optional AI assistant with guardrails and documents every decision ready for audit.

### How is the security of the software checked?

Every change runs through static code analysis and a search for accidentally committed secrets. Before delivery, every container image is scanned for known vulnerabilities in the operating system, runtime and libraries; if it has critical or high findings, it is not delivered. Each image comes with a software bill of materials (SBOM).

### Who is VeraGrid for?

For banks, wealth managers and insurers as well as industrial and trading companies that must screen customers, suppliers and partners – and for service providers that run screening for several clients.

### Can VeraGrid run in the cloud and in our own data centre?

Yes. VeraGrid runs in your own data centre or on Kubernetes (Helm chart included), in your private cloud or as managed SaaS. All three use the same container images; moving from SaaS to self-hosted later is possible.

### Does VeraGrid need an Oracle database?

No. PostgreSQL is the default, open source with no licence cost. Oracle Database 19c+ is supported for organisations where it is the standard, but it is not required.

### Is VeraGrid multi-tenant?

Yes, in two models: a shared database in which every record carries its tenant id, or a dedicated database with its own login role per organisation. A person can belong to several organisations but always works visibly in exactly one. Corporate groups can run their companies as subcompanies under a parent, each with its own database or the parent’s.

### Is there an API?

Yes. VeraGrid offers a REST API for name check, screening runs, bulk screening by file and match decisions. The web interface itself uses the same API, so everything possible in the interface is also possible through the API.

### How are false positives reduced?

For full names, aliases and weak aliases you set separately whether matching is exact, phonetic or fuzzy. The threshold (minimum match in per cent), search sensitivity, a country reference and filters come on top.

### Which data sources are supported?

VeraGrid is provider-neutral and today loads Dow Jones (Watchlist, Adverse Media Entities and State-Owned Companies), LSEG World-Check, dilisense, countryrisk.io and public World Bank country-risk sources. Further providers are connected through an adapter.

### Can we switch from our current screening solution?

Yes. Customer and partner portfolios can be imported by file as bulk screening. VeraGrid can then run in parallel with your current solution until the results have been compared and signed off.

### Which sanctions lists are covered?

Sanctions lists come through licensed data providers such as Dow Jones, LSEG World-Check and dilisense. They cover the common official lists, including the UN, EU, SECO, OFAC and UK. The exact coverage depends on the licensed data product.

### How does ongoing monitoring work?

Customers and partners in the portfolio are screened against every new list version. New or changed hits appear as alerts showing before and after in the responsible person’s work queue, and are reviewed and approved like any other hit.

### Where is our data stored?

You decide: when self-hosted, all data stays in your data centre; in a private cloud, in your cloud account and region. With managed SaaS we operate VeraGrid for you. In every model, customer data is kept separate from provider content.

### Does VeraGrid use artificial intelligence?

Yes, as an optional AI assistant. It is off by default and switched on per organisation, with an OpenAI-compatible provider of your choice, including a self-hosted model. It helps find, explain and prepare, has exactly the rights of the signed-in person and runs changes only after confirmation. It never makes match decisions or approvals.

## Next step: see VeraGrid on your database and your hosting model

1. **Discovery workshop:** Your use cases, regulatory requirements, database and hosting standards.
2. **Pilot in your environment:** Deploy on your preferred database and platform, with your licensed content.
3. **Go-live and scale:** Onboard organisations and business units; extend to monitoring and transactions.

Let’s arrange a demo tailored to your infrastructure. info@veragrid.ch
