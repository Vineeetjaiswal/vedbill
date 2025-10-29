import React from "react";
import "./home.css"
import { CheckCircle, ArrowRight, Star, StarHalf, Plus, Wand2, ArrowLeft, Facebook, Twitter, Linkedin, Instagram, Youtube, Apple, Laptop, Server } from 'lucide-react';
import DownloadButton from '@/components/DownloadButton';
import Link from 'next/link';
import FAQ from '@/components/FAQ';
import { siteConfig } from '@/lib/data';
import { Metadata } from "next";

export const metadata: Metadata = {
  title: `${siteConfig.name} - Smart Billing for Smarter Businesses`,
  description: siteConfig.description + ' Save time with our automated billing system that generates invoices, tracks payments, and manages recurring billing effortlessly.',
  openGraph: {
    title: `${siteConfig.name} - Smart Billing for Smarter Businesses`,
    description: siteConfig.description + ' Save time with our automated billing system that generates invoices, tracks payments, and manages recurring billing effortlessly.',
    url: siteConfig.url + '/',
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
    title: `${siteConfig.name} - Smart Billing for Smarter Businesses`,
    description: siteConfig.description + ' Save time with our automated billing system that generates invoices, tracks payments, and manages recurring billing effortlessly.',
    images: ['/assets/logo.png']
  }
};

