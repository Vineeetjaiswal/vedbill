import './contact.css'
import ContactForm from '@/components/ContactForm';
import { Phone, Mail, MapPin, Clock, Facebook, Twitter, Linkedin, Instagram, Youtube, Send } from 'lucide-react';
import { siteConfig } from '@/lib/data';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: `Contact Us - ${siteConfig.name}`,
  description: `Get in touch with ${siteConfig.name} for support, inquiries, or feedback. We're here to help your business succeed.`,
  openGraph: {
    title: `Contact Us - ${siteConfig.name}`,
    description: `Get in touch with ${siteConfig.name} for support, inquiries, or feedback. We're here to help your business succeed.`,
    url: `${siteConfig.url}/contact`,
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
    title: `Contact Us - ${siteConfig.name}`,
    description: `Get in touch with ${siteConfig.name} for support, inquiries, or feedback. We're here to help your business succeed.`,
    images: ['/assets/logo.png']
  }
};

export default function ContactPage() {
  return (
    <div className="contact-page">
      <div className="contact-header">
        <img src="/assets/support.png" alt="Support" className="header-image" />
      </div>
      <div className="contact-wrapper">
        <div className="contact-container">
          <div className="left-section">
            <h2>Get in Touch</h2>
            <div className="contact-grid">
              <div className="contact-card">
                <div className="icon"><Phone /></div>
                <div className="info">
                  <h3>Phone Number</h3>
                  <p>+918884-555-495</p>
                </div>
                <div className="info">
                  <h3>Phone Number</h3>
                  <p>+917302-279-033</p>
                </div>
              </div>
              <div className="contact-card">
                <div className="icon"><Mail /></div>
                <div className="info">
                  <h3>Email</h3>
                  <p>support@vedbill.in</p>
                </div>
              </div>
              <div className="contact-card">
                <div className="icon"><MapPin /></div>
                <div className="info">
                  <h3>Location</h3>
                  <p>231, Katan Pahari, Shiv Durga Vihar,</p>
                  <p> Faridabad, Haryana 121009, India,</p>
                </div>
              </div>
              <div className="contact-card">
                <div className="icon"><Clock /></div>
                <div className="info">
                  <h3>Working Hours</h3>
                  <p>Monday To Saturday</p>
                  <p>09:00 AM To 09:00 PM</p>
                </div>
              </div>
            </div>
          </div>
          <div className="right-section">
            <h2>Contact Us</h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
