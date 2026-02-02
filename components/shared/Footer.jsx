import React from "react";
import Link from 'next/link';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";

const LOGO_URL = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69422c93689f955153cce087/c36803d3b_VitalityOriginal.png";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 text-gray-900 py-6" role="contentinfo" aria-label="Site footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div className="col-span-2 md:col-span-1">
            <img
              src={LOGO_URL}
              alt="Vitality Finance Logo - Equipment Financing Company"
              className="h-12 w-auto mb-4"
              loading="lazy"
            />
          </div>
          <nav className="flex flex-col" aria-label="Company links">
            <h3 className="font-semibold mb-2 text-sm text-gray-900">Company</h3>
            <ul className="space-y-0">
              <li>
                <Link href="/WhoWeAre" className="block py-1 text-sm text-gray-600 hover:text-[#02084b] transition-colors">
                  Who We Are
                </Link>
              </li>
              <li>
                <Link href="/MeetTheTeam" className="block py-1 text-sm text-gray-600 hover:text-[#02084b] transition-colors">
                  Meet The Team
                </Link>
              </li>
              <li>
                <Link href="/Locations" className="block py-1 text-sm text-gray-600 hover:text-[#02084b] transition-colors">
                  Locations
                </Link>
              </li>
            </ul>
          </nav>
          <nav className="flex flex-col" aria-label="Financing">
            <h3 className="font-semibold mb-2 text-sm text-gray-900">Financing</h3>
            <ul className="space-y-0">
              <li>
                <Link href="/GetFinancing" className="block py-1 text-sm text-gray-600 hover:text-[#02084b] transition-colors">
                  Get Financing
                </Link>
              </li>
              <li>
                <Link href="/VendorsAndDealers" className="block py-1 text-sm text-gray-600 hover:text-[#02084b] transition-colors">
                  Offer Financing
                </Link>
              </li>
              <li>
                <Link href="/FinanceCalculator" className="block py-1 text-sm text-gray-600 hover:text-[#02084b] transition-colors">
                  Calculator
                </Link>
              </li>
            </ul>
          </nav>
          <nav className="flex flex-col" aria-label="Resources">
            <h3 className="font-semibold mb-2 text-sm text-gray-900">Resources</h3>
            <ul className="space-y-0">
              <li>
                <Link href="/FAQ" className="block py-1 text-sm text-gray-600 hover:text-[#02084b] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/PrivacyPolicy" className="block py-1 text-sm text-gray-600 hover:text-[#02084b] transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className="border-t border-gray-200 mt-4 pt-4">
          <div className="flex flex-col items-center mb-4">
            <address className="text-sm text-gray-600 mb-3 not-italic text-center">
              <div className="flex items-center justify-center gap-2">
                <MapPin className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                <span>104 Kelly Drive, STE A, Victoria, TX 77904</span>
              </div>
            </address>
            <div className="flex gap-3 mb-4" role="navigation" aria-label="Social media links">
              <a href="https://www.facebook.com/p/Marshall-Capital-Group-61558453912490/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-100 hover:bg-[#02084b] hover:text-white rounded-xl flex items-center justify-center transition-all duration-300 text-gray-700" aria-label="Visit Marshall Capital Group on Facebook - Equipment Financing Updates" title="Follow Marshall Capital Group on Facebook">
                <Facebook className="w-5 h-5" aria-hidden="true" />
              </a>
              <a href="https://www.instagram.com/marshallcapitalgroupfinance/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-100 hover:bg-[#02084b] hover:text-white rounded-xl flex items-center justify-center transition-all duration-300 text-gray-700" aria-label="Follow Marshall Capital Group on Instagram - Equipment Financing Tips" title="Follow Marshall Capital Group on Instagram">
                <Instagram className="w-5 h-5" aria-hidden="true" />
              </a>
              <a href="https://www.linkedin.com/company/marshall-capital-group" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-100 hover:bg-[#02084b] hover:text-white rounded-xl flex items-center justify-center transition-all duration-300 text-gray-700" aria-label="Connect with Marshall Capital Group on LinkedIn - Business Equipment Financing" title="Connect with Marshall Capital Group on LinkedIn">
                <Linkedin className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="tel:+13612082501" aria-label="Call Vitality Finance at (361) 208-2501 for Equipment Financing" className="inline-flex items-center gap-2 border border-gray-300 rounded-md px-4 py-2 hover:bg-gray-100">
                <Phone className="w-4 h-4" />
                (361) 208-2501
              </a>
              <a href="mailto:finance@vitalitylend.com" aria-label="Email Vitality Finance for Equipment Financing Questions" className="inline-flex items-center gap-2 border border-gray-300 rounded-md px-4 py-2 hover:bg-gray-100">
                <Mail className="w-4 h-4" />
                finance@vitalitylend.com
              </a>
            </div>
          </div>
          <div className="text-xs text-gray-500 leading-relaxed mb-4 max-w-5xl mx-auto text-center bg-gray-50 p-4 rounded-lg border border-gray-200">
            <p>
              Terms and conditions may vary by applicant qualifications, asset type, lender policies, and market conditions. Vitality Finance makes no guarantees of approval or funding. Information submitted through this website may be shared with trusted financing partners for underwriting purposes. By using this site, you agree to our Privacy Policy and Terms of Use. This site uses AI technologies to assist in loan assessment and lead intake. By submitting any forms on this site, you consent to receive communications electronically and agree that your electronic signature is valid and legally binding.
            </p>
          </div>
          <div className="text-center text-gray-600">
            <p className="text-xs">© {new Date().getFullYear()} Vitality Finance, a division of Marshall Capital Group, LLC</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
