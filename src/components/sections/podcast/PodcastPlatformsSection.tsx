import { ExternalLink, Headphones, Radio, Mic, Music, Volume2, Globe, Rss, RotateCw, Sparkles, Share2, PlayCircle, Disc, Heart } from "lucide-react";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";

export interface PodcastPlatform {
  name: string;
  url: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  badge?: string;
}

const PODCAST_PLATFORMS: PodcastPlatform[] = [
  {
    name: "Apple Podcasts",
    url: "https://podcasts.apple.com/us/podcast/the-marcus-lee-stephenson-show/id1848583631",
    description: "Listen on Apple Podcasts for high-quality audio and automated episode downloads.",
    icon: Headphones,
    accentColor: "from-purple-500/20 to-indigo-500/10 border-purple-500/30",
    badge: "Featured",
  },
  {
    name: "Spotify",
    url: "https://open.spotify.com/show/5BIvGHxQThzTzWhdEBNF3G",
    description: "Stream on Spotify with custom playlists, offline listening, and quick episode sharing.",
    icon: Music,
    accentColor: "from-emerald-500/20 to-green-500/10 border-emerald-500/30",
    badge: "Popular",
  },
  {
    name: "iHeartRadio",
    url: "https://www.iheart.com/podcast/1333-the-marcus-lee-stephenson-302635203/",
    description: "Stream episodes directly on iHeartRadio across mobile, web, and smart audio devices.",
    icon: Heart,
    accentColor: "from-rose-500/20 to-red-500/10 border-rose-500/30",
    badge: "Trending",
  },
  {
    name: "Amazon Music",
    url: "https://music.amazon.com/podcasts/384fd167-ee33-40fd-a8b9-94bfe1cf84f3",
    description: "Stream ad-free podcast episodes on Amazon Music across all Prime-supported devices.",
    icon: Volume2,
    accentColor: "from-cyan-500/20 to-blue-500/10 border-cyan-500/30",
  },
  {
    name: "Podcast Index",
    url: "https://podcastindex.org/podcast/7552724",
    description: "Open directory access and independent podcast index tracking.",
    icon: Rss,
    accentColor: "from-amber-500/20 to-orange-500/10 border-amber-500/30",
  },
  {
    name: "Castamatic",
    url: "https://castamatic.com/itunes/1848583631",
    description: "Smart audio player featuring advanced leveler and gap reduction.",
    icon: Radio,
    accentColor: "from-rose-500/20 to-pink-500/10 border-rose-500/30",
  },
  {
    name: "Castbox",
    url: "https://castbox.fm/channel/id6801848?country=en",
    description: "Discover episodes on Castbox with in-audible search and customizable playlists.",
    icon: PlayCircle,
    accentColor: "from-orange-500/20 to-amber-500/10 border-orange-500/30",
  },
  {
    name: "Curiocaster",
    url: "https://curiocaster.com/podcast/pi7552724",
    description: "Modern web podcast player designed for seamless Episode exploration.",
    icon: Globe,
    accentColor: "from-teal-500/20 to-emerald-500/10 border-teal-500/30",
  },
  {
    name: "Overcast",
    url: "https://overcast.fm/login",
    description: "Powerful yet simple audio player with Smart Speed and Voice Boost.",
    icon: Mic,
    accentColor: "from-orange-600/20 to-red-500/10 border-orange-600/30",
  },
  {
    name: "Pocket Casts",
    url: "https://pocketcasts.com/podcast/the-marcus-lee-stephenson-show/4f288970-0f71-013f-57cf-02366ae7f0f7",
    description: "Cross-platform podcast listening with tailored playback controls and sync.",
    icon: RotateCw,
    accentColor: "from-red-500/20 to-rose-600/10 border-red-500/30",
  },
  {
    name: "Podcast Addict",
    url: "https://podcastaddict.com/podcast/the-marcus-lee-stephenson-show/6151698",
    description: "Top Android audio and podcast application with extensive controls.",
    icon: Disc,
    accentColor: "from-blue-500/20 to-indigo-600/10 border-blue-500/30",
  },
  {
    name: "Podcast Guru",
    url: "https://app.podcastguru.io/podcast/the-marcus-lee-stephenson-show-501821aeb7603b09221bafbe346d094c",
    description: "Fast, ad-free podcast player built for effortless listening and discovery.",
    icon: Sparkles,
    accentColor: "from-violet-500/20 to-purple-600/10 border-violet-500/30",
  },
  {
    name: "PodLP",
    url: "https://link.podlp.app/5b3cce24-ac45-545f-ac72-91a458afa4e6",
    description: "Lightweight podcast streaming platform for web and KaiOS devices.",
    icon: Share2,
    accentColor: "from-sky-500/20 to-cyan-600/10 border-sky-500/30",
  },
  {
    name: "Podverse",
    url: "https://podverse.fm/podcast/EAmhLNocIu",
    description: "Open-source podcast player with cross-device sync and clips support.",
    icon: Headphones,
    accentColor: "from-emerald-600/20 to-teal-600/10 border-emerald-600/30",
  },
];

export default function PodcastPlatformsSection() {
  return (
    <section className="relative py-[clamp(3rem,6vw,5rem)] text-foreground">
      <div className="mx-auto w-[var(--container)]">
        {/* Section Header */}
        <div className="mb-[clamp(2.5rem,5vw,4rem)] flex flex-col items-center text-center">
          <ColorBlockReveal flow direction="right" colorClassName="bg-current" className="mb-4 w-fit">
            <span className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              Stream & Subscribe
            </span>
          </ColorBlockReveal>

          <h2 className="text-[length:var(--text-h2)] max-w-[24ch] font-bold uppercase tracking-tight">
            Listen On All Platforms
          </h2>

          <p className="mt-4 max-w-[58ch] text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
            Choose your preferred podcast directory or player below to stream episodes, subscribe for weekly updates, and catch candid leadership conversations hosted by Marcus Lee Stephenson.
          </p>
        </div>

        {/* Platforms Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {PODCAST_PLATFORMS.map((platform) => {
            const Icon = platform.icon;
            return (
              <a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative flex flex-col justify-between rounded-[var(--radius-card)] border border-border/80 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-foreground/30 hover:shadow-xl hover:shadow-black/40 bg-gradient-to-br ${platform.accentColor}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-border/60 bg-background/80 text-foreground transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5.5 w-5.5" />
                    </div>
                    {platform.badge ? (
                      <span className="rounded-full border border-foreground/20 bg-foreground/10 px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-foreground">
                        {platform.badge}
                      </span>
                    ) : (
                      <ExternalLink className="h-4 w-4 text-muted-foreground transition-colors duration-300 group-hover:text-foreground" />
                    )}
                  </div>

                  <h3 className="text-[length:var(--text-h3)] font-bold uppercase tracking-tight text-foreground group-hover:text-accent transition-colors duration-200">
                    {platform.name}
                  </h3>

                  <p className="mt-2 text-[length:var(--text-small)] text-muted-foreground leading-relaxed line-clamp-3">
                    {platform.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border/40 pt-4 text-[length:var(--text-small)] font-bold uppercase tracking-wider text-foreground/90">
                  <span>Listen on {platform.name}</span>
                  <ExternalLink className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
