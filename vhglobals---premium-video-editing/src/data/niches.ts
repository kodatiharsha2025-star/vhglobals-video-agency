import { NicheId } from '../types';

export interface NicheRouteMeta {
  id: NicheId;
  shortLabel: string;
  fullTitle: string;
  htmlPath: string;
  seoTitle: string;
  seoDescription: string;
  heroSummary: string;
  idealFor: string[];
  deliverables: string[];
}

export const NICHE_ROUTES: NicheRouteMeta[] = [
  {
    id: 'real-estate',
    shortLabel: 'Real Estate',
    fullTitle: 'Real Estate Media',
    htmlPath: '/real-estate.html',
    seoTitle: 'Real Estate Video Editing | VHGLOBALS',
    seoDescription:
      'Luxury real estate video editing, drone speed ramping, HDR window pulls, 3D property callouts, and MLS-compliant vertical & horizontal tours by VHGLOBALS.',
    heroSummary:
      'We transform raw architectural footage and drone sweeps into cinematic property films engineered to captivate buyers and win more luxury listings.',
    idealFor: [
      'Real Estate Media Companies',
      'Luxury Brokerages & Teams',
      'Top-Producing Listing Agents',
      'Architectural & Resort Developers'
    ],
    deliverables: [
      '9:16 Instagram Reels, TikTok & YouTube Shorts',
      '16:9 4K Master Property Walkthroughs',
      'MLS-Compliant Unbranded & Branded Cuts',
      '24–48 Hour Turnaround Ready for Listing Launch'
    ]
  },
  {
    id: 'saas-explainer',
    shortLabel: 'SaaS & Promo',
    fullTitle: 'SaaS Explainer, Product Launch & Promo Videos',
    htmlPath: '/saas-explainer.html',
    seoTitle: 'SaaS Explainer & Product Launch Video Editing | VHGLOBALS',
    seoDescription:
      'High-converting SaaS explainer videos, product launch films, UI cursor tracking, 3D isometric device mockups, and B2B promo videos by VHGLOBALS.',
    heroSummary:
      'Turn complex software workflows into crystal-clear visual stories with fluid UI cursor tracking, 3D isometric device mockups, and conversion-focused pacing.',
    idealFor: [
      'B2B SaaS Founders & Leadership',
      'Product Marketing & Growth Teams',
      'Venture-Backed Tech Startups',
      'AI & Developer Tool Platforms'
    ],
    deliverables: [
      'Website Hero Product Walkthroughs',
      'Product Hunt & Feature Launch Films',
      'High-Conversion Paid Social Promo Ads',
      'Custom Motion UI & Sound Design Packages'
    ]
  },
  {
    id: 'documentary',
    shortLabel: 'Documentary',
    fullTitle: 'Documentary Storytelling',
    htmlPath: '/documentary.html',
    seoTitle: 'Documentary Video Editing & Video Essays | VHGLOBALS',
    seoDescription:
      'Investigative documentary editing, 2.5D archival parallax, paper textures, crime thriller sound design, and high-retention YouTube video essays by VHGLOBALS.',
    heroSummary:
      'Retention-engineered narrative editing combining 2.5D archival photo parallax, tactile document reveals, and atmospheric sound design for long-form storytellers.',
    idealFor: [
      'Investigative YouTube Channels',
      'True-Crime & History Documentarians',
      'Economic & Geopolitical Video Essayists',
      'Digital Media & Journalism Networks'
    ],
    deliverables: [
      'Full Long-Form YouTube Documentary Edits',
      '2.5D Archival Photo & Newspaper Animations',
      'Bespoke Tension Soundscapes & Audio Mastering',
      'High-Impact Documentary Hook & Trailer Cutdowns'
    ]
  },
  {
    id: 'talking-head',
    shortLabel: 'Talking Head',
    fullTitle: 'Talking Head Videos',
    htmlPath: '/talking-head.html',
    seoTitle: 'Talking Head & Short-Form Video Editing | VHGLOBALS',
    seoDescription:
      'Viral talking head video editing, dynamic kinetic typography, multi-cam punch-ins, 3D asset tracking, and short-form social reels by VHGLOBALS.',
    heroSummary:
      'Elevate founder authority and creator retention with kinetic typography, 3D floating visual callouts, smart jump-cut smoothing, and rhythmic sound accents.',
    idealFor: [
      'Founders & Executive Thought Leaders',
      'Personal Brand Creators & Educators',
      'Business Coaches & Consultants',
      'Studio Podcasts & Keynote Speakers'
    ],
    deliverables: [
      'Viral 9:16 Shorts, Reels & LinkedIn Video',
      'Long-Form YouTube Talking Head & Podcast Cuts',
      'Custom Branded Motion Graphics & Captions',
      'Consistent Weekly Content Engine Turnaround'
    ]
  },
  {
    id: 'geo-layer-3',
    shortLabel: 'Geo Layer 3 Maps',
    fullTitle: 'Geo Layer 3 Map Animation',
    htmlPath: '/geo-layer-3.html',
    seoTitle: 'GeoLayers 3 Map Animation & Cartography | VHGLOBALS',
    seoDescription:
      'Custom GeoLayers 3 map animation, 3D DEM satellite topography, border extrusions, flight trajectories, and geopolitical visualizers by VHGLOBALS.',
    heroSummary:
      'Precision 3D satellite cartography powered by GeoLayers 3—featuring DEM terrain elevation, glowing route telemetry, boundary shaders, and smooth orbital plunges.',
    idealFor: [
      'Geopolitical & Geography Creators',
      'Travel & Expedition Documentarians',
      'Newsrooms & Data Journalists',
      'Infrastructure & Logistics Storytellers'
    ],
    deliverables: [
      'Vertical 9:16 Map Shorts & Viral Explainers',
      'Horizontal 16:9 Documentary Map Sequences',
      'Custom DEM 3D Terrain & Border Animations',
      'Standalone After Effects Map Assets & Overlays'
    ]
  }
];

export const NICHE_ROUTE_MAP: Record<NicheId, NicheRouteMeta> = NICHE_ROUTES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<NicheId, NicheRouteMeta>
);

export function isNicheId(value: string | null | undefined): value is NicheId {
  if (!value) return false;
  return value in NICHE_ROUTE_MAP;
}

export function getNicheFromLocation(): NicheId | null {
  if (typeof window === 'undefined' || typeof document === 'undefined') return null;

  // 1. Check pathname (e.g., /real-estate.html or /real-estate)
  const pathname = window.location.pathname.replace(/^\/+|\/+$/g, '').replace(/\.html$/i, '');
  if (isNicheId(pathname)) {
    return pathname;
  }

  // 2. Check query parameter (?niche=real-estate)
  const queryNiche = new URLSearchParams(window.location.search).get('niche');
  if (isNicheId(queryNiche)) {
    return queryNiche;
  }

  // 3. Check hash (#/niche/real-estate)
  const hashMatch = window.location.hash.match(/^#\/?niche\/([a-z0-9-]+)$/i);
  if (hashMatch && isNicheId(hashMatch[1])) {
    return hashMatch[1];
  }

  // 4. Fallback to root attribute when pathname is not explicitly home
  if (!pathname) {
    const rootNiche = document.getElementById('root')?.getAttribute('data-niche');
    if (isNicheId(rootNiche)) {
      return rootNiche;
    }
  }

  return null;
}
