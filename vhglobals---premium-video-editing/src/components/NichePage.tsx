import { useState, useMemo, type MouseEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Laptop,
  Film,
  Mic,
  Globe2,
  CheckCircle2,
  PhoneCall,
  Smartphone,
  Monitor,
  LayoutGrid,
  Sparkles,
  TrendingUp,
  Clock
} from 'lucide-react';
import { NicheId } from '../types';
import { SERVICES_LIST } from './Services';
import { SHOWCASE_DATA } from '../data/showcases';
import { NICHE_ROUTES, NICHE_ROUTE_MAP } from '../data/niches';
import VideoPlayer from './VideoPlayer';
import ContactSection from './ContactSection';

interface NichePageProps {
  nicheId: NicheId;
  onBookCall: (context?: string, nicheId?: string) => void;
  onNavigateNiche: (nicheId: NicheId) => void;
  onNavigateHome: () => void;
}

type FormatFilter = 'all' | '9:16' | '16:9';

export default function NichePage({
  nicheId,
  onBookCall,
  onNavigateNiche,
  onNavigateHome
}: NichePageProps) {
  const [selectedFormat, setSelectedFormat] = useState<FormatFilter>('all');

  const routeMeta = NICHE_ROUTE_MAP[nicheId];
  const serviceInfo = SERVICES_LIST.find((s) => s.id === nicheId) || SERVICES_LIST[0];
  const videos = useMemo(() => SHOWCASE_DATA[nicheId] || [], [nicheId]);

  const count916 = useMemo(
    () => videos.filter((v) => v.aspectRatio === '9:16').length,
    [videos]
  );
  const count169 = useMemo(
    () => videos.filter((v) => v.aspectRatio === '16:9').length,
    [videos]
  );

  const displayedVideos = useMemo(() => {
    if (selectedFormat === 'all') return videos;
    return videos.filter((v) => v.aspectRatio === selectedFormat);
  }, [videos, selectedFormat]);

  const otherNiches = useMemo(
    () => NICHE_ROUTES.filter((n) => n.id !== nicheId),
    [nicheId]
  );

  const renderNicheIcon = (id: NicheId, className = 'w-5 h-5') => {
    switch (id) {
      case 'real-estate':
        return <Building2 className={className} />;
      case 'saas-explainer':
        return <Laptop className={className} />;
      case 'documentary':
        return <Film className={className} />;
      case 'talking-head':
        return <Mic className={className} />;
      case 'geo-layer-3':
        return <Globe2 className={className} />;
      default:
        return <Sparkles className={className} />;
    }
  };

  const handleLinkClick = (
    e: MouseEvent<HTMLAnchorElement>,
    target: 'home' | NicheId
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    setSelectedFormat('all');
    if (target === 'home') {
      onNavigateHome();
    } else {
      onNavigateNiche(target);
    }
  };

  return (
    <div className="bg-white text-neutral-900">
      {/* Top Niche Navigation Bar */}
      <div className="bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="flex items-center gap-3">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, 'home')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold text-neutral-700 bg-white border border-neutral-200 hover:border-[#2596be] hover:text-[#2596be] transition-colors whitespace-nowrap shrink-0 shadow-xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Studio Home</span>
            </a>
            <span className="text-xs text-neutral-400 hidden sm:inline">/</span>
            <span className="text-xs font-semibold text-neutral-600 hidden sm:inline truncate">
              {routeMeta.shortLabel}
            </span>
          </div>

          {/* Direct Navigation Buttons Across All Niche Webpages */}
          <nav
            aria-label="Switch editing niche webpage"
            className="flex flex-wrap items-center gap-1.5"
          >
            {NICHE_ROUTES.map((item) => {
              const isCurrent = item.id === nicheId;
              return (
                <a
                  key={item.id}
                  href={item.htmlPath}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap shrink-0 border ${
                    isCurrent
                      ? 'bg-[#2596be] text-white border-[#2596be] shadow-sm'
                      : 'bg-white text-neutral-700 border-neutral-200 hover:border-[#2596be] hover:text-[#2596be]'
                  }`}
                >
                  {renderNicheIcon(
                    item.id,
                    `w-3.5 h-3.5 shrink-0 ${isCurrent ? 'text-white' : 'text-[#2596be]'}`
                  )}
                  <span>{item.shortLabel}</span>
                </a>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Niche Hero Section */}
      <section className="relative pt-12 pb-16 md:pt-16 md:pb-20 overflow-hidden bg-white border-b border-neutral-200">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[460px] brand-gradient-radial pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-blue-50 border border-[#2596be]/30 flex items-center justify-center shadow-xs shrink-0">
                {renderNicheIcon(nicheId, 'w-6 h-6 text-[#2596be]')}
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-neutral-500">
                <span className="text-[#2596be]">Dedicated Niche Showcase</span>
                <span aria-hidden="true">·</span>
                <span>{videos.length} Portfolio {videos.length === 1 ? 'Film' : 'Films'}</span>
                <span aria-hidden="true">·</span>
                <span>{serviceInfo.features.length} Production Capabilities</span>
              </div>
            </div>

            <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-neutral-950 leading-[1.1] mb-5">
              {routeMeta.fullTitle}
            </h1>

            <p className="text-base sm:text-xl text-neutral-600 leading-relaxed max-w-3xl mb-4">
              {routeMeta.heroSummary}
            </p>

            <p className="text-sm text-neutral-500 mb-8">
              Designed for: <span className="font-semibold text-neutral-800">{serviceInfo.targetAudience}</span>
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-12">
              <a
                href="https://calendly.com/vhstudios-global/30min"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.preventDefault();
                  onBookCall(`Niche Page: ${routeMeta.fullTitle}`, nicheId);
                }}
                className="cursor-pointer inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-bold text-white bg-[#2596be] hover:bg-[#1f7c9e] shadow-sm transition-all whitespace-nowrap shrink-0"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Book a Call for {routeMeta.shortLabel}</span>
              </a>

              <a
                href="#niche-videos"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-neutral-900 bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 hover:border-[#2596be]/60 transition-all whitespace-nowrap shrink-0"
              >
                <span>Watch {routeMeta.shortLabel} Portfolio ({videos.length})</span>
                <TrendingUp className="w-4 h-4 text-[#2596be]" />
              </a>

              <a
                href="#niche-features"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-neutral-700 bg-white hover:bg-neutral-50 border border-neutral-200 transition-all whitespace-nowrap shrink-0"
              >
                <span>Explore Full Feature List</span>
              </a>
            </div>
          </div>

          {/* Key Niche Specifications Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-200">
              <div className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
                Supported Formats
              </div>
              <div className="text-sm font-bold text-neutral-900">
                {serviceInfo.formats.join(' · ')}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-200">
              <div className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
                Turnaround SLA
              </div>
              <div className="flex items-center gap-2 text-sm font-bold text-neutral-900">
                <Clock className="w-4 h-4 text-[#2596be] shrink-0" />
                <span>24 to 48 Hours First Draft</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-200">
              <div className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
                Aspect Ratios
              </div>
              <div className="text-sm font-bold text-neutral-900 tabular-nums">
                {count916 > 0 && count169 > 0
                  ? `Vertical 9:16 (${count916}) & Horizontal 16:9 (${count169})`
                  : count916 > 0
                    ? `Vertical 9:16 (${count916} Showcases)`
                    : `Horizontal 16:9 (${count169} Showcases)`}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-200">
              <div className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
                Dedicated Pod
              </div>
              <div className="text-sm font-bold text-neutral-900">
                Lead Niche Editor + Creative Director
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Video Portfolio for This Niche */}
      <section id="niche-videos" className="py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <div>
              <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-neutral-950 tracking-tight mb-2">
                {routeMeta.shortLabel} <span className="text-[#2596be]">Video Portfolio</span>
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 max-w-2xl">
                {serviceInfo.tagline}
              </p>
            </div>

            {/* Format Filter Controls */}
            {(count916 > 0 || count169 > 0) && (
              <div className="inline-flex p-1 rounded-xl bg-neutral-100 border border-neutral-200 gap-1 self-start lg:self-auto">
                <button
                  type="button"
                  onClick={() => setSelectedFormat('all')}
                  className={`cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                    selectedFormat === 'all'
                      ? 'bg-neutral-900 text-white shadow-xs'
                      : 'text-neutral-700 hover:text-neutral-950 hover:bg-white'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>All ({videos.length})</span>
                </button>

                {count916 > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedFormat('9:16')}
                    className={`cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                      selectedFormat === '9:16'
                        ? 'bg-[#2596be] text-white shadow-xs'
                        : 'text-neutral-700 hover:text-neutral-950 hover:bg-white'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>Vertical 9:16 ({count916})</span>
                  </button>
                )}

                {count169 > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedFormat('16:9')}
                    className={`cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                      selectedFormat === '16:9'
                        ? 'bg-[#2596be] text-white shadow-xs'
                        : 'text-neutral-700 hover:text-neutral-950 hover:bg-white'
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" />
                    <span>Horizontal 16:9 ({count169})</span>
                  </button>
                )}
              </div>
            )}
          </div>

          <div
            className={`grid gap-8 ${
              displayedVideos.length === 1 && displayedVideos[0].aspectRatio === '9:16'
                ? 'grid-cols-1 max-w-lg mx-auto'
                : displayedVideos.length === 1
                  ? 'grid-cols-1 max-w-4xl mx-auto'
                  : displayedVideos.length === 2
                    ? 'grid-cols-1 lg:grid-cols-2'
                    : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'
            }`}
          >
            {displayedVideos.map((item) => {
              const isVertical = item.aspectRatio === '9:16';
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between p-6 rounded-2xl bg-white border border-neutral-200 hover:border-[#2596be] shadow-sm transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-neutral-500 font-medium mb-2">
                      <span>{isVertical ? 'Vertical · 9:16' : 'Horizontal · 16:9'}</span>
                      <span className="tabular-nums text-[#2596be] font-semibold">
                        {item.metrics.resolution}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-neutral-950 font-display mb-4 leading-snug">
                      {item.title}
                    </h3>

                    <div className="mb-5">
                      <VideoPlayer
                        id={`niche-player-${item.id}`}
                        title={item.title}
                        aspectRatio={item.aspectRatio}
                        videoSrc={item.videoSrc}
                        fallbackPoster={item.fallbackPoster}
                        nicheLabel={item.nicheLabel}
                      />
                    </div>

                    <p className="text-sm text-neutral-600 leading-relaxed mb-5">
                      {item.description}
                    </p>

                    {/* Pacing & Retention Strategy */}
                    <div className="space-y-2.5 pt-4 border-t border-neutral-100 mb-5 text-xs">
                      <div>
                        <span className="font-bold text-neutral-800">Pacing Architecture: </span>
                        <span className="text-neutral-600">{item.pacingNote}</span>
                      </div>
                      <div>
                        <span className="font-bold text-neutral-800">Retention Strategy: </span>
                        <span className="text-neutral-600">{item.retentionStrategy}</span>
                      </div>
                    </div>

                    {/* Techniques */}
                    <div className="mb-5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-2">
                        Editing Techniques Applied
                      </div>
                      <ul className="space-y-1.5">
                        {item.techniques.map((tech, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-xs text-neutral-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#2596be] shrink-0" />
                            <span>{tech}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Performance Metrics */}
                    <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 mb-5">
                      <div>
                        <div className="text-[11px] text-neutral-500">Retention Rate</div>
                        <div className="text-sm font-bold text-neutral-900 tabular-nums">
                          {item.metrics.retentionRate}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-neutral-500">Avg Watch Time</div>
                        <div className="text-sm font-bold text-neutral-900 tabular-nums">
                          {item.metrics.avgWatchTime}
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onBookCall(`Niche Page (${routeMeta.shortLabel}): ${item.title}`, nicheId)
                    }
                    className="cursor-pointer w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-bold text-white bg-[#2596be] hover:bg-[#1f7c9e] shadow-xs transition-all"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Book a Call for Similar Edit</span>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Complete Capabilities, Ideal Clients & Deliverables for This Niche */}
      <section id="niche-features" className="py-20 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Full Feature Breakdown */}
            <div className="lg:col-span-7 bg-white p-8 rounded-2xl border border-neutral-200 shadow-xs">
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-neutral-950 tracking-tight mb-2">
                {serviceInfo.featuresTitle || `${routeMeta.shortLabel} Production Features`}
              </h2>
              <p className="text-sm text-neutral-600 mb-8">
                Every {routeMeta.shortLabel.toLowerCase()} engagement includes full post-production execution by specialists dedicated to this discipline.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {serviceInfo.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-neutral-50 border border-neutral-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#2596be] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-neutral-800 leading-relaxed">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Ideal Clients & Deliverables */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white p-7 rounded-2xl border border-neutral-200 shadow-xs">
                <h3 className="text-lg font-bold text-neutral-950 font-display mb-4">
                  Who This Division Is Built For
                </h3>
                <ul className="space-y-3">
                  {routeMeta.idealFor.map((client, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm text-neutral-700">
                      <CheckCircle2 className="w-4 h-4 text-[#2596be] shrink-0" />
                      <span>{client}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-7 rounded-2xl border border-neutral-200 shadow-xs">
                <h3 className="text-lg font-bold text-neutral-950 font-display mb-4">
                  Standard Deliverables
                </h3>
                <ul className="space-y-3 mb-6">
                  {routeMeta.deliverables.map((deliv, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm text-neutral-700">
                      <CheckCircle2 className="w-4 h-4 text-[#2596be] shrink-0" />
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onBookCall(`Niche Deliverables CTA: ${routeMeta.fullTitle}`, nicheId)}
                  className="cursor-pointer w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl text-sm font-bold text-white bg-[#2596be] hover:bg-[#1f7c9e] shadow-sm transition-all"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Schedule {routeMeta.shortLabel} Strategy Call</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigate to Other Niche Webpages */}
      <section id="other-niches" className="py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-neutral-950 tracking-tight mb-2">
                Explore Other <span className="text-[#2596be]">Editing Niches</span>
              </h2>
              <p className="text-sm sm:text-base text-neutral-600">
                Navigate directly to any of our specialized editing divisions and view their full video portfolios.
              </p>
            </div>

            <a
              href="/"
              onClick={(e) => handleLinkClick(e, 'home')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-neutral-900 bg-neutral-100 hover:bg-neutral-200 border border-neutral-200 transition-colors self-start md:self-auto whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#2596be]" />
              <span>Return to Main Agency Page</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {otherNiches.map((other) => {
              const otherService = SERVICES_LIST.find((s) => s.id === other.id);
              const count = SHOWCASE_DATA[other.id]?.length || 0;
              return (
                <a
                  key={other.id}
                  href={other.htmlPath}
                  onClick={(e) => handleLinkClick(e, other.id)}
                  className="group flex flex-col justify-between p-6 rounded-2xl bg-neutral-50 hover:bg-white border border-neutral-200 hover:border-[#2596be] shadow-xs hover:shadow-md transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-white border border-[#2596be]/30 flex items-center justify-center group-hover:border-[#2596be] transition-colors">
                        {renderNicheIcon(other.id, 'w-5 h-5 text-[#2596be]')}
                      </div>
                      <span className="text-xs font-semibold text-neutral-500 tabular-nums">
                        {count} {count === 1 ? 'Video' : 'Videos'}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-neutral-950 font-display group-hover:text-[#2596be] transition-colors mb-2">
                      {other.shortLabel}
                    </h3>

                    <p className="text-xs text-neutral-600 leading-relaxed mb-5">
                      {otherService?.tagline}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2596be] group-hover:gap-2.5 transition-all">
                    <span>Open {other.shortLabel} Page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Niche Consultation & Inquiry Form */}
      <ContactSection
        onBookCall={(ctx) => onBookCall(ctx, nicheId)}
        defaultNiche={nicheId}
      />
    </div>
  );
}
