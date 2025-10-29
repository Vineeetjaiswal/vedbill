import CTAButtons from '@/components/CTAButtons';
import './about.css'
import { CheckCircle, Target, Eye, Heart, Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';
import Link from 'next/link';
import { siteConfig } from '@/lib/data';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: `About Us - ${siteConfig.name}`,
  description: `Learn about ${siteConfig.name}'s mission to empower MSMEs with smart, affordable billing and business management solutions.`,
  openGraph: {
    title: `About Us - ${siteConfig.name}`,
    description: `Learn about ${siteConfig.name}'s mission to empower MSMEs with smart, affordable billing and business management solutions.`,
    url: `${siteConfig.url}/about`,
    siteName: siteConfig.name,
    images: [
      {
        url: '/assets/logo.png',
        width: 800,
        height: 600,
        alt: `${siteConfig.name} Logo`
      }
    ],
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: `About Us - ${siteConfig.name}`,
    description: `Learn about ${siteConfig.name}'s mission to empower MSMEs with smart, affordable billing and business management solutions.`,
    images: ['/assets/logo.png']
  }
};

export default function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1>ABOUT US</h1>
            <p>
              Empowering Businesses, One Invoice at a Time
              <br />
              <br />
              VedBill is a cutting-edge solution for small and medium businesses (MSMEs) looking to streamline their financial operations and manage costs effectively. Our platform offers a comprehensive suite of tools and features designed to simplify the invoicing process, from creating and sending invoices to tracking payments and managing financial reports.
            </p>
          </div>
          <div className="features-box">
            <div className="feature-item">
              <div className="feature-icon">
                <CheckCircle />
              </div>
              <div className="feature-text">Support 24/7</div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <CheckCircle />
              </div>
              <div className="feature-text">Your Satisfaction is Guaranteed</div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <CheckCircle />
              </div>
              <div className="feature-text">Honest Prices</div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <CheckCircle />
              </div>
              <div className="feature-text">Perfect solution</div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-story">
        <div className="story-content">
          <h2>OUR STORY</h2>
          <br />
          <br />
          <h3>The story of VedBill began with a simple idea shared among a group of friends. We realized that small and medium businesses (MSMEs) face countless challenges, from managing daily operations to handling finances, all while keeping costs under control. This inspired us to create a solution that would make managing a business simpler, more efficient, and, most importantly, affordable.</h3>
        </div>
      </section>

      <section className="mvv-section">
        <div className="section-container">
          <div className="mvv-grid">
            <div className="mvv-card">
              <Target />
              <h3>Our Mission</h3>
              <p>We set out to design a software that combines robust features with an intuitive interface, ensuring it's accessible to all types of businesses. Our mission was clear: to empower MSMEs with tools that help them grow and thrive in an increasingly digital world.</p>
            </div>
            <div className="mvv-card">
              <Eye />
              <h3>Our Vision</h3>
                <p>At VedBill, we envision a world where every small and medium business has access to advanced yet affordable technology that simplifies their operations and helps them focus on what matters most—growth and success.</p>
            </div>
            <div className="mvv-card">
              <Heart />
              <h3>Our Values</h3>
              <ul className="values-list">
                <li>Affordability: High-quality software that fits every budget.</li>
                <li>Innovation: Continuously adding features to meet evolving business needs</li>
                <li>Accessibility: User-friendly solutions that anyone can operate.</li>
                <li>Empowerment: Helping MSMEs stay competitive and grow sustainably.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="section-container">
          <h2>We're proud to be a part of your business journey, and we can't wait to see how VedBill helps you achieve your goals.</h2>
          <div className="cta-buttons">
            <CTAButtons />
          </div>
        </div>
      </section>
    </div>
  );
}
