import React, { useState, useEffect, memo } from "react";
import Link from 'next/link';
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Phone } from "lucide-react";

const LOGO_URL = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69422c93689f955153cce087/c36803d3b_VitalityOriginal.png";
const APPLY_URL = "https://marshallcapitalgrp.my.site.com/applicants/s/app";

const navigationLinks = [
  {
    label: "About",
    dropdown: [
      { label: "Who We Are", path: "WhoWeAre" },
      { label: "Meet The Team", path: "MeetTheTeam" },
      { label: "Recently Funded Deals", path: "RecentlyFundedDeals" }
    ]
  },
  {
    label: "Get Financing",
    dropdown: [
      { label: "Get Financing Today", path: "GetFinancing" },
      { label: "Equipment Loans", path: "Loans" },
      { label: "Equipment Leases", path: "Leases" },
      { label: "Working Capital", path: "WorkingCapital" }
    ]
  },
  {
    label: "Offer Financing",
    dropdown: [
      { label: "Vendors & Dealers", path: "VendorsAndDealers" },
      { label: "Third-Party Originators", path: "ThirdPartyOriginators" }
    ]
  },
  {
    label: "Industries",
    dropdown: [
      { label: "Commercial Trucks", path: "CommercialTruckFinancing" },
      { label: "Commercial Trailers", path: "CommercialTrailerFinancing" },
      { label: "Agricultural Equipment", path: "AgriculturalEquipmentLoans" },
      { label: "Medical Equipment", path: "MedicalEquipmentFinancing" },
      { label: "Medical Transportation", path: "MedicalTransportationFinancing" },
      { label: "Construction Equipment", path: "ConstructionEquipmentLoans" },
      { label: "Manufacturing Equipment", path: "ManufacturingEquipmentFinancing" },
      { label: "Landscaping Equipment", path: "LandscapingEquipmentLoans" },
      { label: "Auto Repair Equipment", path: "AutoRepairEquipmentFinancing" },
      { label: "Printing Equipment", path: "PrintingEquipmentFinancing" },
      { label: "Waste & Recycling", path: "WasteRecyclingEquipment" },
      { label: "Other Equipment", path: "OtherBusinessEquipmentFinancing" }
    ]
  },
  {
    label: "Resources",
    dropdown: [
      { label: "Finance Calculator", path: "FinanceCalculator" },
      { label: "Section 179 Calculator", path: "Section179Calculator" },
      { label: "FAQ", path: "FAQ" }
    ]
  }
];

const Navigation = memo(function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    window.addEventListener("scroll", () => {});
    return () => window.removeEventListener("scroll", () => {});
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-100 transition-all duration-500">
      <div className="max-w-7xl mx-auto px-2 lg:px-4">
        <div className="flex items-center justify-between h-24">
          <Link href="/" className="flex items-center -ml-2">
            <img
              src={LOGO_URL}
              alt="Vitality Finance - Equipment Financing"
              className="h-12 md:h-14 w-auto"
              width="200"
              height="64"
              loading="eager"
              fetchPriority="high"
            />
          </Link>

          <div className="hidden lg:flex items-center space-x-0.5">
            {navigationLinks.map((link, index) => (
              <div
                key={index}
                className="relative group"
                onMouseEnter={() => setOpenDropdown(index)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className="px-2 py-2 font-semibold flex items-center gap-1 transition-all duration-300 text-sm tracking-wide text-[#02084b]">
                  {link.label}
                  <ChevronDown className="w-4 h-4" />
                </button>

                <AnimatePresence>
                  {openDropdown === index && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-3 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100/50 py-3 backdrop-blur-xl max-h-[70vh] overflow-y-auto"
                    >
                      {link.dropdown.map((item, idx) => (
                        <Link
                          key={idx}
                          href={`/${item.path}`}
                          className="block px-5 py-3 transition-all duration-200 text-[15px] font-medium rounded-xl mx-2 hover:bg-blue-50 text-[#02084b]"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-2">
            <a href="tel:3612082501" className="flex items-center gap-1 font-semibold transition-colors text-sm whitespace-nowrap text-[#6b7280]">
              <Phone className="w-4 h-4" />
              (361) 208-2501
            </a>
            <a href={APPLY_URL} target="_blank" rel="noopener noreferrer">
              <button className="bg-[#02084b] hover:bg-[#1e3a5f] text-white rounded-md px-6 py-3 text-sm font-bold transition-all duration-300">
                Apply Now
              </button>
            </a>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100"
          >
            <div className="px-4 py-6 space-y-4">
              {navigationLinks.map((link, index) => (
                <div key={index}>
                  <button
                    onClick={() => setOpenDropdown(openDropdown === index ? null : index)}
                    className="w-full flex items-center justify-between py-2 text-gray-700 font-medium"
                  >
                    {link.label}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${openDropdown === index ? "rotate-180" : ""}`}
                    />
                  </button>
                  {openDropdown === index && (
                    <div className="pl-4 space-y-2 mt-2 max-h-[50vh] overflow-y-auto">
                      {link.dropdown.map((item, idx) => (
                        <Link
                          key={idx}
                          href={`/${item.path}`}
                          className="block py-2 text-gray-600 hover:text-[#02084b]"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <a href={APPLY_URL} target="_blank" rel="noopener noreferrer">
                <button className="w-full bg-[#02084b] hover:bg-[#1e3a5f] text-white mt-4 rounded-md py-3 font-bold">
                  Apply Now
                </button>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
});

export default Navigation;
