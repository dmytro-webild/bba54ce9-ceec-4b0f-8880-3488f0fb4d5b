import HeroShrinkSignedCard from "@/components/sections/hero/HeroShrinkSignedCard";
import AboutTwoVoiceStatement from "@/components/sections/about/AboutTwoVoiceStatement";
import BooksShowcase from "@/components/sections/books/BooksShowcase";
import SocialProofPressCollage from "@/components/sections/social-proof/SocialProofPressCollage";
import MetricsSignatureCount from "@/components/sections/metrics/MetricsSignatureCount";
import TestimonialFanStack from "@/components/sections/testimonial/TestimonialFanStack";
import FaqTwoVoiceAccordion from "@/components/sections/faq/FaqTwoVoiceAccordion";
import ContactFormPortrait from "@/components/sections/contact/ContactFormPortrait";
import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";
import LoaderMonogramDraw from "@/components/loaders/LoaderMonogramDraw";

export default function HomePage() {
  return (
    <>
      <ContourLinesBackground
        className="text-foreground/8"
      />

      <LoaderMonogramDraw
        label="Marcus Lee Stephenson"
        onComplete={() => {}}
      />

      <div id="hero" data-webild-section="HeroShrinkSignedCard" data-webild-section-id="HeroShrinkSignedCard-1" data-section="hero" data-scene>
        <HeroShrinkSignedCard
          introDelay={2.6}
          logoSrc="https://storage.googleapis.com/webild/users/user_3MynWtiFJJdcvQrBcs9knovBfeR/uploaded-1796347360796-cwmw8hk9.png"
          logoAlt="MediaByMarcus.com"
          eyebrow="Author, Speaker & Host"
          title="Marcus Lee Stephenson"
          serifTitle="Author, podcast host & speaker"
          watchButton={{
            text: "Watch on YouTube",
            href: "https://www.youtube.com/@iammarcusleestephenson"
          }}
          primaryButton={{
            text: "Listen to podcast",
            href: "#metrics-signature-count"
          }}
          secondaryButton={{
            text: "Explore Books",
            href: "/books"
          }}
          imageSrc="https://storage.googleapis.com/webild/users/user_3MynWtiFJJdcvQrBcs9knovBfeR/uploaded-1796335480481-gnxa4uov.png?_wi=3"
          imageAlt="Marcus Lee Stephenson"
          marquee={[
            "For others, speaking is a lecture",
            "For us, it is a movement"
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutTwoVoiceStatement" data-webild-section-id="AboutTwoVoiceStatement-1" data-section="about">
        <AboutTwoVoiceStatement
          monogram="MLS"
          label="The Journey"
          text="Leadership is about empowering everyone standing behind you to excel."
          serifWords={[
            "empowering",
            "everyone"
          ]}
        />
      </div>

      <div id="books" data-webild-section="BooksShowcase" data-webild-section-id="BooksShowcase-1" data-section="books">
        <BooksShowcase
          label="Author Showcase"
          titleHeavy="Featured"
          titleSerif="Books & Guides"
          description="Transformative publications on authentic leadership, media influence, and executive storytelling by Marcus Lee Stephenson."
        />
      </div>

      <div id="social-proof" data-webild-section="SocialProofPressCollage" data-webild-section-id="SocialProofPressCollage-1" data-section="social-proof">
        <SocialProofPressCollage
          label="As Featured In"
          titleHeavy="Keynote"
          titleSerif="Presence"
          text="Marcus Lee Stephenson brings high-impact keynotes and media leadership to global platforms, top podcast networks, and executive conferences nationwide."
          buttonText="Book Keynote"
          buttonHref="#contact-form-portrait"
          covers={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/happy-asian-girl-recording-podcast-her-laptop-computer-with-headphones-microphone_7861-2935.jpg",
              imageAlt: "Happy asian girl recording a podcast on her laptop computer with headphones and microphone"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/process-creating-stand-up-comedy_23-2151053464.jpg",
              imageAlt: "The process of creating stand up comedy"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-elegant-man-new-years-party_23-2148349058.jpg",
              imageAlt: "Medium shot of elegant man at new years party"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/people-taking-part-business-event_23-2149333668.jpg",
              imageAlt: "People taking part of business event"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-businessman-man-street_158538-10239.jpg",
              imageAlt: "Handsome businessman man in the street"
            }
          ]}
          partnersHeavy="Trusted"
          partnersSerif="Networks"
          partnersText="Organizations, media platforms, and leadership networks Marcus Lee Stephenson has worked with to share impactful insights."
          logos={[
            {
              name: "Nexus Media"
            },
            {
              name: "Future Leaders"
            },
            {
              name: "CreatorConnect"
            },
            {
              name: "Visionary Works"
            },
            {
              name: "Momentum Coaching"
            },
            {
              name: "Leadership Circle"
            },
            {
              name: "BridgePoint Media"
            }
          ]}
        />
      </div>

      <div id="metrics-signature-count" data-webild-section="MetricsSignatureCount" data-webild-section-id="MetricsSignatureCount-1" data-section="metrics-signature-count">
        <MetricsSignatureCount
          title="MEASURED IMPACT"
          serifTitle="By the Numbers"
          description="Building an audience of action-oriented leaders, creators, and media innovators worldwide."
          items={[
            {
              value: 150,
              suffix: "+",
              label: "Podcast episodes released"
            },
            {
              value: 500,
              suffix: "k+",
              label: "Total downloads reached"
            },
            {
              value: 25,
              suffix: "+",
              label: "Keynote speaking events"
            }
          ]}
          ariaLabel="Marcus Lee Stephenson statistics and reach metrics"
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialFanStack" data-webild-section-id="TestimonialFanStack-1" data-section="testimonial">
        <TestimonialFanStack
          monogram="The Marcus Lee Stephenson Show"
          heavyTitle="Client"
          serifTitle="And Listener Feedback"
          items={[
            {
              quote: "Marcus delivered a powerhouse keynote at Growth Hub that completely re-energized our executive team.",
              name: "Callum Carter",
              role: "CEO, Growth Hub",
              imageSrc: "https://img.b2bpic.net/free-photo/studio-portrait-serious-bearded-male-dressed-suit_613910-14781.jpg",
              imageAlt: "Studio portrait of serious, bearded male dressed in a suit."
            },
            {
              quote: "The Marcus Lee Stephenson Show podcast is required listening for our strategy group every single week.",
              name: "Priya Morales",
              role: "Head of Strategy, Vision Labs",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-young-business-person-doing-internship_23-2149305400.jpg",
              imageAlt: "Close up on young business person doing internship"
            },
            {
              quote: "Marcus brought actionable insights on authentic leadership that transformed our creative workshop.",
              name: "Owen Price",
              role: "Founder, Creative Minds",
              imageSrc: "https://img.b2bpic.net/free-photo/south-asian-indian-male-student-wear-eyeglasses-casual-posed-outdoor_627829-5202.jpg",
              imageAlt: "South asian indian male student wear eyeglasses and casual posed outdoor"
            },
            {
              quote: "His latest book completely reshaped how our coaches guide senior leaders through organizational change.",
              name: "Lauren Walsh",
              role: "Lead Executive Coach",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-businesswoman-posing-outdoors-with-coffee-binder_23-2148692521.jpg",
              imageAlt: "Front view of businesswoman posing outdoors with coffee and binder"
            },
            {
              quote: "Clear, compelling, and deeply inspiring. Marcus was the standout keynote speaker of our annual summit.",
              name: "Connor Reid",
              role: "Managing Partner, Wu Ventures",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-young-man-looking-away-standing-against-grey-wall_23-2148130340.jpg",
              imageAlt: "Close-up of a young man looking away standing against grey wall"
            },
            {
              quote: "Working with Marcus for our conference was seamless, and the audience engagement was unmatched.",
              name: "Leah Fletcher",
              role: "Event Director",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-business-woman-standing-outside-office-buildings-business-success-concept_58466-12274.jpg",
              imageAlt: "Portrait of young business woman standing outside office buildings. Business and success concept."
            },
            {
              quote: "The practical wisdom Marcus shares on podcast production and media storytelling is unmatched.",
              name: "Sam Taylor",
              role: "Media Producer",
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-businessman-with-smartphone-leaning-wall_23-2148112948.jpg",
              imageAlt: "Handsome businessman with smartphone leaning on wall"
            }
          ]}
        />
      </div>

      <div id="faq-two-voice-accordion" data-webild-section="FaqTwoVoiceAccordion" data-webild-section-id="FaqTwoVoiceAccordion-1" data-section="faq-two-voice-accordion">
        <FaqTwoVoiceAccordion
          titleHeavy="Before You"
          titleSerif="Reach Out"
          description="Quick details on keynote bookings, podcast guest pitches, and media availability."
          linkText="Get in touch"
          items={[
            {
              title: "How do I book Marcus Lee Stephenson for an event?",
              description: "Send an email directly to marcusstephenson215@gmail.com with your event details, location, and preferred dates for booking."
            },
            {
              title: "Does Marcus Lee Stephenson travel for international speaking?",
              description: "Yes. Marcus travels globally for keynote speeches, corporate workshops, executive panels, and leadership retreats."
            },
            {
              title: "Can I pitch a guest for The Marcus Lee Stephenson Show?",
              description: "Pitches are welcome for industry leaders and founders with actionable stories in media, leadership, and management."
            },
            {
              title: "Where can I stream or watch the podcast?",
              description: "You can watch full video episodes on YouTube at https://www.youtube.com/@iammarcusleestephenson and listen on all major audio platforms."
            }
          ]}
        />
      </div>

      <div id="contact-form-portrait" data-webild-section="ContactFormPortrait" data-webild-section-id="ContactFormPortrait-1" data-section="contact-form-portrait">
        <ContactFormPortrait
          imageSrc="https://storage.googleapis.com/webild/users/user_3MynWtiFJJdcvQrBcs9knovBfeR/uploaded-1796335480481-gnxa4uov.png?_wi=4"
          imageAlt="Marcus Lee Stephenson"
          heavyTitle="Booking"
          serifTitle="Inquiries"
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
              label: "Company or Event",
              type: "text",
              required: false
            },
            {
              name: "message",
              label: "Event or Project Details",
              type: "textarea",
              required: true
            }
          ]}
          submitText="Send Message"
          successText="Thank you. Marcus Lee Stephenson will respond within two business days."
          sendingText="Sending..."
          errorText="Something went wrong. Please try again."
        />
      </div>
    </>
  );
}