export default function Home() {
  return (
    <>
    <section className="hero">
        <div className="hero-content">
            <h1>Welcome to VedBill</h1>
            <h1>Your All-in-One Billing Solution.</h1>
            <p>Smart Billing for Smarter Businesses.</p>
            <DownloadButton className="download-trigger">Download VedBill Now</DownloadButton>
        </div>
        <div className="hero-image">
            <img src="/assets/IMG_2586.JPEG" alt="VedBill Dashboard Interface" />
        </div>
    </section>
    <section className="why-us-section">
        <div className="section-container">
            <div className="why-us-content">
                <div className="why-us-text">
                    <h2>Why Businesses Trust Us</h2>
                    <ul className="trust-points">
                        <li><CheckCircle size={16} style={{marginRight: 6, verticalAlign: 'middle'}} /> Effortless Billing</li>
                        <li><CheckCircle size={16} style={{marginRight: 6, verticalAlign: 'middle'}} /> Inventory Made Simple</li>
                        <li><CheckCircle size={16} style={{marginRight: 6, verticalAlign: 'middle'}} /> E-Commerce Integration</li>
                        <li><CheckCircle size={16} style={{marginRight: 6, verticalAlign: 'middle'}} /> Stay GST-Ready or Choose Other Tax Types</li>
                        <li><CheckCircle size={16} style={{marginRight: 6, verticalAlign: 'middle'}} /> Multi-Currency Support</li>
                        <li><CheckCircle size={16} style={{marginRight: 6, verticalAlign: 'middle'}} /> Change Language Preferences</li>
                        <li><CheckCircle size={16} style={{marginRight: 6, verticalAlign: 'middle'}} /> User-Friendly Interface</li>
                        <li><CheckCircle size={16} style={{marginRight: 6, verticalAlign: 'middle'}} /> Affordable Pricing</li>
                        <li><CheckCircle size={16} style={{marginRight: 6, verticalAlign: 'middle'}} /> Free to Use on Mobile</li>
                    </ul>
                </div>
                <div className="stats-container">
                    <div className="stat-item">
                        <h3>10K+</h3>
                        <p>Active Users</p>
                    </div>
                    <div className="stat-item">
                        <h3>4.8/5</h3>
                        <p>Customer Rating</p>
                    </div>
                    <div className="stat-item">
                        <h3>12HRS</h3>
                        <p>Premium Support</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <div className="container content-container" id="content">
    <h1>Customize Your Invoices of your choice with VedBill</h1>
    </div>

    <div className="image-carousel">
        <div className="image-track">
            <img src="/assets/temp-1.webp" loading="lazy" alt="Image 1" draggable="false" />
            <img src="/assets/temp-7.webp" loading="lazy" alt="Image 2" draggable="false" />
            <img src="/assets/temp-12.webp" loading="lazy" alt="Image 3" draggable="false" />
            <img src="/assets/temp-13.webp" loading="lazy" alt="Image 4" draggable="false" />
            
            <img src="/assets/temp-1.webp" loading="lazy" alt="Image 1" draggable="false" />
            <img src="/assets/temp-7.webp" loading="lazy" alt="Image 2" draggable="false" />
            <img src="/assets/temp-12.webp" loading="lazy" alt="Image 3" draggable="false" />
            <img src="/assets/temp-13.webp" loading="lazy" alt="Image 4" draggable="false" />
            <img src="/assets/temp-1.webp" loading="lazy" alt="Image 1" draggable="false" />
            <img src="/assets/temp-7.webp" loading="lazy" alt="Image 2" draggable="false" />
            <img src="/assets/temp-12.webp" loading="lazy" alt="Image 3" draggable="false" />
            <img src="/assets/temp-13.webp" loading="lazy" alt="Image 4" draggable="false" />
        </div>
    </div>

    <section className="feature-detail left-image">
        <div className="feature-detail-container">
            <div className="feature-image">
                <img src="/assets/feature.png" alt="Automated Billing Dashboard" />
            </div>
            <div className="feature-text">
                <h2>Automated Billing Made Easy</h2>
                <p>Save time with our automated billing system that generates invoices, tracks payments, and manages recurring billing effortlessly.</p>
                <ul className="feature-bullets">
                    <li><CheckCircle size={16} style={{marginRight: 6, verticalAlign: 'middle'}} /> Invoicing</li>
                    <li><CheckCircle size={16} style={{marginRight: 6, verticalAlign: 'middle'}} /> Inventory Management</li>
                    <li><CheckCircle size={16} style={{marginRight: 6, verticalAlign: 'middle'}} /> Expense Tracking</li>
                </ul>
                <a href="#" className="learn-more">Learn More <ArrowRight size={16} style={{marginLeft: 6, verticalAlign: 'middle'}} /></a>
            </div>
        </div>
    </section>

    <section className="feature-detail right-image">
        <div className="feature-detail-container">
            <div className="feature-text">
                <h2>Comprehensive Analytics at Your Fingertips</h2>
                <p>Get actionable insights with real-time analytics to track your business performance and make informed decisions.</p>
                <ul className="feature-bullets">
                    <li><CheckCircle size={16} style={{marginRight: 6, verticalAlign: 'middle'}} /> VAT Billing</li>
                    <li><CheckCircle size={16} style={{marginRight: 6, verticalAlign: 'middle'}} /> Payment Reminders</li>
                    <li><CheckCircle size={16} style={{marginRight: 6, verticalAlign: 'middle'}} /> Multi User Access</li>
                </ul>
                <a href="#" className="learn-more">Learn More <ArrowRight size={16} style={{marginLeft: 6, verticalAlign: 'middle'}} /></a>
            </div>
            <div className="feature-image">
                <img src="/assets/fastbilling.webp" alt="fastbilling" />
            </div>
        </div>
    </section>

    <section className="feature-detail left-image">
        <div className="feature-detail-container">
            <div className="feature-image">
                <img src="/assets/inventory.gif" alt="Automated Billing Dashboard" />
            </div>
            <div className="feature-text">
                <h2>Inventory Management Made Simple</h2>
                <ul className="feature-bullets">
                    <li><CheckCircle size={16} style={{marginRight: 6, verticalAlign: 'middle'}} /> Current inventory</li>
                    <li><CheckCircle size={16} style={{marginRight: 6, verticalAlign: 'middle'}} /> Openning Stock</li>
                    <li><CheckCircle size={16} style={{marginRight: 6, verticalAlign: 'middle'}} /> Closing Stock</li>
                </ul>
                <a href="#" className="learn-more">Learn More <ArrowRight size={16} style={{marginLeft: 6, verticalAlign: 'middle'}} /></a>
            </div>
        </div>
    </section>

     <section className="feature-detail right-image">
        <div className="feature-detail-container">
            <div className="feature-text">
                <h2>Multi-Language Support</h2>
                <ul className="feature-bullets">
                    <li><CheckCircle size={16} style={{marginRight: 6, verticalAlign: 'middle'}} /> Change Language Preferences</li>
                    <li><CheckCircle size={16} style={{marginRight: 6, verticalAlign: 'middle'}} /> Region-Specific Translations</li>
                    <li><CheckCircle size={16} style={{marginRight: 6, verticalAlign: 'middle'}} /> Read and Write in Multiple Languages</li>
                </ul>
                <a href="#" className="learn-more">Learn More <ArrowRight size={16} style={{marginLeft: 6, verticalAlign: 'middle'}} /></a>
            </div>
            <div className="feature-image">
                <img src="/assets/lang.gif" alt="Multi-Language" />
            </div>
        </div>
    </section>

    <section className="download">
        <div className="download-content">
            <h2>Start Your Free Trial Today!</h2>
            <p>Download our software to take your billing process to the next level</p>
            <DownloadButton className="download-btn download-trigger">Download Now</DownloadButton>
            <div className="os-options">
                <div className="os-option">
                    <Laptop size={24} style={{verticalAlign: 'middle'}} />
                    <span>Windows</span>
                </div>
                <div className="os-option">
                    <Apple size={24} style={{verticalAlign: 'middle'}} />
                    <span>Mac</span>
                </div>
                <div className="os-option">
                    <Server size={24} style={{verticalAlign: 'middle'}} />
                    <span>Linux</span>
                </div>
            </div>
        </div>
    </section>

    <div className="container Secondcontent-containers" id="secondcontent">
        <h1>Digitally Manage Your Business with Powerful Features</h1>
    </div>

    <div className="unique-feature-section">
        <div className="feature-card">
            <img src="assets/exchange.gif" loading="lazy" alt="Multi-Currency Support" width="40" height="40" />
            <h3>Multi-Currency Support</h3>
            <p>Seamlessly handle transactions in multiple currencies to cater to global customers.</p>
        </div>
        <div className="feature-card">
            <img src="assets/translator.gif" loading="lazy" alt="Multi-Language Support" width="40" height="40" />
            <h3>Multi-Language Support</h3>
            <p>Our app is available in multiple languages, ensuring seamless usability for everyone.</p>
        </div>
        <div className="feature-card">
            <img src="assets/backup.gif" loading="lazy" alt="Auto Backup" width="40" height="40" />
            <h3>Auto Backup</h3>
            <p>Automatically back up your data to ensure it's safe and easily recoverable.</p>
        </div>
        <div className="feature-card">
            <img src="assets/settings.gif" loading="lazy" alt="Custom Invoice" width="40" height="40" />
            <h3>Custom Invoice</h3>
            <p>Create invoices tailored to your brand with personalized templates and fields.</p>
        </div>
        <div className="feature-card">
            <img src="assets/paper-plane.gif" loading="lazy" alt="Payment Reminder" width="40" height="40" />
            <h3>Payment Reminder</h3>
            <p>Automatically send reminders to clients for pending payments, ensuring timely settlements.</p>
        </div>
        <div className="feature-card">
            <img src="assets/search.gif" loading="lazy" alt="GST Filing" width="40" height="40" />
            <h3>GST Filing</h3>
            <p>Seamlessly generate and file GST-compliant invoices, ensuring your business stays tax-ready.</p>
        </div>
    </div>

    <section className="testimonials">
        <div className="container">
            <h2>What Our Customers Say</h2>
            <div className="testimonials-grid">
                <div className="testimonial-card">
                    <div className="rating">
                        <Star size={16} style={{color: '#FFD700', verticalAlign: 'middle'}} />
                        <Star size={16} style={{color: '#FFD700', verticalAlign: 'middle'}} />
                        <Star size={16} style={{color: '#FFD700', verticalAlign: 'middle'}} />
                        <Star size={16} style={{color: '#FFD700', verticalAlign: 'middle'}} />
                        <Star size={16} style={{color: '#FFD700', verticalAlign: 'middle'}} />
                    </div>
                    <div className="quote">"VedBill has transformed our billing process. The software is intuitive and the inventory management features have saved us countless hours."</div>
                    <div className="author">
                        <img src="/assets/smallbusines.JPG" alt="Business Owner" />
                        <div className="author-info">
                            <h4>Rakesh</h4>
                            <p>Small Business Owner</p>
                        </div>
                    </div>
                </div>

                <div className="testimonial-card">
                    <div className="rating">
                        <Star size={16} style={{color: '#FFD700', verticalAlign: 'middle'}} />
                        <Star size={16} style={{color: '#FFD700', verticalAlign: 'middle'}} />
                        <Star size={16} style={{color: '#FFD700', verticalAlign: 'middle'}} />
                        <Star size={16} style={{color: '#FFD700', verticalAlign: 'middle'}} />
                        <StarHalf size={16} style={{color: '#FFD700', verticalAlign: 'middle'}} />
                    </div>
                    <div className="quote">"The GST compliance features are a game-changer. Everything is automated and always up to date with the latest regulations."</div>
                    <div className="author">
                        <img src="/assets/accountant.JPG" alt="Accountant" />
                        <div className="author-info">
                            <h4>Alok Gupta</h4>
                            <p>Chartered Accountant</p>
                        </div>
                    </div>
                </div>

                <div className="testimonial-card">
                    <div className="rating">
                        <Star size={16} style={{color: '#FFD700', verticalAlign: 'middle'}} />
                        <Star size={16} style={{color: '#FFD700', verticalAlign: 'middle'}} />
                        <Star size={16} style={{color: '#FFD700', verticalAlign: 'middle'}} />
                        <Star size={16} style={{color: '#FFD700', verticalAlign: 'middle'}} />
                        <StarHalf size={16} style={{color: '#FFD700', verticalAlign: 'middle'}} />
                    </div>
                    <div className="quote">"Customer support is exceptional. Any questions we have are answered promptly, and the team is always helpful."</div>
                    <div className="author">
                        <img src="/assets/retail.JPG" alt="Retail Manager" />
                        <div className="author-info">
                            <h4>Suman Jha</h4>
                            <p>Retail Manager</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <FAQ
      faqs={[
        {
          question: 'What is VedBill software?',
          answer:
            'VedBill is a comprehensive billing and inventory management software designed for small and medium businesses. It helps you create invoices, manage inventory, and handle accounting tasks efficiently.',
        },
        {
          question: 'Is VedBill GST compliant?',
          answer:
            'Yes, VedBill is fully GST compliant and regularly updated with the latest tax regulations. It helps you generate GST-compliant invoices and manage your tax returns effectively.',
        },
        {
          question: 'Can I use VedBill on multiple devices?',
          answer:
            'Yes, VedBill can be used on multiple devices including desktop, laptop, and mobile phones. Your data syncs automatically across all devices.',
        },
        {
          question: 'Do you offer customer support?',
          answer:
            'Yes, we offer 12-hour premium customer support to help you with any questions or issues. Our support team is available via phone, email, and chat.',
        },
      ]}
    />
    </>
  );
}
