import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";
import BooksShowcase from "@/components/sections/books/BooksShowcase";
import ContactFormPortrait from "@/components/sections/contact/ContactFormPortrait";
import FaqTwoVoiceAccordion from "@/components/sections/faq/FaqTwoVoiceAccordion";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import { formatStephenson } from "@/utils/formatStephenson";

export default function BooksPage() {
  return (
    <>
      <ContourLinesBackground className="text-foreground/8" />

      {/* Header Banner for Books Page */}
      <section className="relative pt-[clamp(6rem,12vw,9rem)] pb-[clamp(2rem,4vw,3.5rem)] text-foreground">
        <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
          <ColorBlockReveal flow direction="right" colorClassName="bg-current" className="mb-[clamp(0.75rem,1.5vw,1.25rem)] w-fit">
            <p className="text-[length:var(--text-label)] font-medium uppercase leading-[1.2] tracking-[var(--label-tracking)] text-muted-foreground">
              Author & Thought Leader
            </p>
          </ColorBlockReveal>

          <JetexTitle heavy="BOOKS BY" serif="Marcus Lee Stephenson" align="center" className="text-[length:clamp(1.85rem,1.15rem+3.1vw,3.85rem)]" />

          <p className="mt-[clamp(1rem,2vw,1.5rem)] max-w-[58ch] text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
            {formatStephenson("Explore written works, executive frameworks, and industry guides by Marcus Lee Stephenson crafted for leaders, creators, and media innovators.")}
          </p>
        </div>
      </section>

      {/* Main Books Showcase */}
      <div id="books-list" data-webild-section="BooksShowcase" data-section="books">
        <BooksShowcase />
      </div>

      {/* FAQ for Books & Speaking */}
      <div id="books-faq" data-webild-section="FaqTwoVoiceAccordion" data-section="faq">
        <FaqTwoVoiceAccordion
          titleHeavy="Book Orders &"
          titleSerif="Event Inquiries"
          description="Frequently asked questions regarding book purchases, signed author copies, and keynote bundles."
          linkText="Contact Marcus"
          items={[
            {
              title: "Are signed copies available for events?",
              description: "Yes! Marcus Lee Stephenson provides personalized signed copies for executive summits, keynote attendees, and corporate workshops."
            },
            {
              title: "How do bulk book orders work?",
              description: "You can request bulk discounts for teams or conference attendees by contacting marcusstephenson215@gmail.com with your quantities and event dates."
            },
            {
              title: "In what formats are the books available?",
              description: "Books are available in Hardcover, Paperback, Audiobook (narrated by Marcus Lee Stephenson), and Kindle/eBook formats."
            },
            {
              title: "Can I combine a keynote booking with book distribution?",
              description: "Absolutely. Keynote packages can include complimentary signed copies for every attendee or executive attendee."
            }
          ]}
        />
      </div>

      {/* Contact Section */}
      <div id="contact-form-portrait" data-webild-section="ContactFormPortrait" data-section="contact">
        <ContactFormPortrait
          imageSrc="https://storage.googleapis.com/webild/users/user_3MynWtiFJJdcvQrBcs9knovBfeR/uploaded-1796335480481-gnxa4uov.png?_wi=2"
          imageAlt="Marcus Lee Stephenson"
          heavyTitle="Book & Speaking"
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
              label: "Book Request or Event Details",
              type: "textarea",
              required: true
            }
          ]}
          submitText="Send Request"
          successText="Thank you. Marcus Lee Stephenson will respond within two business days."
          sendingText="Sending..."
          errorText="Something went wrong. Please try again."
        />
      </div>
    </>
  );
}
