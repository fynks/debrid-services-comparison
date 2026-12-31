<div align="center">
  <h1>⚡ Debrid Services Comparison</h1>

  <p>Compare 12 debrid services: pricing, 250+ file hosts, limits, policies, and tools.</p>

  <p>
    <a href="https://debridcompare.pages.dev"><img alt="Web App" src="https://img.shields.io/badge/Click_to_Open-Web_App_↗-green?style=for-the-badge&logo=google-chrome&logoColor=white"></a>
    <br><br>
    <a href="https://github.com/fynks/debrid-services-comparison/stargazers"><img alt="GitHub Stars" src="https://img.shields.io/github/stars/fynks/debrid-services-comparison?style=for-the-badge&logo=github"></a>
    <a href="LICENSE"><img alt="License" src="https://img.shields.io/github/license/fynks/debrid-services-comparison?style=for-the-badge"></a>
    <a href="#available-hosts"><img alt="Tracked Services" src="https://img.shields.io/badge/Services-12-4caf50?style=for-the-badge&logo=rocket&logoColor=white"></a>
  </p>

  <a href="https://debridcompare.pages.dev/"><img src="./public/images/og.png" alt="Interactive debrid services comparison web app showing side-by-side feature comparison, pricing, and host support tables with filtering and search capabilities" width="880" style="border-radius:8px"></a>

</div><br>

<div align="center">

