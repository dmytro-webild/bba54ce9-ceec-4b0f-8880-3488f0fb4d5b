import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";
import PodcastPlatformsSection from "@/components/sections/podcast/PodcastPlatformsSection";
import MetricsSignatureCount from "@/components/sections/metrics/MetricsSignatureCount";
import ContactFormPortrait from "@/components/sections/contact/ContactFormPortrait";
import FaqTwoVoiceAccordion from "@/components/sections/faq/FaqTwoVoiceAccordion";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import { formatStephenson } from "@/utils/formatStephenson";

export default function PodcastPage() {
  return (
    <>
      <ContourLinesBackground className="text-foreground/8" />

      {/* Header Banner */}
      <section className="relative pt-[clamp(6rem,12vw,9rem)] pb-[clamp(2rem,4vw,3.5rem)] text-foreground">
        <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
          <ColorBlockReveal flow direction="right" colorClassName="bg-current" className="mb-[clamp(0.75rem,1.5vw,1.25rem)] w-fit">
            <p className="text-[length:var(--text-label)] font-medium uppercase leading-[1.2] tracking-[var(--label-tracking)] text-muted-foreground">
              The Marcus Lee Stephenson Show
            </p>
          </ColorBlockReveal>

          <JetexTitle heavy="LISTEN TO THE" serif="Podcast Everywhere" align="center" className="text-[length:clamp(1.85rem,1.15rem+3.1vw,3.85rem)]" />

          <p className="mt-[clamp(1rem,2vw,1.5rem)] max-w-[58ch] text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
            {formatStephenson("Conversations on leadership, legacy, and transformational media. Stream or subscribe to The Marcus Lee Stephenson Show on all major podcast directories.")}
          </p>
        </div>
      </section>

      {/* Main Podcast Platform Directory */}
      <div id="podcast-platforms" data-webild-section="PodcastPlatformsSection" data-section="podcast-platforms">
        <PodcastPlatformsSection />
      </div>

      {/* Podcast Reach & Metrics */}
      <div id="podcast-metrics" data-webild-section="MetricsSignatureCount" data-section="metrics">
        <MetricsSignatureCount
          title="PODCAST REACH"
          serifTitle="Global Listener Footprint"
          description="Connecting thousands of ambitious leaders, creators, and executives across 50+ countries every week."
          items={[
            {
              value: 150,
              suffix: "+",
              label: "Episodes Broadcasted"
            },
            {
              value: 500,
              suffix: "k+",
              label: "Downloads & Streams"
            },
            {
              value: 14,
              suffix: " Platforms",
              label: "Available Worldwide"
            }
          ]}
          ariaLabel="Podcast statistics and reach metrics"
        />
      </div>

      {/* Podcast FAQ */}
      <div id="podcast-faq" data-webild-section="FaqTwoVoiceAccordion" data-section="faq">
        <FaqTwoVoiceAccordion
          titleHeavy="Podcast & Streaming"
          titleSerif="Frequently Asked"
          description="Everything you need to know about subscribing, episode releases, and guest pitches."
          linkText="Contact Marcus"
          items={[
            {
              title: "Where can I listen to The Marcus Lee Stephenson Show?",
              description: "You can listen on Apple Podcasts, Spotify, iHeartRadio, Amazon Music, Overcast, Pocket Casts, Castbox, Podcast Addict, Podcast Index, Castamatic, Curiocaster, Podcast Guru, PodLP, and Podverse."
            },
            {
              title: "How often are new episodes released?",
              description: "New episodes drop weekly featuring in-depth interviews with world-class CEOs, founders, and media pioneers."
            },
            {
              title: "Can I submit a guest pitch for the show?",
              description: "Yes! We welcome guest suggestions for visionary leaders and industry founders. Submit your pitch via the contact form below."
            },
            {
              title: "Where can I watch video episodes?",
              description: "Full length video episodes and high-impact highlights are available on YouTube at https://www.youtube.com/@iammarcusleestephenson."
            }
          ]}
        />
      </div>

      {/* Contact & Pitch Section */}
      <div id="contact-form-portrait" data-webild-section="ContactFormPortrait" data-section="contact">
        <ContactFormPortrait
          imageSrc="https://storage.googleapis.com/webild/users/user_3MynWtiFJJdcvQrBcs9knovBfeR/uploaded-1796335480481-gnxa4uov.png?_wi=4"
          imageAlt="Marcus Lee Stephenson"
          heavyTitle="Guest Pitch &"
          serifTitle="Media Inquiries"
          fields={[
            {
              name: "name",
              label: "Full Name",
              type: "text",
              required: true
            },
            {
              name: "email",
              label: "Email Address",
              type: "email",
              required: true
            },
            {
              name: "organization",
              label: "Company / Podcast Topic",
              type: "text",
              required: false
            },
            {
              name: "message",
              label: "Pitch Details or Inquiry",
              type: "textarea",
              required: true
            }
          ]}
          submitText="Send Pitch"
          successText="Thank you. The show production team will review your message promptly."
          sendingText="Sending..."
          errorText="Something went wrong. Please try again."
        />
      </div>
    </>
  );
}
