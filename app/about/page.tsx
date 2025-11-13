import CTAButtons from '@/components/CTAButtons';
import './about.css';
import { CheckCircle, Target, Eye, Heart } from 'lucide-react';
import { siteConfig } from '@/lib/data';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: `About Us - ${siteConfig.name}`,
  description: `Learn about ${siteConfig.name}'s mission to empower MSMEs with smart, affordable billing and business management solutions.`,
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 text-gray-800">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 mb-6 drop-shadow-lg">
            ABOUT US
          </h1>
          <p className="text-lg md:text-xl leading-relaxed max-w-3xl mx-auto text-gray-700">
            Empowering Businesses, One Invoice at a Time. <br /><br />
            VedBill is a next‑generation solution built to simplify the financial operations
            of MSMEs with smart, fast, and intuitive tools.
          </p>

          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              'Support 24/7',
              'Your Satisfaction is Guaranteed',
              'Honest Prices',
              'Perfect Solution',
            ].map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition-all duration-300"
              >
                <CheckCircle className="w-10 h-10 text-indigo-600 mb-3" />
                <span className="font-medium text-gray-700 text-sm md:text-base text-center">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STORY SECTION */}
      <section className="py-24 bg-white relative">
        <div className="absolute inset-0 bg-gray-50" />
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900 tracking-tight">OUR STORY</h2>
          <p className="mt-8 text-lg text-gray-700 leading-relaxed">
            The story of VedBill began with a simple idea among friends: make powerful
            business tools accessible & affordable to every MSME.
            <br /><br />
            We saw how businesses struggled juggling daily operations and financial
            management—so we created a solution that reduces complexity and boosts
            productivity.
          </p>
        </div>
      </section>

      {/* MISSION VISION VALUES */}
      <section className="py-24 bg-gradient-to-b from-indigo-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-10">

            {/* Mission */}
            <div className="bg-white shadow-lg rounded-2xl p-8 hover:-translate-y-1 transition-all duration-300 text-center">
              <Target className="w-12 h-12 mx-auto text-indigo-600 mb-4" />
              <h3 className="text-2xl font-semibold mb-3">Our Mission</h3>
              <p className="text-gray-600 text-base leading-relaxed">
                To empower MSMEs with modern tools that simplify invoicing, billing,
                payments, and business growth.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-white shadow-lg rounded-2xl p-8 hover:-translate-y-1 transition-all duration-300 text-center">
              <Eye className="w-12 h-12 mx-auto text-indigo-600 mb-4" />
              <h3 className="text-2xl font-semibold mb-3">Our Vision</h3>
              <p className="text-gray-600 text-base leading-relaxed">
                A world where every business—big or small—has access to simple,
                powerful, and affordable technology.
              </p>
            </div>

            {/* Values */}
            <div className="bg-white shadow-lg rounded-2xl p-8 hover:-translate-y-1 transition-all duration-300">
              <Heart className="w-12 h-12 mx-auto text-indigo-600 mb-4" />
              <h3 className="text-2xl font-semibold mb-3 text-center">Our Values</h3>

              <ul className="space-y-3 text-gray-600 text-base">
                <li>• Affordability: Premium software at a fair price</li>
                <li>• Innovation: Always improving & evolving</li>
                <li>• Accessibility: Easy for anyone to use</li>
                <li>• Empowerment: Helping MSMEs grow sustainably</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 text-center bg-indigo-600 text-white">
        <h2 className="text-3xl md:text-4xl font-bold max-w-3xl mx-auto mb-8 leading-snug">
          We're proud to be a part of your business journey—
          and excited to see how VedBill helps you grow.
        </h2>

        <div className="flex justify-center">
          <CTAButtons />
        </div>
      </section>
    </div>
  );
}