**[Open the tool](https://debridcompare.pages.dev/) | [Choose a service](#choosing-the-right-service) | [Pricing](#pricing-comparison)
| [Service limits](#service-limits) | [Search hosts](#available-hosts) | [Tools & Apps](#tools-and-applications) | [FAQ](#faq)**

</div><br>

> [!IMPORTANT]
> Development is AI-assisted. Pricing, host support, and policies are checked by hand before anything is committed.

## Table of Contents

<details><summary>👉 Click to expand</summary>

- [What are Debrid Services?](#what-are-debrid-services)
  - [Key Benefits](#key-benefits)
  - [How It Works](#how-it-works)
- [Choosing the Right Service](#choosing-the-right-service)
- [Quick Start Guide](#quick-start-guide)
- [Pricing Comparison](#pricing-comparison)
- [Service Limits](#service-limits)
- [Available Hosts](#available-hosts)
  - [Complete Host List](#complete-host-list)
  - [Usenet Support](#usenet-support)
  - [Adult Hosts](#adult-hosts)
  - [Live Status](#live-status)
- [Policies](#policies)
- [Speed Test](#speed-test)
- [Tools and Applications](#tools-and-applications)
  - [🎬 Media Centers \& Streaming Apps](#-media-centers--streaming-apps)
  - [🔌 Streaming Add-ons](#-streaming-add-ons)
  - [📚 Media Management \& Automation](#-media-management--automation)
  - [📥 Download Managers](#-download-managers)
  - [🌐 Browser Extensions](#-browser-extensions)
  - [📱 Mobile Applications](#-mobile-applications)
  - [🔧 Proxy \& Infrastructure](#-proxy--infrastructure)
- [Community Resources](#community-resources)
  - [Reddit Communities](#reddit-communities)
  - [Guides](#guides)
  - [Useful Resources](#useful-resources)
- [FAQ](#faq)
- [Disclaimer](#disclaimer)
- [Contributing](#contributing)
- [Support This Project](#support-this-project)


</details>

## What are Debrid Services?

Debrid ("multi-hoster") services sit between you and hundreds of file hosts for a subscription. You hand over a link, torrent, or magnet; they hand back a direct download or stream link — fetched on demand or served from cache. Speed, cache coverage, and restrictions depend on the service, plan, host, and source.

### Key Benefits

- **Direct downloads** - skip many host-side waits, ads, and CAPTCHAs
- **One subscription** - hundreds of hosts instead of dozens of accounts
- **Remote torrent fetching** - the provider downloads to its own servers; privacy and seeding depend on its terms
- **Streaming-ready links** - work with media servers and add-ons
- **Cloud storage and caching** - space and retention vary by plan
- **API access** - for automation and third-party tools

### How It Works

<br>
<p align="center">
  <img src="public/images/flowchart.svg" alt="Flowchart showing a user giving a link or torrent to a debrid service, which may fetch supported content and return a link; speed and availability vary by provider and source" width="700">
</p>
<br>

## Choosing the Right Service

### Core Features Matrix

| Feature | Real-Debrid | AllDebrid | Premiumize | TorBox | Debrid-Link | LinkSnappy | Others |
|:--------|:-----------:|:---------:|:----------:|:------:|:-----------:|:----------:|:------:|
| **Torrent Support** | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ |
| **Usenet Access** | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | Platform Dependent |
| **Free Trial/Tier** | ❌ | ✅ <br> (7-day) | ❌ | ✅ | ❌ | ❌ | Varies |
| **API Access** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Mobile Apps** | 3rd-party | PWA | Official | Official | Web | Web | Varies |
| **Cloud Storage** | Temp cache | Temp cache | Yes | Yes | Temp cache | Temp cache | Varies |

<br>

### Quick Decision Matrix

| Your Priority | Recommended Service | See Details |
|:-------------|:-------------------|:-----------|
|**🏆 Best Overall / Stremio + Kodi** | **Premiumize** | [→ Pricing](#pricing-comparison) |
|**Lowest Price** | AllDebrid | [→ Pricing](#pricing-comparison) |
|**Usenet + Torrents** | Premiumize / TorBox Pro | [→ Usenet support](#usenet-support) |
|**Maximum Hosts** | LinkSnappy | [→ File Hosts](#available-hosts) |
|**Persistent cloud storage** | Premiumize | [→ Pricing](#pricing-comparison) |
|**Try Before Buy** | See [pricing](#pricing-comparison) | [→ Pricing](#pricing-comparison) |
|**Plex/Jellyfin Setup** | Premiumize | [→ Media Tools](#tools-and-applications) |
|**Legacy Cache / Niche Content** | Real-Debrid ⚠️ | [→ RD Warning](#real-debrid-2026-changes) |


<a id="torbox-note"></a>

> **Warning:** TorBox's Terms prohibit account/API-key sharing, and the service has had multiple outages. Review the current [Terms](https://torbox.app/policies/terms) and [status page](https://status.torbox.app/) before subscribing or renewing.

<details>
<summary><strong>🤔 Not sure? Choose by your situation</strong></summary>

<br>

**Choose Premiumize if:**
- ✅ You want the published 1 TB cloud-storage plan with WebDAV, FTP, SFTP, remote upload, and API access
- ✅ You prefer a one-year plan; the official page lists €69.99 / US$79.99 (VAT may apply)
- ✅ You use Usenet alongside torrents

**Choose AllDebrid if:**
- ✅ You want a 30-day recurring plan listed at €2.99 or a one-time 30-day plan at €3.99
- ✅ You want to try the 7-day free offer (SMS verification; new members; fair-use limits apply)

**Choose LinkSnappy if:**
- ✅ You need support for obscure file hosts
- ✅ Maximum host coverage is critical
- ✅ You download from many different sources

**Choose Real-Debrid if (⚠️ with caution):**
- ✅ You need legacy cache depth for older/niche content
- ✅ You're already subscribed and some 1080p content still works
- ❌ **Not recommended** as a primary service - copyright filtering blocks 50-70% of cached content as of June 2026

</details>
<br>

> [!TIP]
> **Not sure yet?** The **[file host list](#available-hosts)** and the [web tool](https://debridcompare.pages.dev/) are the fastest way to narrow it down.

<div align="right">

[(↑ Back to Top)](#table-of-contents)

</div>

---

## Quick Start Guide

### Three steps

#### 1. **Choose a service**
 - Undecided? **[Choosing the Right Service](#choosing-the-right-service)** narrows it down by use case
 - Compare **[pricing](#pricing-comparison)** and **[host support](#available-hosts)**

#### 2. **Sign up**
 - Create an account and copy your API key — most tools need it
 - Payment methods and activation times vary by provider

#### 3. **Start using it**
 - Add links or torrents from the web UI, a **[browser extension](#-browser-extensions)**, or a **[media tool](#tools-and-applications)**
 - Cached items are ready immediately; everything else depends on the service and source

> [!TIP]
> **First time?** Start with a free tier or trial ([TorBox](#pricing-comparison), [AllDebrid](#pricing-comparison)), or pay for a single month. Check limits and terms before renewing.

<div align="right">

[(↑ Back to Top)](#table-of-contents)

</div>

---

## Pricing Comparison

Prices change often. Check the provider's official page for the current offer, VAT, and regional fees before you pay.

### Price Comparison Table

| **Plan Duration** | **AllDebrid** | **Premiumize** | **Real-Debrid** | **TorBox** | **Debrid-Link** | **LinkSnappy** | **Mega-Debrid** | **Deepbrid** | **High-Way** | **World-Debrid** | **Torrin** | **Cocoleech** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Free / Trial** | [7-day trial¹](#footnote-1) | ❌ | - | [Free tier²](#footnote-2) | ❌ | ❌ | ❌ | Limited hosts only | [Limited Hosts³](#footnote-3) | [Free tier⁶](#footnote-6) | 3-day trial | 1 free download / 30 days |
| **7 Days** | ❌ | ❌ | - | - | ❌ | $4.99 USD | ❌ | ❌ | ❌ | - | - | - |
| **14 Days** | - | - | - | - | - | - | - | [€4.50](https://www.deepbrid.com/signup) | - | - | - | - |
| **15 Days** | [€2.99 (one-time)⁴](#footnote-4) | ❌ | €3.00 | - | €3.00 | ❌ | ❌ | - | ❌ | €2.49 (one-time) | - | - |
| **30 Days** | €2.99 recurring / [€3.99 one-time⁴](#footnote-4) | €9.99 / US$11.99 | €4.00 | Essential $3 / Standard $5 / Pro $10 | €4.00 | $12.99 USD | €4.00 | €4.99 | Basic €6.99 / Pro €9.99 / Unlimited €14.99[⁵](#footnote-5) | €2.79 recurring / €3.49 one-time | $2.99 / $5.99 / $11.99 | $14.99 (one-time) |
| **90 Days** | [€8.99 (one-time)⁴](#footnote-4) | - | €9.00 | - | €9.00 | $29.99 USD | €9.00 | €12.99 | - | €9.99 (one-time) | - | $29.99 |
| **180 Days** | [€15.99 (one-time)⁴](#footnote-4) | - | €16.00 | - | €16.00 | $54.99 USD | €16.00 | €19.99 | - | €14.99 (one-time) | - | - |
| **300 Days** | [€24.99 (one-time)⁴](#footnote-4) | - | - | - | €25.00 | ❌ | ❌ | ❌ | ❌ | €23.99 (one-time) | - | - |
| **365 Days / 1 Year** | ❌ | €69.99 / US$79.99 (€5.75 / US$6.57 per month) | - | Essential $33/yr / Standard $55/yr / Pro $110/yr⁸ | ❌ | ❌ | ❌ | €32.99 | Basic €69 / Pro €99 / Unlimited €149[⁵](#footnote-5) | - | $28.70 / $57.50 / $115 | $79.99 |
| **730 Days / 2 Years** | - | - | - | - | - | ❌ | ❌ | ❌ | ❌ | €44.99 (one-time) | - | - |
| **3 Years** | - | US$179.99 | - | - | - | ❌ | ❌ | ❌ | ❌ | - | - | - |

> [!NOTE]
> - <span id="footnote-1">**¹ AllDebrid Free Tryout**</span>: 7 days, SMS verification, new members only, subject to fair-use limits. [Official offer →](https://alldebrid.com/offer/)
> - <span id="footnote-2">**² TorBox Free Tier**</span>: The official page lists 1 concurrent slot, 10 downloads/month, a 10GB maximum download size, and 250Mbps. See current limits on [TorBox pricing](https://torbox.app/pricing).
> - <span id="footnote-3">**³ High-Way free access**</span>: Limited hoster access and free MB through forum activity. [Verify details →](https://high-way.me/pages/tariffs/)
> - <span id="footnote-4">**⁴ AllDebrid one-time plans**</span>: These plans are non-recurring; the recurring 30-day plan is separate. [Official offer →](https://alldebrid.com/offer/)
> - <span id="footnote-5">**⁵ High-Way plans**</span>: Monthly or yearly subscriptions. File host traffic per month: Basic 200GB, Pro 1TB, Unlimited fair use (unused volume rolls over, up to 400GB / 2TB); Usenet, torrents and the TV recorder do not count toward it. One-time traffic without expiry from €9.99/250GB; without a subscription it also pays for Usenet, torrents and TV, and finished downloads are deleted after 2 weeks. [Official tariffs →](https://cloud.high-way.me/tarife.php)
> - <span id="footnote-6">**⁶ World-Debrid free tier**</span>: Free account with 1 unlocked link per month, no credit card. The 30-day plan also exists as a monthly subscription; the other plans are one-time payments. Torrents are Premium only. [Official offer →](https://world-debrid.com/en/plans)
> - <span id="footnote-7">**⁷ Torrin plans**</span>: The table shows monthly prices. Seven-day, 15-day, yearly and lifetime options also exist; the public page does not list their prices. Self-hosting is free. [Official pricing →](https://torrin.app/#pricing)
> - <span id="footnote-8">**⁸ TorBox yearly billing**</span>: Essential $33/yr, Standard $55/yr, Pro $110/yr. Monthly prices are in the table. [Official pricing →](https://torbox.app/pricing)
>
> **Price legend:** A dash (-) means no price is listed for that term. Confirm current offers before purchase.

### Official pricing pages

Current prices live on the providers' own sites:

<details><summary>👉 Click to expand</summary>

| **Service** | **Official Pricing Page**                                                  |
| :---------- | :------------------------------------------------------------------------- |
| AllDebrid   | [alldebrid.com/offer](https://alldebrid.com/offer/)                        |
| Real-Debrid | [real-debrid.com/premium](https://real-debrid.com/premium)                 |
| TorBox      | [torbox.app/pricing](https://torbox.app/pricing)                           |
| Premiumize  | [premiumize.me/premium](https://www.premiumize.me/premium)                 |
| LinkSnappy  | [Official FAQ / pricing](https://linksnappy.com/index.php?act=faqs) |
| Debrid-Link | [debrid-link.com/premium](https://debrid-link.com/premium)                 |
| Mega-Debrid | [mega-debrid.eu/offres](https://www.mega-debrid.eu/index.php?page=offres)  |
| Deepbrid    | [Official homepage / pricing](https://www.deepbrid.com/home)                |
| High-Way    | [Official tariffs](https://cloud.high-way.me/tarife.php)                   |
| World-Debrid | [world-debrid.com/plans](https://world-debrid.com/en/plans)               |

</details><br>

**Jump to:** [Service limits](#service-limits) · [Host support](#available-hosts) · [Usenet](#usenet-support) · [Policies](#policies) · [Speed tests](#speed-test)

<div align="right">

[(↑ Back to Top)](#table-of-contents)

</div>

---

## Service Limits

Published slots, size caps, traffic caps, and IP rules. "Not stated" means no figure we could verify. Check the provider's site before buying.

| Service | Active slots | Max size | Traffic caps | IP / VPN | Free tier | API limits |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| AllDebrid | 30 active magnets (1,000 total) | Not stated | 18 hosts have daily quotas, for example Mega 250 GB | Any IP; datacenter blocked, VPN needs approval | 7 days or 25 GB, SMS verification | 12 requests/s, 600 requests/min |
| Real-Debrid | 100 active torrents | 2 TB | 72 hours to finish; no bandwidth cap | IP tracked, sharing flagged; VPS needs Remote Traffic | None | Not stated |
| TorBox | 1 / 3 / 5 / 10 by tier | 10 GB / 200 GB / 200 GB / 1 TB | Abuse floors 5 / 10 / 20 / 30 TB per month | No IP restrictions | 10 downloads/month, 24h cooldown | Not stated |
| Premiumize | Not stated | 1 TB cloud storage | 1,000 points max (1 point = 1 GB), +100 points/day | API keys and links work from any IP | None | Not stated |
| Debrid-Link | 20 active torrents | 1 TB per torrent, 2,500 files | 50 uncached torrents/day, 400 GB/day | Any IP | None | Not stated |
| LinkSnappy | Not stated | Not stated | Data limits on a few hosts only | Links locked to generating IP; VPN allowed | None | Not stated |
| Mega-Debrid | 20 simultaneous downloads | 500 GB (auto-split at 200 GB) | 100 downloads/day | Not stated | Test quota on signup | Not stated |
| Deepbrid | 50 active torrents | 200 GB max download | Unlimited bandwidth | VPN allowed on premium | 5 links/day | Not stated |
| High-Way | 20 / 40 / 80 by tier, 10 without a plan | 300 GB torrent | 200 GB / 1 TB / fair-use host traffic (unused rolls over to 400 GB / 2 TB) | Not stated | Limited hosts | Not stated |
| World-Debrid | Not stated | Not stated | Not stated | Not stated | 1 link/month | Not stated |
| Torrin | 1 / 2 / 4 / 8 by tier | 50 GB / 100 GB / 250 GB / 1 TB | 500 GB / 2 TB / 4 TB / 8 TB uncached ingest per month | Server-side VPN, IP never exposed | 3-day trial | Not published for the hosted service |
| Cocoleech | Not stated | Not stated | Per-hoster daily quotas, 2 GB to unlimited | VPN included; no account sharing | 1 download per 30 days for eligible accounts | Not published |

<div align="right">

[(↑ Back to Top)](#table-of-contents)

</div>

---

## Available Hosts

<div align="center">

> **💡 Tip:** The [**web app ↗**](https://debridcompare.pages.dev) adds search, filters, and side-by-side comparison.

</div><br>

Real-Debrid's cache is affected by copyright filtering; see [2026 changes](#real-debrid-2026-changes) and [TorrentFreak](https://torrentfreak.com/real-debrids-renewed-piracy-crackdown-follows-corporate-restructuring/).

Rapidgator may appear as supported for TorBox, but it is frequently marked offline; see [issue #34](https://github.com/fynks/debrid-services-comparison/issues/34) for details.

> **Warning:** Deepbrid users report downloads capped to a single connection that cannot resume, and some hosts listed as supported, such as Rapidgator, may not work. See [issue #43](https://github.com/fynks/debrid-services-comparison/issues/43) for details.

> **Warning:** Torrin users reported file-hoster links failing; the provider reports a fix and most hosts worked on retest. See [issue #45](https://github.com/fynks/debrid-services-comparison/issues/45) for details.


### Complete Host List

Every supported host, with a checkmark for each service that handles it.

<details>
<summary><strong>👉 Show the full list</strong></summary><br>


| **Service Name** | **TorBox** | **Premiumize** | **AllDebrid** | **Deepbrid** | **Real-Debrid** | **High-Way** | **Mega-Debrid** | **Debrid-Link** | **LinkSnappy** | **World-Debrid** | **Torrin** | **Cocoleech** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1Fichier | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 4Chan | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| 4Shared | ✅ | ❌ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ |
| 123Pan | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Abcnews | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Acast | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| AkiraBox | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Alfafile | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ✅ | ✅ | ✅ |
| Annas archive | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Anonfiles | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Aparat | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Apkadmin | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Archive.org | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Audi-mediacenter | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Audioboom | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Audiomack | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Baidu video | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Bayfiles | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Bbc | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Bilibili | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Bluesky | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Brupload | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ |
| Buenastareas | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Bunkr | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Buzzheavier | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Calameo | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Camdemy | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Castbox | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Catbox | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Cc.com | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Chilloutzone | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Cinemassacre | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| CivitAI | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Clicknupload | ✅ | ✅ | ❌ | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ | ✅ | ❌ | ✅ |
| Cloudvideo | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Clubic | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Comedy central | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Dagbladet | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Dailymail | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Dailymotion | ✅ | ❌ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Dailyuploads | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ | ✅ | ❌ | ✅ | ✅ | ✅ |
| Darkibox | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Data nodes | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ |
| Datafilehost | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Datavaults | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Dctp | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Ddownload | ✅ | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ |
| Depositfiles | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Deviantart | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Discord | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Docker Hub | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Dotsub | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Downup | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ |
| Driveseed | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Drop | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Drop.download | ❌ | ✅ | ❌ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ |
| Dropapk | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Dropbox | ✅ | ❌ | ✅ | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Dropgalaxy | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ |
| Dropmefiles | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Easybytez | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Ebaumsworld | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Elitefile | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ |
| Emload | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ✅ | ❌ | ✅ |
| Exload | ❌ | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ |
| Extmatrix | ✅ | ✅ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Facebook | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Fastbit | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ |
| Fastfile | ❌ | ✅ | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| File-upload | ❌ | ❌ | ✅ | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ |
| File.al | ❌ | ✅ | ✅ | ❌ | ✅ | ❌ | ❌ | ✅ | ❌ | ✅ | ✅ | ✅ |
| File4safe | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Fileaxa | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ |
| Fileblade | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Filecat | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Filecrypt | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Filedot | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ✅ | ✅ | ✅ |
| Filefactory | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ | ✅ | ✅ | ✅ |
| Filefox | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| FileJoker | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ✅ |
| Filenext | ❌ | ✅ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Filepress | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Fileq | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Filer | ✅ | ✅ | ❌ | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ | ✅ | ❌ | ✅ |
| Filerio | ❌ | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ |
| Files.vc | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Filesmonster | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Filespace | ✅ | ❌ | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ | ❌ | ✅ | ✅ | ✅ |
| Filestank | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Filestore | ✅ | ✅ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ | ❌ | ✅ |
| Filextras | ❌ | ✅ | ❌ | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ |
| Filezip | ❌ | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ |
| Filezz | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Fireget | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Flix555 | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Formula1 | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Foxnews | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Free | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Fuckingfast | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ |
| Gamersyde | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Gamestar | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Gigapeta | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ | ❌ | ✅ | ✅ | ❌ |
| Github | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Gofile | ✅ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ✅ | ❌ | ✅ |
| Google | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Google drive | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ |
| Hexupload | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ | ✅ | ✅ | ✅ |
| Hitfile | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ | ✅ | ✅ |
| Hot4share | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ |
| Hotlink | ❌ | ✅ | ❌ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Hubcloud | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Hubdrive | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| HuggingFace | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Hulkshare | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Icerbox | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Icloud drive | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Idnes | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Imgbb | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Imgur | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Indishare | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ |
| Instagram | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Isra | ✅ | ✅ | ✅ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Issuu | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Izlesene | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Jamendo | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Jumploads | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ |
| K2s | ❌ | ❌ | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ | ✅ |
| Kaggle | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Karrierevideos | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Katfile | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Keep2Share | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ |
| Kenfiles | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Khanacademy | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Kick | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Kickstarter | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Koofr | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Krakenfiles | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Kshared | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ |
| Lcp | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Loom | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Mangadex | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Mediaccc | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Mediafire | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Mega | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Megadb | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Megaload | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Megaup | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Mixcloud | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Mixdrop | ✅ | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ | ✅ | ❌ | ✅ | ✅ | ❌ |
| ModelScope | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Modsbase | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Mp4upload | ❌ | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ |
| Myspass | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Nbcsports | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Ndtv | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Nexusmods | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Nfl | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Niconico | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Nitroflare | ✅ | ❌ | ❌ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ✅ |
| Nytimes | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Oboom | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Odatv | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Odnoklassniki | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Ok.ru | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Ollama | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Pan baidu | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Panopto | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Pcloud | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Pikpak | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Pillowcase | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Pinterest | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Pixeldrain | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ | ✅ | ❌ | ❌ |
| Prefiles | ❌ | ❌ | ✅ | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ | ✅ | ✅ | ✅ |
| Pyvideo | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Qiwi | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Radiotunes | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Rapidgator | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Rapidrar | ✅ | ✅ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Reddit | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Rootz | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Rte | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Rtve.es | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Ruhd | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Rutube | ✅ | ❌ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Ruutu | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Safedock | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Salefiles | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Scribd | ✅ | ❌ | ✅ | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ | ✅ | ✅ | ❌ |
| Send | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ |
| Sendit | ❌ | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Sendspace | ✅ | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Sharemods | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Silkfiles | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Simfileshare | ❌ | ❌ | ✅ | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Slideshare | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Smotri | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Snapchat | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Solidfiles | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Soundcloud | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Steam | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Steam (video) | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Stream.cz | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Streamable | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Streamtape | ✅ | ✅ | ✅ | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ |
| Subyshare | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Swisstransfer | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Syncs | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Sztv | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Takefile | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Teachertube | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Telebruxelles | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Telegram | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Terabox | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Terabytez | ✅ | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ |
| Tezfiles | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ | ✅ | ❌ | ✅ | ❌ | ✅ |
| Tiktok | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Tlc | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Transfer.it | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Transfernow | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Trilulilu | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Tumblr | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Turbobit | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Tusfiles | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Tv4 | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Tweakers | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Twitch | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Twitter | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Up4ever | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Upload42 | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ |
| Uploadbank | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ |
| Uploadbox | ❌ | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ |
| Uploadboy | ❌ | ✅ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Uploadgig | ❌ | ✅ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ✅ |
| Uploadhaven | ✅ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ |
| Uploadrar | ❌ | ✅ | ✅ | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ | ✅ | ✅ | ❌ |
| Uploady | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ✅ | ✅ | ❌ | ✅ | ❌ | ✅ |
| Uptobox | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ |
| Upvid | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Userscloud | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Usersdrive | ❌ | ✅ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ |
| Veoh | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Verystream | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Vev | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ |
| Vidoza | ❌ | ✅ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Vidspot | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Viking file | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Vimeo | ✅ | ❌ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Vk | ✅ | ✅ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Voe | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Vup | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Wayupload | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Webofstories | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Webshare | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Webtoon | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Wipfiles | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ |
| Workupload | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |
| World-files | ❌ | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ | ✅ | ❌ | ✅ | ✅ | ✅ |
| Worldbytez | ✅ | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Worldstarhiphop | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Wupfile | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Wupfile / salefiles | ❌ | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Wushare | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Xboxclips | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Xiaohongshu | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Yandex disk | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Yandex video | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Youku | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Youtube | ✅ | ❌ | ❌ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| ZeroFS | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Total** = 269 | **143/269** | **47/269** | **111/269** | **80/269** | **83/269** | **25/269** | **84/269** | **44/269** | **11/269** | **49/269** | **37/269** | **51/269** |



<br>
</details>
<br>

> [!TIP]
> - **Search**: `Ctrl+F` (Windows/Linux), `Cmd+F` (Mac)
> - **Totals**: the bottom row shows each service's host count
> - **Legend**: ✅ supported, ❌ not supported
<br>



<div align="right">

[(↑ Back to Top)](#table-of-contents)

</div>

---

### Usenet Support

Usenet runs on its own network — no peers, no seeding. Speed, completion, retention, and logging depend on the news provider, your plan, and the articles requested.

| Service | AllDebrid | TorBox | Premiumize | Real-Debrid | Debrid-Link | LinkSnappy | Mega-Debrid | Deepbrid | High-Way | World-Debrid | Torrin | Cocoleech |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Usenet** | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ | ✅ | ❌ |


---

### Adult Hosts

> Support varies. Some services exclude adult content for legal/policy reasons.

👉 [See Detailed Adult Host Support](./Adult-hosts.md)

---

### Live Status

Hosts go up and down constantly — these are the official status pages.

| **Service**     | **Live Host Status Page**                                                         |
| :-------------- | :-------------------------------------------------------------------------------- |
| **AllDebrid**   | [alldebrid.com/status/](https://alldebrid.com/status/)                            |
| **Real-Debrid** | [real-debrid.com/compare](https://real-debrid.com/compare)                        |
| **Premiumize**  | [premiumize.me/services](https://www.premiumize.me/services)                      |
| **LinkSnappy**  | [linksnappy.com/myaccount/status](https://linksnappy.com/myaccount/status)        |
| **TorBox**      | [torbox.app/hosters](https://torbox.app/hosters) · [status.torbox.app](https://status.torbox.app)                                  |
| **Debrid-Link** | [debrid-link.com/webapp/status](https://debrid-link.com/webapp/status)            |
| **Mega-Debrid** | [mega-debrid.eu/hosters](https://www.mega-debrid.eu/index.php?page=hosters) |
| **Deepbrid**    | [deepbrid.com/status](https://www.deepbrid.com/status)                            |
| **High-Way**    | [cloud.high-way.me/service-status.php](https://cloud.high-way.me/service-status.php) |
| **World-Debrid** | [world-debrid.com/statut](https://world-debrid.com/en/statut)                    |
| **Torrin**      | [status.torrin.app](https://status.torrin.app)                                    |
| **Cocoleech**   | [Host availability and quotas](https://members.cocoleech.com/hosts)              |


<div align="right">

[(↑ Back to Top)](#table-of-contents)

</div>



## Policies

Official *Terms*, *Privacy*, *Refund*, and *Support* pages — the source of truth. Refund rules differ by provider, so read the current policy before you pay.

| **Service** | **Terms** | **Privacy** | **Refund Policy** | **Support/Contact** |
| ----------- | --------- | --------- | ----------------- | ------------------- |
| AllDebrid | [Terms](https://alldebrid.com/tos/) | [Privacy](https://alldebrid.com/privacy/) | [Within 14 days if no data was downloaded](https://alldebrid.com/tos/) | [Contact](https://alldebrid.com/contact/) |
| Real-Debrid | [Terms](https://real-debrid.com/terms) | [Privacy](https://real-debrid.com/privacy) | [Unused accounts: up to 7 days](https://real-debrid.com/terms) | [Support](https://real-debrid.com/support) |
| LinkSnappy | [Terms](https://linksnappy.com/tos) | [Privacy](https://linksnappy.com/privacy-policy) | [Refund policy](https://linksnappy.com/refund-policy) | [Support](https://support.linksnappy.com/support/tickets/new) |
| TorBox | [Current Terms](https://torbox.app/policies/terms) | [Current Privacy Policy](https://torbox.app/policies/privacy) | [Terms / refund provisions](https://torbox.app/policies/terms) | [Support](https://support.torbox.app/) |
| Debrid-Link | [Terms](https://debrid-link.com/tos) | [Privacy](https://debrid-link.com/privacy) | [Unused accounts: up to 14 days](https://debrid-link.com/tos) | [Contact](https://debrid-link.com/contact) |
| Premiumize | [Legal](https://www.premiumize.me/legal#tos) | [Privacy](https://www.premiumize.me/privacy) | [All sales final; new-customer goodwill refund within 14 days](https://www.premiumize.me/legal#refund) | [Help](https://www.premiumize.me/help) |
| Mega-Debrid | [Conditions](https://www.mega-debrid.eu/index.php?page=conditionsutilisation&lang=en) | [Privacy](https://www.mega-debrid.eu/index.php?page=privacy) | No public refund terms verified | [Help](https://help.mega-debrid.eu/) |
| Deepbrid | [Terms](https://www.deepbrid.com/page/terms) | [Privacy](https://www.deepbrid.com/page/privacy) | [Refund policy](https://www.deepbrid.com/page/refund-policy) | [Helpdesk (login required)](https://www.deepbrid.com/helpdesk) |
| High-Way | [Terms](https://high-way.me/help/terms) | [Privacy](https://high-way.me/help/privacy-policy) | [14-day withdrawal information](https://high-way.me/help/widerrufsbelehrung/) | [Contact](https://high-way.me/help/contact/) |
| World-Debrid | [Terms](https://world-debrid.com/en/terms) | [Privacy](https://world-debrid.com/en/privacy) | [Within 14 days if no link was unlocked](https://world-debrid.com/en/terms) | [Support](https://world-debrid.com/en/support) |
| Torrin | [Terms](https://torrin.app/terms) | [Privacy](https://torrin.app/privacy) | [No refunds (all sales final)](https://torrin.app/terms) | [Email](mailto:contact@torrin.app) |
| Cocoleech | [Terms](https://members.cocoleech.com/terms) | [Privacy](https://members.cocoleech.com/privacy) | [No refund after use; unused purchases reviewed](https://members.cocoleech.com/refund-policy) | [Support](https://members.cocoleech.com/support) |

*Some support portals require an account*

<div align="right">

[(↑ Back to Top)](#table-of-contents)

</div>

---

## Speed Test

Speed varies by location, time of day, target host load, and your ISP routing. Test before committing to a long-term plan.

### Official Speed Tests

Test straight from each provider's own servers:


| **Service**     | **Speed Test Page**                                                          |
| :-------------- | :--------------------------------------------------------------------------- |
| **Real-Debrid** | [real-debrid.com/speedtest](https://real-debrid.com/speedtest)               |
| **Premiumize**  | [premiumize.me/speedtest](https://www.premiumize.me/speedtest)               |
| **TorBox**      | [torbox.app/speedtest](https://www.torbox.app/speedtest)                     |
| **Debrid-Link** | [debrid-link.com/webapp/speedtest](https://debrid-link.com/webapp/speedtest) |
| **Mega-Debrid** | [mega-debrid.eu/network](https://www.mega-debrid.eu/index.php?page=network)  |

### Run your own test

<details>
<summary>👉 Click to expand</summary>


1. **Choose a common test file** (e.g., a Linux ISO or public benchmark file) available on multiple hosts.
2. **Use the same network and device** for all tests to ensure consistency.
3. **Clear cache and cookies** between sessions or use private browsing.
4. **Run 3 tests per service** and calculate the average speed.
5. **Test during peak and off-peak hours** to gauge performance variability.

</details>
<br>

*Advertised "unlimited" speeds can still hit fair-use or soft caps under heavy use*

<div align="right">

[(↑ Back to Top)](#table-of-contents)

</div>

---

## Tools and Applications

> [!TIP]
> **New to debrid tools?** Start with:
> - 🎬 **Stremio** + **Comet** or **AIOStreams** for easy streaming
> - 📦 **Debrid Media Manager** for library organization
> - 🌐 **Browser extensions** for quick link unrestricting
> - 🏠 **DUMB** for a full self-hosted debrid media server stack
> - 🔁 **Riven** for automated Plex/Jellyfin library management
>
---

### 🎬 Media Centers & Streaming Apps

*Main frontends for watching debrid content*

| App | Platforms | Debrid Support |
| :--- | :--- | :--- |
| **[Stremio](https://www.stremio.com/downloads)** | Windows, macOS, Linux, Android, Android TV, iOS (limited; full app in select regions) | ✅ Via Add-ons |
| **[Kodi](https://kodi.tv/)** | Windows, macOS, Linux, Android, iOS, Fire TV | ✅ Via Add-ons |
| **[Plex](https://www.plex.tv/)** | All platforms | ✅ Via Zurg/Rclone |
| **[Jellyfin](https://jellyfin.org/)** | All platforms | ✅ Via Zurg/Rclone |
| **[Infuse](https://firecore.com/infuse)** | Apple platforms | ✅ Via WebDAV |

<br>

### 🔌 Streaming Add-ons

*Stream straight into Stremio and other players*

| Add-on | Description |
| :--- | :--- |
| **[Torrentio](https://torrentio.strem.fun/)** | Most popular Stremio add-on; simple setup, reliable debrid integration with cached links first |
| **[AIOStreams](https://github.com/Viren070/AIOStreams)** | Consolidates multiple Stremio add-ons into one with advanced filtering &amp; sorting |
| **[Comet](https://github.com/g0ldyy/comet)** | Cache-first debrid search; often delivers cleaner results than Torrentio |
| **[MediaFusion](https://github.com/mhdzumair/MediaFusion)** | Universal add-on for Movies, Series, Sports &amp; Live TV; supports private trackers via Jackett |
| **[Jackettio](https://github.com/arvida42/jackettio)** | Integrates Jackett with debrid for private tracker support inside Stremio |
| **[StremThru](https://github.com/MunifTanjim/stremthru)** | Wraps Stremio add-ons, proxies streams and manages debrid libraries across services |
| **[Annatar](https://github.com/g0ldyy/annatar)** | Self-hosted media discovery add-on with advanced search capabilities |


<br>

### 📚 Media Management & Automation

*Organize and automate your library*

| Tool | Description |
| :--- | :---------- |
| **[Debrid Media Manager](https://debridmediamanager.com/)** | Web UI to browse, manage, and stream your debrid torrent library with Trakt integration |
| **[CineSync](https://github.com/sureshfizzy/CineSync)** | Automated media organization and symlink manager for Plex/Jellyfin/Emby with Bazarr support |
| **[zurg](https://zurg.debridmediamanager.com/)** | Every debrid account and Usenet in one folder that Plex, Jellyfin, Emby and Infuse read like a normal drive; mount it with Rclone. The [public release](https://github.com/debridmediamanager/zurg-public) is Real-Debrid only; nightlies with every supported debrid service and Usenet are for sponsors |
| **[rex](https://rex.debridmediamanager.com/)** | Media server that owns no files: any source (zurg, Stremio add-ons or your own app) in every Plex app, with nothing to download or scan; free for personal use |
| **[Rclone](https://rclone.org/)** | Mounts Zurg/debrid WebDAV storage as a local drive; use VFS cache for optimal Plex performance |
| **[Riven](https://github.com/rivenmedia/riven)** | Automated media manager; symlinks debrid content into organized Plex/Jellyfin libraries - replaces Sonarr/Radarr workflow |
| **[CLI-Debrid](https://github.com/godver3/cli_debrid)** | Lightweight CLI-based debrid downloader and media manager; alternative to Riven |
| **[DUMB](https://github.com/I-am-PUID-0/DUMB)** | Docker all-in-one stack (Zurg + Rclone + Riven + Plex/Jellyfin); best for beginners building a full debrid server |
| **[Sonarr](https://sonarr.tv/) / [Radarr](https://radarr.video/)** | Automated TV/Movie downloaders; use with debrid via CLI-Debrid or custom scripts |

<br>

### 📥 Download Managers

*Automate and manage your debrid downloads*

| Tool | Description |
| :--- | :---------- |
| **[RDT Client](https://github.com/rogerfar/rdt-client)** | Web-based torrent client for Real-Debrid, AllDebrid, and Premiumize with Sonarr/Radarr integration |
| **[Decypharr](https://github.com/sirrobot01/decypharr)** | Modern debrid download manager with web UI; supports multiple services and automated workflows |
| **[Seanime](https://github.com/5rahim/seanime)** | Self-hosted anime media server with AniList integration and auto-download features |
| **[pyLoad](https://github.com/pyload/pyload)** | Free and open-source download manager supporting 100+ file hosts with plugin system |
| **[JDownloader](https://jdownloader.org/)** | Popular download manager with extensive host support and automatic link extraction |

<br>

### 🌐 Browser Extensions

*Unrestrict links without leaving the browser*

| Tool | Description |
| :--- | :---------- |
| **[Magnetar](https://github.com/ArrCee76/magnetar)** | Open-source browser extension for adding magnet/torrent links to debrid services; supports RD, AD, DL, PM, TB |
| **[Real-Debrid Torrent Plugin](https://chromewebstore.google.com/detail/real-debrid-extension/oefkkgfcahbeccgckjgbnfclcmnjgidg)** | One-click torrent adding with context menu integration for Chrome and Firefox |
| **[AllDebrid Helper](https://alldebrid.com/tools/)** | Quick link unrestrict with clipboard monitoring and browser notifications |
| **[Deepbrid Extension](https://chromewebstore.google.com/detail/deepbrid-%E2%80%93-browser-extens/ampccappllebdaplacfcopfdgofmohmh)** | Browser extension for easy link unrestricting and download management |
| **[World-Debrid Extension](https://chromewebstore.google.com/detail/world-debrid/ccegpimidfpanbifnoonpjlgainfjloi)** | Official extension for Chrome and [Firefox](https://addons.mozilla.org/firefox/addon/world-debrid/); adds a button next to compatible links and magnets |

<br>

### 📱 Mobile Applications

*Access your debrid service on the go*

| App | Platform | Description |
| :-- | :------- | :---------- |
| **[Syncler](https://syncler.net/)** | Android | Streaming app with native debrid support |
| **[Unchained](https://github.com/LivingWithHippos/unchained-android)** | Android | Community-driven Real-Debrid app for managing downloads |
| **[Debrify](https://github.com/varunsalian/debrify)** | Android, Android TV, iOS, Windows, macOS, Linux | Open-source personal media hub with a built-in player |
| **[Ferrite](https://github.com/Ferrite-iOS/Ferrite)** | iOS, iPadOS | Open-source media search engine with debrid support |
| **[AllDebrid App](https://alldebrid.com/m/)** | All browsers (PWA) | Official AllDebrid PWA for link management and downloads |
| **[TorBox PWA](https://torbox.app/)** | All browsers (PWA) | TorBox's official Progressive Web App |
| **[Premiumize Web](https://www.premiumize.me/features)** | Web | Official cloud and feature information; a current native-app download page was not verified |
| **[VLC for iOS](https://www.videolan.org/vlc/download-ios.html)** | Android, iOS | Free media player; [Android download](https://play.google.com/store/apps/details?id=org.videolan.vlc) and [official iOS download](https://www.videolan.org/vlc/download-ios.html) |

<br>

### 🔧 Proxy & Infrastructure

*Self-hosting and infrastructure tools*

| Tool | Description |
| :--- | :---------- |
| **[MediaFlow Proxy](https://github.com/mhdzumair/mediaflow-proxy)** | High-performance proxy designed for debrid streaming; bypass IP restrictions and ISP throttling |
| **[Rclone](https://rclone.org/)** | Mounts debrid WebDAV storage as local drive; use with VFS cache for optimal Plex/Jellyfin performance |
| **[DavDebrid](https://github.com/arvida42/davdebrid)** | Lightweight WebDAV bridge for debrid services; simple alternative to Zurg for basic mounting |

<div align="right">

[(↑ Back to Top)](#table-of-contents)

</div>

---


## Community Resources

For questions, corrections, and broken links, use the subreddits below or the project's GitHub issues.

### Reddit Communities

*Support, news, and discussion*

- [r/Piracy](https://www.reddit.com/r/piracy) - General piracy discussion and guides
- [r/RealDebrid](https://www.reddit.com/r/RealDebrid) - Real-Debrid support and updates
- [r/AllDebrid](https://www.reddit.com/r/AllDebrid) - AllDebrid discussion
- [r/Premiumize](https://www.reddit.com/r/Premiumize) - Premiumize users
- [r/TorBoxApp](https://www.reddit.com/r/TorBoxApp) - TorBox community and support
- [r/debridmediamanager](https://www.reddit.com/r/debridmediamanager) - DMM support and tutorials
- [r/StremioAddons](https://www.reddit.com/r/StremioAddons) - Stremio add-ons and configuration
- [r/Addons4Kodi](https://www.reddit.com/r/Addons4Kodi) - Kodi add-ons and debrid integration
- [r/SynclerApp](https://www.reddit.com/r/SynclerApp) - Syncler streaming app discussion
- [r/seedboxes](https://www.reddit.com/r/seedboxes) - Seedbox and debrid comparisons
- [r/usenet](https://www.reddit.com/r/usenet) - Usenet and debrid discussion
- [r/DataHoarder](https://www.reddit.com/r/DataHoarder) - Data archiving and storage
- [r/aiostreams](https://www.reddit.com/r/aiostreams/) - AIOStreams help and configuration
- [r/Nuvio](https://www.reddit.com/r/Nuvio/) - Open-source player for Stremio add-ons
- [r/DebridVault](https://www.reddit.com/r/DebridVault/) - Debrid Vault and Eclipse media apps


### Guides

*Setup guides*

- [Viren070 Guides](https://guides.viren070.me) - Stremio and debrid setup guides
- [Stremio Perfect Setup](https://luckynumb3rs.github.io/stremio-perfect-setup/) - Beginner guide to Stremio with debrid and AIOStreams


### Useful Resources

*Guides, tools, and service monitoring*

- [Awesome Debrid](https://github.com/debridmediamanager/awesome-debrid) - Curated list of tools and resources
- [StreamStack](https://streamstack.media/) - Debrid streaming setup guides and tools
- [Savvy Guides](https://savvyguides.wiki/) - Step-by-step tutorials for debrid media server setups
- [Stremio Addons Directory](https://stremio-addons.net/) - Community-driven directory of Stremio add-ons
- [LeechListing](https://leechlisting.com/) - Tools and resources for debrid and Usenet automation
- [TorrentFreak](https://torrentfreak.com/) - News and updates
- [GitHub Issues](https://github.com/fynks/debrid-services-comparison/issues) - Report questions, corrections, and broken links
- [Is Real-Debrid Down](https://debridmediamanager.com/is-real-debrid-down-or-just-me) - Service status checker
- [Real-Debrid Terms of Service](https://real-debrid.com/terms) - Official account-use, sharing, and service terms
- [TorBox Help Center](https://support.torbox.app/en/) - Official limits, features, and troubleshooting
- [TorBox Post-Mortems](https://github.com/TorBox-App/torbox-post-mortems) - Official write-ups of the April and June 2026 outages
- [open-alldebrid](https://github.com/pierre-emmanuelJ/open-alldebrid) - OpenAPI spec of the AllDebrid API with SDKs

<div align="right">

[(↑ Back to Top)](#table-of-contents)

</div>

---

## FAQ

<details>
<summary><strong>What exactly is a debrid service?</strong></summary>

A **debrid service** (also called a "multi-hoster") is a paid middleman between you and file hosts or torrent swarms. Submit a supported link or magnet, get back a direct download or stream link — served from cache or fetched on demand. That can skip host-side waits, but nothing is guaranteed: speed, cache coverage, ads, and limits vary by service, plan, host, and source.

</details>

---

<details>
<summary><strong>Which debrid service should I start with?</strong></summary>

See [Choosing the Right Service](#choosing-the-right-service).

> ⚠️ **Real-Debrid:** copyright filtering has cut its cache, and its terms require personal use with no account or link sharing. See [2026 changes](#real-debrid-2026-changes), the [official terms](https://real-debrid.com/terms), and the [TorBox note](#torbox-note).

</details>

---

### Real-Debrid: 2026 changes

<details>
<summary><strong>⚠️ What's happening with Real-Debrid in 2026?</strong></summary>

Since May 2026, Real-Debrid has run a **keyword-based content filter** that blocks cached files whose names contain common release tags (WEB-DL, WEBDL, WEBRip, AMZN, NF, CR, YTS, RARBG, and others). In Stremio, Kodi, and other apps this shows up as "File was removed from debrid service due to copyright infringement".

**Key facts (sourced from [TorrentFreak](https://torrentfreak.com/real-debrids-renewed-piracy-crackdown-follows-corporate-restructuring/), Reddit communities, and RD's own statements):**

- **Confirmed by Real-Debrid:** The filtering is a compliance measure under the EU's Digital Services Act (DSA) and French law (LCEN), responding to keyword lists from "trusted flaggers" (per Article 16 of the DSA)
- **Corporate restructuring:** RD's parent company XT Network converted from SARL to SAS on May 7, 2026, with founders replaced by holding companies - days before the crackdown. RD says the restructuring is unrelated to the filtering
- **50–70% library loss:** [ElfHosted's LitterBox tool](https://litterbox.elfhosted.com/) found that most users lost 50–70% of their cached libraries. Stremio users were hit less hard than Plex/Jellyfin/Emby users with Sonarr/Radarr
- **4K vs 1080p:** The filter primarily targets files with "WEB-DL", "WEBRip", "AMZN" etc. in the filename. 1080p releases are less likely to use these naming patterns, so many 1080p streams still work while 4K/HDR streams are heavily affected
- **New torrents blocked:** Users report that even newly added torrents are automatically flagged as infringing and cannot be cached
- **Silent treatment:** RD's official social media has been silent for over 6 months. The r/RealDebrid subreddit removed its megathread and now requires moderator approval for all posts
- **Privacy policy:** Downloaded links are erased within one month; site requests are stored for one year. [Official privacy policy](https://real-debrid.com/privacy)
- **Account sharing:** Terms say accounts are for personal use, connections are recorded to detect sharing, and account or generated-link sharing may lead to suspension. [Official terms](https://real-debrid.com/terms)

**Current state (June 2026):** Real-Debrid still works for some content (particularly 1080p non-WEB releases and older/niche cache), but its reliability for mainstream streaming is severely degraded.

**Current alternatives:** **Premiumize** (strong hosters/seeders, Usenet, 1TB cloud storage) is the most commonly recommended replacement on Reddit and community guides. **AllDebrid** is a popular budget alternative. Some power users run multiple services in parallel for redundancy.

</details>

---

<details>
<summary><strong>Is there a free tier or trial available?</strong></summary>

Free tiers and trials change often. Current offers are in the [pricing comparison](#pricing-comparison) (footnotes ¹, ² and ⁶), and free-tier limits for every service are in the [service limits](#service-limits) table.

</details>

---

<details>
<summary><strong>Do debrid services support torrents?</strong></summary>

For a supported magnet or torrent, a debrid service may fetch it using its own infrastructure and return a direct link. This can keep your client IP out of peer traffic for that fetch, but it is not anonymity: account, request, and connection data may still be processed under the provider’s policies. Seeding behavior depends on the service and plan.

| | Traditional P2P | Via Debrid |
|---|---|---|
| **Speed** | Depends on peers, ISP, and network | Depends on provider, plan, source, and network |
| **IP exposure** | Your client IP may be visible to peers | The provider may make the peer request; this is not a privacy guarantee |
| **Seeding required** | Depends on client and torrent settings | Depends on provider and plan |

**Services with torrent support:** AllDebrid, Deepbrid, High-Way, Mega-Debrid, Premiumize, Real-Debrid, TorBox, Torrin, World-Debrid (Premium only) ✅  
**No torrent support:** LinkSnappy ❌

</details>

---

<details>
<summary><strong>Which debrid services support Usenet?</strong></summary>

- ✅ **TorBox Pro** - Full Usenet support included
- ✅ **Premiumize** - Full Usenet support with 1 TB cloud storage
- ✅ **High-Way** - Usenet included in all plans (25 connections, 50 with Unlimited)
- ✅ **Deepbrid** and **Torrin** - Usenet/NZB support

**No Usenet support:** AllDebrid, Cocoleech, Debrid-Link, LinkSnappy, Mega-Debrid, Real-Debrid, World-Debrid ❌

Usenet is a separate decentralised network: no P2P exposure, no seeding, consistent speeds. Worth considering if DMCA-driven cache removals keep biting.

</details>

---

<details>
<summary><strong>What is torrent caching / "instant" availability?</strong></summary>

Cached items come back immediately. Uncached ones have to be fetched first, so completion time and availability vary by provider, plan, and content. An add-on’s **⚡** marker is that add-on's own indicator, not a guarantee of availability or instant playback. Real-Debrid's cache coverage has been significantly reduced by its ongoing copyright filter.

</details>

---


<details>
<summary><strong>How do I use a debrid service with Stremio?</strong></summary>

1. Sign up for a debrid service and generate an **API key** from your account dashboard
2. In Stremio, install an add-on such as **Torrentio**, **AIOStreams**, or **Comet**
3. Paste your API key during the add-on configuration and click **Install**
4. Cached links will appear marked with ⚡ when you search for content

AIOStreams can query several debrid providers at once, which widens cache coverage.

</details>

---

<details>
<summary><strong>How do I use a debrid service with Kodi?</strong></summary>

1. Sign up for a debrid service
2. In Kodi, open your add-on's **Account** or **Debrid** settings section
3. Authorise your account - usually via a device code on the debrid website
4. Most popular Kodi add-ons and builds support Real-Debrid, AllDebrid, and TorBox natively

</details>

---

<details>
<summary><strong>Can I use a debrid service with Plex or Jellyfin?</strong></summary>

Yes. The most common setup:

1. Use **Zurg** to mount your debrid library as a WebDAV filesystem
2. Use **Rclone** (with VFS cache) to mount it as a local drive on your server
3. Point Plex or Jellyfin at the mounted directory as a local media library
4. Optionally use **Riven** or **CLI-Debrid** for automated Sonarr/Radarr-style library management with symlinks

The result is a media server with effectively unlimited storage, backed by your debrid account.

</details>

---

<details>
<summary><strong>Can I share my debrid account?</strong></summary>

Policies vary by service:

- **TorBox** - See the [central terms and downtime note](#torbox-note) and review its current [Terms](https://torbox.app/policies/terms).
- **Real-Debrid** ❌ - Terms say the account is for personal use, connections are recorded to detect sharing, and account/generated-link sharing may lead to suspension ([official Terms](https://real-debrid.com/terms))
- **AllDebrid / Premiumize / Debrid-Link** ⚠️ - Check each service's current Terms of Service

</details>

---

<details>
<summary><strong>Are debrid services legal?</strong></summary>

The legal status of a service and a particular use depends on jurisdiction, content, authorization, and other facts. This comparison is informational, not legal advice. Read the provider’s terms and consult qualified counsel for a specific situation.

We do not endorse copyright infringement. See our [Disclaimer](#disclaimer).

</details>

---

<details>
<summary><strong>Do debrid services offer refunds?</strong></summary>

Refund terms differ and are conditional. For example, the linked official policies include unused-account refund windows for AllDebrid (14 days), Real-Debrid (7 days), and Debrid-Link (14 days); LinkSnappy and Deepbrid publish separate conditions. See the [Policies table](#policies) and read the provider’s terms before purchase.

</details>

---

<details>
<summary><strong>Where can I get community support?</strong></summary>

| Community | Link |
|:----------|:-----|
| r/debrid | https://www.reddit.com/r/debrid/ |
| r/StremioAddons | https://www.reddit.com/r/StremioAddons/ |
| r/Piracy | https://www.reddit.com/r/Piracy/ |
| Real-Debrid Forum | https://forum.real-debrid.com/ |
| GitHub Issues | https://github.com/fynks/debrid-services-comparison/issues |

</details>

<div align="right">

[(↑ Back to Top)](#table-of-contents)

</div>

---

## Disclaimer

> [!IMPORTANT]
> This is an **independent, community-maintained comparison guide**. We are not affiliated with any debrid service.

This guide is kept current, but the debrid landscape moves fast. Keep in mind:

- **Services change often**: pricing, host support, refunds, and features move constantly — check official sites before buying.
- **Final cost may vary**: exchange rates, regional taxes, and payment fees can change what you actually pay.
- **Data accuracy**: community-sourced; uptime and feature availability are not guaranteed.
- **No affiliation**: this project is independent and not affiliated with any listed service.
- **Use your own judgment**: test with a short-term plan before committing.
- **Not legal advice**: laws vary by jurisdiction — review local law and the provider's terms.

> [!IMPORTANT]
> **This is an open-source, community-maintained guide. It does not endorse or promote unauthorized file sharing.**

<div align="right">

[(↑ Back to Top)](#table-of-contents)

</div>

---

## Contributing

**Found something wrong? Fix it — or open an issue.**

Useful contributions:

- ✅ **Price updates** - with a link to the source
- ✅ **Host support changes** - hosts added or removed
- ✅ **Broken links** - outdated or wrong links
- ✅ **Policy updates** - terms, refunds, feature changes
- ✅ **Tool additions** - know a good debrid tool?
- ✅ **UX improvements** - better ways to present the data

> All PRs are checked against official sources before merging.

**[📖 See Contribution Guidelines →](./CONTRIBUTING.md)**

<div align="right">

[(↑ Back to Top)](#table-of-contents)

</div>

---

<div align="center">

## Support This Project

> ✨ This guide is **free, open-source, and community-run**. Stars and corrections keep it maintained. Some links below are referrals — if you sign up through one, the project may earn a small benefit. The provider sets the price; taxes, payment fees, and currency conversion may still apply.

| Service     | Referral Link                                           | Direct Signup                                                    |
| :---------- | :------------------------------------------------------ | :--------------------------------------------------------------- |
| AllDebrid   | [Use Referral](https://alldebrid.com/?uid=3wvya&lang=en) | [Direct Signup](https://alldebrid.com/register/)                 |
| Real-Debrid | [Use Referral](https://real-debrid.com/?id=10990901)     | [Direct Signup](https://real-debrid.com/)                        |
| TorBox      | –                                                       | [Direct Signup](https://torbox.app/login)                        |
| Premiumize  | –                                                       | [Direct Signup](https://www.premiumize.me/register)              |
| LinkSnappy  | [Use Referral](https://linksnappy.com/?ref=774668)       | [Direct Signup](https://linksnappy.com/home#Register)            |
| Debrid-Link | [Use Referral](https://debrid-link.com/id/7B3BO)         | [Direct Signup](https://debrid-link.com/webapp/register)         |
| Mega-Debrid | –                                                       | [Direct Signup](https://www.mega-debrid.eu/index.php?page=freeregister) |
| Deepbrid    | [Use Referral](https://www.deepbrid.com/aff/go/upward1971) | [Direct Signup](https://www.deepbrid.com/signup)                 |
| High-Way    | –                                                       | [Direct Signup](https://high-way.me/register/)                   |
| World-Debrid | –                                                      | [Direct Signup](https://world-debrid.com/en/auth/register)       |

</div>
<br>

<div align="right">

[(↑ Back to Top)](#table-of-contents)

</div>

---

<div align="center">

<small>Community-Driven • No Sponsored Content • No Paid Placements</small>

---

[![Back to Top](https://img.shields.io/badge/Back_to_Top-%E2%86%91-blue?style=for-the-badge)](#table-of-contents)

</div>
