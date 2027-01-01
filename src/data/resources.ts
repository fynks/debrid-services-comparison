// Grouped resource/tool/community links. An entry either has one destination
// (`link`) or several (`multi`, rendered as sub-links).

import type { IconName } from '../types.ts';

interface ResourceBase {
  name: string;
  description: string;
  tags: string[];
}

export type ResourceEntry =
  | (ResourceBase & { kind: 'link'; url: string })
  | (ResourceBase & { kind: 'multi'; links: Array<{ label: string; url: string }> });

export interface ResourceGroup {
  id: string;
  title: string;
  icon: IconName;
  items: ResourceEntry[];
}

const link = (name: string, url: string, description: string, tags: string[]): ResourceEntry =>
  ({ kind: 'link', name, url, description, tags });
const multi = (name: string, description: string, tags: string[], links: Array<{ label: string; url: string }>): ResourceEntry =>
  ({ kind: 'multi', name, description, tags, links });

export const RESOURCE_GROUPS: ResourceGroup[] = [
  {
    id: 'media-centers', title: 'Media Centers & Streaming Apps', icon: 'tv',
    items: [
      link('Stremio', 'https://www.stremio.com/downloads', 'Media center with a large debrid add-on ecosystem.', ['All Platforms', 'Add-ons']),
      link('Kodi', 'https://kodi.tv/', 'Media center. Mature debrid add-ons (Seren, Fen Light, Umbrella).', ['All Platforms', 'Add-ons']),
      link('Plex', 'https://www.plex.tv/', 'Media server with debrid integration via Zurg + Rclone.', ['All Platforms', 'Zurg/Rclone']),
      link('Jellyfin', 'https://jellyfin.org/', 'Free, open-source Plex alternative with debrid support.', ['Open-source', 'Self-hosted']),
      link('Infuse', 'https://firecore.com/infuse', 'Apple media player with WebDAV debrid streaming.', ['Apple TV', 'iOS/macOS']),
    ],
  },
  {
    id: 'media-management', title: 'Media Management & Automation', icon: 'database',
    items: [
      link('Debrid Media Manager', 'https://debridmediamanager.com/', 'Web manager for debrid libraries, with Trakt integration.', ['Web-based', 'Trakt']),
      link('Riven', 'https://github.com/rivenmedia/riven', 'Media automation: list polling, indexer search, debrid fetch, symlinks.', ['Automation', 'Plex/Jellyfin']),
      link('CineSync', 'https://github.com/sureshfizzy/CineSync', 'Organizes media and manages symlinks for Plex/Jellyfin/Emby. Bazarr support.', ['Automation', 'Plex', 'Jellyfin']),
      link('zurg', 'https://zurg.debridmediamanager.com/', 'All debrid accounts and Usenet in one folder (Plex/Jellyfin/Emby/Infuse). Public build: Real-Debrid only.', ['WebDAV', 'Mount', 'Usenet']),
      link('rex', 'https://rex.debridmediamanager.com/', 'Media server that owns no files: zurg, Stremio add-ons or your own app in every Plex app.', ['Plex', 'Media Server']),
      link('CLI-Debrid', 'https://github.com/godver3/cli_debrid', 'CLI debrid downloader and media manager, with Trakt.', ['CLI', 'Automation']),
      link('DUMB', 'https://github.com/I-am-PUID-0/DUMB', 'Docker all-in-one: Zurg + Rclone + Riven + Plex/Jellyfin.', ['Docker', 'All-in-One']),
    ],
  },
  {
    id: 'streaming-addons', title: 'Streaming Add-ons', icon: 'play',
    items: [
      link('Comet', 'https://github.com/g0ldyy/comet', 'Torrent/debrid add-on for Stremio with CometNet P2P, proxy, and 10+ scraper support.', ['Stremio', 'P2P']),
      link('AIOStreams', 'https://github.com/Viren070/AIOStreams', 'Torrentio, Comet and MediaFusion in one add-on, with filtering.', ['Stremio', 'Meta-Addon']),
      link('Torrentio', 'https://torrentio.strem.fun/', 'Most popular Stremio add-on. Simple setup, reliable debrid support.', ['Stremio', 'Popular']),
      link('MediaFusion', 'https://github.com/mhdzumair/MediaFusion', 'Movies, series, sports and live TV. Private-tracker support.', ['Stremio', 'Sports', 'Live TV']),
      link('Jackettio', 'https://github.com/arvida42/jackettio', 'Jackett + debrid for Stremio, with private-tracker support.', ['Stremio', 'Private Trackers']),
      link('StremThru', 'https://github.com/MunifTanjim/stremthru', 'Proxies Stremio add-ons and manages debrid libraries (RD, AD, TB, PM, DL).', ['Proxy', 'Multi-Debrid', 'Stremio']),
    ],
  },
  {
    id: 'download-managers', title: 'Download Managers', icon: 'download',
    items: [
      link('RDT Client', 'https://github.com/rogerfar/rdt-client', 'Web-based torrent client for RD/AD/PM/TB/DL with qBittorrent API and Usenet support.', ['Web UI', 'Sonarr/Radarr']),
      link('Decypharr', 'https://github.com/sirrobot01/decypharr', 'Go-based bridge between Sonarr/Radarr and debrid; qBittorrent-compatible API.', ['Go', '*Arr Bridge']),
      link('Seanime', 'https://github.com/5rahim/seanime', 'Self-hosted anime server. AniList integration, auto-downloads.', ['Anime', 'AniList']),
      link('pyLoad', 'https://github.com/pyload/pyload', 'Open-source download manager. 100+ hosts, plugin system.', ['Open-source', '100+ Hosts']),
      link('JDownloader', 'https://jdownloader.org/', 'Popular download manager. Wide host support, automatic link extraction.', ['Popular', 'Auto-extract']),
    ],
  },
  {
    id: 'browser-extensions', title: 'Browser Extensions', icon: 'globe',
    items: [
      link('Magnetar', 'https://github.com/ArrCee76/magnetar', 'One-click magnet adding for RD/TB/AD/PM. Popup blocker.', ['Chrome', 'Firefox', 'Multi-Debrid']),
      link('Real-Debrid Extension', 'https://chromewebstore.google.com/detail/real-debrid-extension/oefkkgfcahbeccgckjgbnfclcmnjgidg', 'One-click torrent adding, context menu (Chrome/Firefox).', ['Chrome', 'Firefox']),
      link('AllDebrid Helper', 'https://alldebrid.com/tools/', 'Quick unrestrict, clipboard monitoring, notifications.', ['Quick unrestrict', 'Clipboard']),
      multi('Deepbrid Extension', 'Link unrestricting and download management.', ['Chrome', 'Firefox'], [
        { label: 'Chrome', url: 'https://chromewebstore.google.com/detail/deepbrid-%E2%80%93-browser-extens/ampccappllebdaplacfcopfdgofmohmh' },
        { label: 'Firefox', url: 'https://addons.mozilla.org/en-US/firefox/addon/deepbrid-browser-extension/' },
      ]),
      multi('World-Debrid Extension', 'Adds a button next to compatible links and magnets.', ['Chrome', 'Firefox'], [
        { label: 'Chrome', url: 'https://chromewebstore.google.com/detail/world-debrid/ccegpimidfpanbifnoonpjlgainfjloi' },
        { label: 'Firefox', url: 'https://addons.mozilla.org/firefox/addon/world-debrid/' },
      ]),
    ],
  },
  {
    id: 'mobile-applications', title: 'Mobile & Desktop Apps', icon: 'smartphone',
    items: [
      link('Syncler', 'https://syncler.net/', 'Android TV app. Native debrid support, Netflix-style UI.', ['Android/ATV', 'Netflix UI']),
      link('Debrify', 'https://github.com/varunsalian/debrify', 'Open-source debrid manager (Android, iOS, Windows, macOS, Linux).', ['Cross-platform', 'Open-source']),
      link('Unchained', 'https://github.com/LivingWithHippos/unchained-android', 'Community Real-Debrid app for downloads.', ['Android', 'Open-source']),
      link('AllDebrid App', 'https://alldebrid.com/m/', 'Official AllDebrid PWA for link management and downloads.', ['PWA', 'Official']),
      link('Ferrite', 'https://github.com/Ferrite-iOS/Ferrite', 'iOS media search with Real-Debrid integration.', ['iOS', 'RD']),
      link('VLC', 'https://play.google.com/store/apps/details?id=org.videolan.vlc', 'Media player. Direct-link playback, subtitles.', ['Media Player', 'Universal']),
      link('Premiumize Web', 'https://www.premiumize.me/features', 'Overview: cloud storage, remote upload, WebDAV, RSS, API.', ['Web', 'Official']),
    ],
  },
  {
    id: 'proxy-infrastructure', title: 'Proxy & Infrastructure', icon: 'network',
    items: [
      link('MediaFlow Proxy', 'https://github.com/mhdzumair/mediaflow-proxy', 'High-performance proxy for HTTP(S)/HLS/DASH streams with DRM decryption.', ['Proxy', 'DRM']),
      link('Rclone', 'https://rclone.org/', 'Mounts cloud/debrid storage locally. VFS cache for Plex.', ['Mount', 'Cloud']),
      link('DavDebrid', 'https://github.com/arvida42/davdebrid', 'WebDAV for DebridLink/AllDebrid with auto media organization.', ['WebDAV', 'Auto-organize']),
    ],
  },
  {
    id: 'reddit-communities', title: 'Reddit Communities', icon: 'users',
    items: [
      link('r/Piracy', 'https://www.reddit.com/r/piracy', 'General piracy discussion and guides.', ['Reddit', 'General']),
      link('r/RealDebrid', 'https://www.reddit.com/r/RealDebrid/', 'Real-Debrid support and updates.', ['Reddit']),
      link('r/AllDebrid', 'https://www.reddit.com/r/AllDebrid/', 'AllDebrid discussion and support.', ['Reddit']),
      link('r/TorBoxApp', 'https://www.reddit.com/r/TorBoxApp/', 'TorBox updates and community support.', ['Reddit', 'Official']),
      link('r/Premiumize', 'https://www.reddit.com/r/Premiumize/', 'Premiumize users and discussions.', ['Reddit']),
      link('r/debridmediamanager', 'https://www.reddit.com/r/debridmediamanager/', 'DMM support and tutorials.', ['Reddit']),
      link('r/StremioAddons', 'https://www.reddit.com/r/StremioAddons/', 'Stremio add-ons and configuration.', ['Reddit']),
      link('r/Addons4Kodi', 'https://www.reddit.com/r/Addons4Kodi/', 'Kodi debrid add-on discussions and support.', ['Reddit', 'Kodi']),
      link('r/usenet', 'https://www.reddit.com/r/usenet/', 'Usenet and debrid discussion.', ['Reddit']),
      link('r/seedboxes', 'https://www.reddit.com/r/seedboxes/', 'Seedbox and cloud torrent discussions.', ['Reddit']),
      link('r/DataHoarder', 'https://www.reddit.com/r/DataHoarder/', 'Data archiving and storage.', ['Reddit']),
      link('r/SynclerApp', 'https://www.reddit.com/r/SynclerApp/', 'Syncler streaming app community.', ['Reddit']),
      link('r/aiostreams', 'https://www.reddit.com/r/aiostreams/', 'AIOStreams help and configuration.', ['Reddit', 'Add-ons']),
      link('r/Nuvio', 'https://www.reddit.com/r/Nuvio/', 'Open-source Stremio add-on player community.', ['Reddit', 'Apps']),
      link('r/DebridVault', 'https://www.reddit.com/r/DebridVault/', 'Debrid Vault and Eclipse media apps.', ['Reddit', 'Apps']),
    ],
  },
  {
    id: 'guides', title: 'Guides', icon: 'file-text',
    items: [
      link('Viren070 Guides', 'https://guides.viren070.me/', 'Stremio and debrid setup guides.', ['Guide', 'Stremio']),
      link('Stremio Perfect Setup', 'https://luckynumb3rs.github.io/stremio-perfect-setup/', 'Beginner guide to Stremio with debrid and AIOStreams.', ['Guide', 'Beginner']),
    ],
  },
  {
    id: 'useful-links', title: 'Useful Resources', icon: 'star',
    items: [
      link('Awesome Debrid', 'https://github.com/debridmediamanager/awesome-debrid', '200+ debrid tools and resources, curated.', ['Curated', 'GitHub']),
      link('TorrentFreak', 'https://torrentfreak.com/', 'Debrid and torrent news.', ['News']),
      link('StreamStack', 'https://streamstack.media/', '20+ apps compared. Plex/Kodi/TorBox/Infuse guides.', ['Guides', 'Comparison']),
      link('Savvy Guides', 'https://savvyguides.wiki/', "Sailarr's Guide, Zurg setup, and debrid recommendations.", ['Guides', 'Setup']),
      link('GitHub Issues', 'https://github.com/fynks/debrid-services-comparison/issues', 'Report questions, corrections, and broken links.', ['Feedback', 'Community']),
      link('Is Real-Debrid Down', 'https://debridmediamanager.com/is-real-debrid-down-or-just-me', 'Community-run Real-Debrid status checker.', ['Status']),
      link('Stremio Addons Directory', 'https://stremio-addons.net/', 'Community directory of Stremio add-ons.', ['Directory', 'Community']),
      link('LeechListing', 'https://leechlisting.com/', 'Directory of free premium link generators.', ['Directory', 'Free PLGs']),
      link('Real-Debrid Terms of Service', 'https://real-debrid.com/terms', 'Official terms: account use and sharing.', ['Official', 'Terms']),
      link('TorBox Help Center', 'https://support.torbox.app/en/', 'Official docs: limits, features, troubleshooting.', ['Official', 'Documentation']),
      link('TorBox Post-Mortems', 'https://github.com/TorBox-App/torbox-post-mortems', 'Official write-ups of the April and June 2026 outages.', ['Official', 'Incidents']),
      link('open-alldebrid', 'https://github.com/pierre-emmanuelJ/open-alldebrid', 'AllDebrid API spec (OpenAPI) and SDKs.', ['API', 'Open-source']),
    ],
  },
];
