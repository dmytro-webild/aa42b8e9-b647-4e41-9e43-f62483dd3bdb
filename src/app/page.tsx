"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import TextAbout from '@/components/sections/about/TextAbout';
import { Globe, Star, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="medium"
        sizing="largeSmall"
        background="noise"
        cardStyle="solid"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Vision Vault"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{
        variant: "gradient-bars",
      }}
      logoText="Vision Vault"
      description="Your partners in high-performance web development, smart automation, and reputation growth."
      buttons={[
        {
          text: "Get Started",
          href: "#contact",
        },
        {
          text: "Learn More",
          href: "#about",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DBf69E7h9WAlw2JUCQiE4hCJae/professional-multimedia-company-hero-bac-1778083947567-873cd776.png"
      imageAlt="Vision Vault Multimedia Digital Background"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="Unlocking digital potential for modern businesses."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardEight
      textboxLayout="inline-image"
      useInvertedBackground={true}
      features={[
        {
          title: "Web Development",
          description: "Custom, high-converting websites designed to drive growth.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DBf69E7h9WAlw2JUCQiE4hCJae/responsive-web-design-mockup-on-screens--1778083966430-87754718.png",
          imageAlt: "Web Dev",
        },
        {
          title: "Business Automation",
          description: "Seamless integrations that save time and reduce manual workload.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DBf69E7h9WAlw2JUCQiE4hCJae/automation-workflows-visual-diagram-digi-1778083975835-46d5d9e2.png",
          imageAlt: "Automation",
        },
        {
          title: "Reputation Growth",
          description: "Automated Google review generation to build your brand trust.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DBf69E7h9WAlw2JUCQiE4hCJae/google-review-star-ratings-ui-element-pr-1778083983103-899c3abd.png",
          imageAlt: "Reviews",
        },
      ]}
      title="Comprehensive Multimedia Services"
      description="Everything you need to scale your digital presence."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          icon: Zap,
          title: "Automations Deployed",
          value: "500+",
        },
        {
          id: "m2",
          icon: Star,
          title: "Reviews Generated",
          value: "10k+",
        },
        {
          id: "m3",
          icon: Globe,
          title: "Websites Built",
          value: "120+",
        },
      ]}
      title="Performance at Scale"
      description="Real results for real businesses."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          handle: "@sarah_tech",
          testimonial: "Vision Vault completely transformed our lead generation.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DBf69E7h9WAlw2JUCQiE4hCJae/portrait-of-a-diverse-professional-tech--1778083993217-66a0f5b7.png",
        },
        {
          id: "2",
          name: "Mike D.",
          handle: "@mike_design",
          testimonial: "Fast, efficient, and great at automation.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DBf69E7h9WAlw2JUCQiE4hCJae/portrait-of-a-confident-female-marketing-1778084002938-8ed164d1.png",
        },
        {
          id: "3",
          name: "Elena R.",
          handle: "@elena_growth",
          testimonial: "Our reputation score doubled in just 3 months.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DBf69E7h9WAlw2JUCQiE4hCJae/portrait-of-a-tech-startup-founder-1778084012705-9ca95994.png",
        },
        {
          id: "4",
          name: "David L.",
          handle: "@david_biz",
          testimonial: "Exceptional web development services.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DBf69E7h9WAlw2JUCQiE4hCJae/portrait-of-a-digital-transformation-con-1778084023387-6a96a686.png",
        },
        {
          id: "5",
          name: "Anna P.",
          handle: "@anna_media",
          testimonial: "A truly modern multimedia partner.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DBf69E7h9WAlw2JUCQiE4hCJae/portrait-of-a-design-agency-manager-1778084033811-14435dd8.png",
        },
      ]}
      showRating={true}
      title="Trusted by Leaders"
      description="Hear what our clients have to say about Vision Vault."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Alpha Corp",
        "Beta Tech",
        "Gamma Labs",
        "Delta Solutions",
        "Epsilon Media",
        "Zeta Growth",
        "Eta Systems",
      ]}
      title="Partnering With Excellence"
      description="Companies we help scale."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "How long does a website build take?",
          content: "Typically 4-6 weeks depending on project complexity.",
        },
        {
          id: "f2",
          title: "Do you offer automation services?",
          content: "Yes, we specialize in high-efficiency business workflow automation.",
        },
        {
          id: "f3",
          title: "How does review generation work?",
          content: "We implement automated triggers to solicit feedback post-purchase.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Everything you need to know about working with us."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      text="Ready to vault your business forward?"
      buttons={[
        {
          text: "Contact Us Now",
          href: "mailto:hello@visionvault.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Services",
              href: "#features",
            },
          ],
        },
        {
          title: "Resources",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Help Center",
              href: "#",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Terms",
              href: "#",
            },
            {
              label: "Privacy",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Vision Vault. All rights reserved."
      bottomRightText="Privacy Policy"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
