"use client";
import Link from "next/link";
import DownloadButton from "./DownloadButton";
import React from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { useModalContext } from '@/store/modal-store';

interface NavbarProps {
  className?: string;
}

const Navbar: React.FC<NavbarProps> = ({ className }) => {
  const isMobile = useIsMobile();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const { openModal } = useModalContext();
  const handleNavItemClick = () => {
    if (isMobile) setMenuOpen(false);
  };

  return (
    <nav className={`navbar${className ? " " + className : ""}`}>
      <div className="brand-title">
        <Link href="/">
          <img src="/assets/logo.png" alt="VedBill Logo" className="logo" />
        </Link>
      </div>

      <button
        className="toggle-button"
        onClick={() => {
          setMenuOpen((prev) => !prev);
        }}
      >
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </button>

      <div
        className={`navbar-links ${isMobile ? (menuOpen ? "active" : "") : ""}`}
      >
        <ul>
          <li>
            <Link href="/" onClick={handleNavItemClick}>
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" onClick={handleNavItemClick}>
              About
            </Link>
          </li>
          <li>
            <Link href="/pricing" onClick={handleNavItemClick}>
              Pricing
            </Link>
          </li>
          <li>
            <button
              onClick={() => {
                openModal('bookDemo');
                handleNavItemClick()
              }}
            >
              Book a Demo
            </button>
          </li>
          <li>
            <Link href="/contact" onClick={handleNavItemClick}>
              Contact
            </Link>
          </li>
          <li>
            <DownloadButton
              className="download-trigger"
              onClick={handleNavItemClick}
            >
              Download
            </DownloadButton>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
