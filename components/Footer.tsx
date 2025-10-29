import Link from 'next/link';
import { Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';
import React from 'react';
import { siteConfig } from '../lib/data';

interface FooterProps {
  className?: string;
}

const Footer: React.FC<FooterProps> = ({ className }) => (
  <footer className={className || ''}>
    <div className="footer-content">
      <div className="footer-section">
        <h3>Quick Links</h3>
        <li><Link href="/">Home</Link></li>
        <li><Link href="/pricing">Pricing</Link></li>
        <li><Link href="/about">About Us</Link></li>
        <li><Link href="/contact">Contact</Link></li>
        <li><Link href="/policy">Privacy Policy</Link></li>
      </div>
      <div className="footer-section">
        <h3>Contact Us</h3>
        <div className="address">
          <p>{siteConfig.contacts.location.parts.address},</p>
          <p> {siteConfig.contacts.location.parts.city}, {siteConfig.contacts.location.parts.state} {siteConfig.contacts.location.parts.postalCode}, {siteConfig.contacts.location.parts.country}</p>
        </div>
        <div className="contact-info">
          <p>Phone: {siteConfig.contacts.phone}</p>
          <p>Hours: {siteConfig.contacts.workingHours}</p>
        </div>
        <div className="email">
          <p>Support Email: <a href={`mailto:${siteConfig.contacts.email}`}>{siteConfig.contacts.email}</a></p>
        </div>
      </div>
      <div className="footer-section">
        <h3>Connect With Us</h3>
        <div className="social-icons">
          <a href={siteConfig.contacts.social.facebook}><Facebook /></a>
          <a href={siteConfig.contacts.social.twitter}><Twitter /></a>
          <a href={siteConfig.contacts.social.linkedin}><Linkedin /></a>
          <a href={siteConfig.contacts.social.instagram}><Instagram /></a>
          <a href={siteConfig.contacts.social.youtube}><Youtube /></a>
        </div>
      </div>
    </div>
    <div className="footer-bottom">
      <p>&copy; 2025 VedBill. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer; 