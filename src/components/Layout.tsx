import { Outlet } from "react-router-dom";
import NavbarMonogramSilver from "@/components/navbars/NavbarMonogramSilver";
import FooterTabPanel from "@/components/sections/footer/FooterTabPanel";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="silver" data-card="filled" data-pattern="contour">
      <header data-webild-section="Header">
        <NavbarMonogramSilver
          brand="Marcus Lee Stephenson"
          logoSrc="https://storage.googleapis.com/webild/users/user_3MynWtiFJJdcvQrBcs9knovBfeR/uploaded-1796346049023-r7jmmg0y.png"
          navItems={[
            {
              name: "Listen to Podcast",
              href: "/podcast"
            },
            {
              name: "About",
              href: "/#about"
            },
            {
              name: "Books",
              href: "/books"
            },
            {
              name: "Media & Speaking",
              href: "/#social-proof"
            },
            {
              name: "Reach & Impact",
              href: "/#metrics-signature-count"
            },
            {
              name: "Endorsements",
              href: "/#testimonial"
            },
            {
              name: "Booking FAQ",
              href: "/#faq-two-voice-accordion"
            }
          ]}
          primaryButton={{
            text: "Book Keynote",
            href: "/#contact-form-portrait"
          }}
          contact={[
            {
              label: "marcusstephenson215@gmail.com",
              href: "mailto:marcusstephenson215@gmail.com"
            },
            {
              label: "+1 (310) 844-7120",
              href: "tel:+13108447120"
            },
            {
              label: "Los Angeles, CA",
              href: "/#contact-form-portrait"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="silver" data-card="filled" data-pattern="contour">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTabPanel
          titleHeavy="Stories & insights"
          titleSerif="with impact."
          imageSrc="https://storage.googleapis.com/webild/users/user_3MynWtiFJJdcvQrBcs9knovBfeR/uploaded-1796335480481-gnxa4uov.png?_wi=1"
          imageAlt="Marcus Lee Stephenson speaking portrait"
          pagesTitle="Navigation"
          pages={[
            {
              label: "Home",
              href: "/"
            },
            {
              label: "Listen to Podcast",
              href: "/podcast"
            },
            {
              label: "Books",
              href: "/books"
            },
            {
              label: "About Marcus",
              href: "/#about"
            },
            {
              label: "Keynotes & Reach",
              href: "/#metrics-signature-count"
            },
            {
              label: "Get In Touch",
              href: "/#contact-form-portrait"
            }
          ]}
          socialsTitle="Connect with Marcus"
          socials={[
            {
              label: "LinkedIn",
              href: "https://www.linkedin.com/in/marcuslstephenson/"
            },
            {
              label: "Instagram",
              href: "https://instagram.com/iammarcusleestephenson"
            },
            {
              label: "Facebook Show",
              href: "https://www.facebook.com/MarcusLeeStephensonShow/"
            },
            {
              label: "Facebook Official",
              href: "https://www.facebook.com/MarcusLeeStephenson/"
            },
            {
              label: "YouTube",
              href: "https://www.youtube.com/@iammarcusleestephenson"
            }
          ]}
          buttonText="Email Marcus"
          buttonHref="mailto:marcusstephenson215@gmail.com"
          legal={[
            {
              label: "Privacy Policy",
              href: "#"
            },
            {
              label: "Terms of Service",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
