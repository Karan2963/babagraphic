'use client';

import React from 'react';

interface PlanFeature {
  label: string;
  included?: boolean;
}

interface WebsitePlan {
  id: string;
  name: string;
  subtitle: string;
  originalPrice?: string;
  price: string;
  gstNote: string;
  discountBadge?: string;
  highlightBadge?: string;
  headerGradient: string;
  accentCheck: string;
  accentButton: string;
  borderClass: string;
  features: (string | PlanFeature)[];
}

const businessWebsitePlans: WebsitePlan[] = [
  {
    id: 'basic-one-page-plan',
    name: 'Basic One Page Plan',
    subtitle: 'Simple one-page website build only',
    price: '₹3,000',
    gstNote: 'Domain & Hosting Not Included',
    highlightBadge: 'Starter',
    headerGradient: 'from-sky-500 to-cyan-600',
    accentCheck: 'text-sky-600',
    accentButton: 'bg-sky-600 hover:bg-sky-700 text-white',
    borderClass: 'border-sky-200',
    features: [
      '1 Page Basic Website',
      'Website Design & Build Only',
      '100% Responsive Design',
      'Call Button Integration',
      'WhatsApp Button Integration',
      'Social Media Integration',
      'Contact / Inquiry Section',
      { label: 'No Domain Name Provided', included: false },
      { label: 'No Hosting Provided', included: false },
    ],
  },
  {
    id: 'standard-plan',
    name: 'Standard Plan',
    subtitle: 'Ideal for startups & small businesses',
    originalPrice: '₹10,000',
    price: '₹7,999',
    gstNote: '(+18% GST ₹1,440)',
    discountBadge: '20% OFF',
    headerGradient: 'from-blue-600 to-indigo-600',
    accentCheck: 'text-blue-600',
    accentButton: 'bg-blue-600 hover:bg-blue-700 text-white',
    borderClass: 'border-slate-200',
    features: [
      '5 Pages Website',
      '1 Year Free Domain Name (.com, .in, .org)',
      '1 Year Free Cloud Hosting',
      'Dynamic Website (Premium Design)',
      'Admin Access',
      'Unlimited Images & Videos Upload',
      'Free SSL Certificates',
      '5 Free Email IDs',
      'SEO Friendly Website',
      '100% Responsive Website',
      'Live Chat Integration',
      'Payment Gateway Integration',
      'Social Media Integration',
      'Call Button Integration',
      'WhatsApp Button Integration',
      'Inquiry Form',
      '1 Year Free Technical Support For Website',
      'Annual Renewal For Hosting ₹5,000',
    ],
  },
  {
    id: 'premium-plan',
    name: 'Premium Plan',
    subtitle: 'Best for growing brands & online stores',
    originalPrice: '₹20,000',
    price: '₹13,999',
    gstNote: '(+18% GST ₹2,520)',
    discountBadge: '30% OFF',
    highlightBadge: 'Most Popular',
    headerGradient: 'from-indigo-600 to-purple-600',
    accentCheck: 'text-indigo-600',
    accentButton: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    borderClass: 'border-indigo-400 ring-2 ring-indigo-500/20',
    features: [
      '12 Pages Website',
      '1 Year Free Domain Name (.com, .in, .org)',
      '1 Year Free Cloud Hosting',
      'Dynamic Website (Premium Design)',
      'Admin Access',
      'Google Search Console Setup',
      'Unlimited Images & Videos Upload',
      'Free SSL Certificates',
      '10 Free Email IDs',
      'SEO Friendly Website',
      '100% Responsive Website',
      'Live Chat Integration',
      'Payment Gateway Integration',
      'Social Media Integration',
      'Call Button Integration',
      'WhatsApp Button Integration',
      'Inquiry Form',
      'WooCommerce Features',
      '1 Year Free Technical Support For Website',
      'Annual Renewal For Hosting ₹5,000',
    ],
  },
  {
    id: 'custom-plan',
    name: 'Custom Plan',
    subtitle: 'Tailored to your exact business requirements',
    price: 'Custom',
    gstNote: '(+18% GST Applicable)',
    highlightBadge: 'Flexible',
    headerGradient: 'from-slate-800 to-slate-900',
    accentCheck: 'text-slate-700',
    accentButton: 'bg-slate-900 hover:bg-slate-800 text-white',
    borderClass: 'border-slate-300',
    features: [
      'Pages: According to Requirement',
      '1 Year Free Domain Name (.com, .in, .org)',
      '1 Year Free Cloud Hosting',
      'Dynamic Website',
      'Admin Access',
      'Google Search Console Setup',
      'Unlimited Images & Videos Upload',
      'Free SSL Certificates',
      '10 Free Email IDs',
      'SEO Friendly Website',
      '100% Responsive Website',
      'Live Chat Integration',
      'Payment Gateway Integration',
      'Social Media Integration',
      'Call Button Integration',
      'WhatsApp Button Integration',
      'Inquiry Form',
      'WooCommerce Features',
      '1 Year Free Technical Support For Website',
      'Annual Renewal For Hosting ₹5,000',
    ],
  },
];

const ecommerceWebsitePlans: WebsitePlan[] = [
  {
    id: 'premium-ecommerce-plan',
    name: 'Premium Design E-commerce Plan',
    subtitle: 'Complete online shopping store with automation',
    originalPrice: '₹30,000',
    price: '₹21,999',
    gstNote: '(+18% GST ₹3,960)',
    discountBadge: '27% OFF',
    headerGradient: 'from-amber-500 to-orange-600',
    accentCheck: 'text-amber-600',
    accentButton: 'bg-amber-500 hover:bg-amber-600 text-white',
    borderClass: 'border-amber-200',
    features: [
      '30 Pages Website',
      '1 Year Free Domain Name (.com, .in, .org)',
      '1 Year Free Cloud Hosting',
      '20 Product Categories',
      '30 Product Listings From Our Side',
      'Premium Design',
      'Dynamic Website',
      'Admin Access',
      'Google Search Console Setup',
      'Unlimited Images & Videos Upload',
      'Free SSL Certificates',
      '10 Free Email IDs',
      'Premium Theme',
      'SEO Friendly Website',
      '100% Responsive Website',
      'Live Chat Integration',
      'Payment Gateway Integration',
      'Social Media Integration',
      'Call Button Integration',
      'WhatsApp Button Integration',
      'Inquiry Form',
      'E-commerce Features',
      'Product Variation Features',
      'Auto Invoice Bill Generator Features',
      'Wallet System Features',
      'Order Notification Features',
      'OTP Verification Features',
      '1 Year Free Technical Support For Website',
      'Annual Renewal For Hosting ₹5,000',
    ],
  },
  {
    id: 'multi-vendor-plan',
    name: 'Multi-vendor Business & E-commerce Plan',
    subtitle: 'Full marketplace platform for multiple sellers',
    originalPrice: '₹60,000',
    price: '₹50,000',
    gstNote: '(+18% GST ₹9,000)',
    discountBadge: '17% OFF',
    highlightBadge: 'Best Value',
    headerGradient: 'from-emerald-600 to-teal-600',
    accentCheck: 'text-emerald-600',
    accentButton: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    borderClass: 'border-emerald-400 ring-2 ring-emerald-500/20',
    features: [
      '40 Pages Website',
      '1 Year Free Domain Name (.com, .in, .org)',
      '1 Year Free Cloud Hosting',
      '50 Product Categories',
      '30 Product Listings From Our Side',
      'Premium Design',
      'Dynamic Website',
      'Admin Access',
      'Google Search Console Setup',
      'Dynamic Multi-Vendor Website',
      'Unlimited Images & Videos Upload',
      'Free SSL Certificates',
      '10 Free Email IDs',
      'SEO Friendly Website',
      '100% Responsive Website',
      'Live Chat Integration',
      'Payment Gateway Integration',
      'Social Media Integration',
      'Call Button Integration',
      'WhatsApp Button Integration',
      'Inquiry Form',
      'Multi-Level E-commerce Features',
      'Product Variation Features',
      'Auto Invoice Bill Generator Features',
      'Wallet System Features',
      'Order Notification Features',
      'OTP Verification Features',
      '1 Year Free Technical Support For Website',
      'Annual Renewal For Hosting ₹5,000',
    ],
  },
  {
    id: 'custom-multi-vendor-plan',
    name: 'Custom Multi-vendor Business & E-commerce Plan',
    subtitle: 'Enterprise multi-vendor build scaled to your needs',
    price: 'Custom',
    gstNote: '(+18% GST Applicable)',
    highlightBadge: 'Enterprise Custom',
    headerGradient: 'from-cyan-700 to-blue-900',
    accentCheck: 'text-cyan-700',
    accentButton: 'bg-cyan-700 hover:bg-cyan-800 text-white',
    borderClass: 'border-slate-300',
    features: [
      'Pages: According to the Requirements',
      '1 Year Free Domain Name (.com, .in, .org)',
      '1 Year Free Cloud Hosting',
      'Product Categories: According to Requirements',
      'Product Listings From Our Side: According to Requirements',
      'Premium Design',
      'Dynamic Website',
      'Admin Access',
      'Google Search Console Setup',
      'Dynamic Multi-Vendor Website',
      'Unlimited Images & Videos Upload',
      'Free SSL Certificates',
      '10 Free Email IDs',
      'SEO Friendly Website',
      '100% Responsive Website',
      'Live Chat Integration',
      'Payment Gateway Integration',
      'Social Media Integration',
      'Call Button Integration',
      'WhatsApp Button Integration',
      'Inquiry Form',
      'Multi-Level E-commerce Features',
      'Product Variation Features',
      'Auto Invoice Bill Generator Features',
      'Wallet System Features',
      'Order Notification Features',
      'OTP Verification Features',
      '1 Year Free Technical Support For Website',
      'Annual Renewal For Hosting ₹5,000',
    ],
  },
];

function PlanCard({ plan }: { plan: WebsitePlan }) {
  const includedCount = plan.features.filter((f) => typeof f === 'string' || f.included !== false).length;
  const whatsappText = encodeURIComponent(
    `Hello BABA Graphics, I am interested in the "${plan.name}" (${plan.price} ${plan.gstNote}). Please share more details.`
  );

  return (
    <div
      className={`bg-white rounded-3xl border ${plan.borderClass} shadow-lg hover:shadow-2xl transition duration-300 flex flex-col overflow-hidden`}
    >
      {/* Header */}
      <div className={`bg-gradient-to-br ${plan.headerGradient} p-6 text-white relative`}>
        <div className="flex items-start justify-between gap-2 mb-3">
          {plan.highlightBadge ? (
            <span className="inline-flex items-center gap-1 bg-white/20 backdrop-blur-sm text-white text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full">
              <i className="fa-solid fa-star text-[9px]"></i> {plan.highlightBadge}
            </span>
          ) : (
            <span />
          )}
          {plan.discountBadge && (
            <span className="bg-white text-slate-900 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
              {plan.discountBadge}
            </span>
          )}
        </div>

        <h3 className="text-xl font-extrabold leading-snug">{plan.name}</h3>
        <p className="text-xs text-white/85 mt-1 font-medium">{plan.subtitle}</p>

        <div className="mt-5 pt-4 border-t border-white/20">
          {plan.originalPrice ? (
            <div className="flex items-baseline gap-2.5">
              <span className="text-sm text-white/75 line-through font-semibold">
                {plan.originalPrice}
              </span>
              <span className="text-3xl font-black tracking-tight">{plan.price}</span>
            </div>
          ) : (
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black tracking-tight">{plan.price}</span>
              <span className="text-xs text-white/80 font-semibold">On Request</span>
            </div>
          )}
          <p className="text-xs font-semibold text-white/90 mt-1">{plan.gstNote}</p>
        </div>
      </div>

      {/* Features */}
      <div className="p-6 flex-1 flex flex-col">
        <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-2">
          <i className="fa-solid fa-list-check text-slate-400"></i>
          Features Included ({includedCount})
        </p>

        <ul className="space-y-2.5 text-sm text-slate-700 font-medium flex-1">
          {plan.features.map((feature) => {
            const label = typeof feature === 'string' ? feature : feature.label;
            const isIncluded = typeof feature === 'string' || feature.included !== false;
            return (
              <li
                key={label}
                className={`flex items-start gap-2.5 leading-snug ${
                  isIncluded ? '' : 'text-rose-600 font-semibold'
                }`}
              >
                <i
                  className={`fa-solid ${
                    isIncluded
                      ? `fa-circle-check ${plan.accentCheck}`
                      : 'fa-circle-xmark text-rose-500'
                  } text-xs mt-1 shrink-0`}
                ></i>
                <span>{label}</span>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="mt-7 pt-5 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
          <a
            href="tel:+916306474331"
            className={`${plan.accentButton} flex-1 py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition shadow-sm`}
          >
            <i className="fa-solid fa-phone"></i> Call Now
          </a>
          <a
            href={`https://wa.me/916306474331?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-50 hover:bg-emerald-500 text-emerald-700 hover:text-white border border-emerald-200 hover:border-emerald-500 py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition"
          >
            <i className="fa-brands fa-whatsapp text-sm"></i> WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

export default function WebsitePlansSection() {
  return (
    <section id="website-plans" className="max-w-7xl mx-auto px-6 py-16">
      {/* Section Header */}
      <div className="text-center mb-14">
        <span className="text-xs font-extrabold tracking-widest text-indigo-600 uppercase bg-indigo-50 border border-indigo-200 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5">
          <i className="fa-solid fa-globe"></i> Website Development Plans
        </span>
        <h2 className="text-4xl md:text-5xl font-black text-slate-900 mt-4 leading-tight">
          Custom Website & E-commerce <span className="text-blue-600">Pricing Plans</span>
        </h2>
        <p className="text-slate-600 mt-3 text-sm md:text-base font-medium max-w-2xl mx-auto">
          Dynamic, mobile-responsive, SEO-friendly websites with 1 year free domain, cloud hosting, SSL certificate, and dedicated technical support.
        </p>
      </div>

      {/* Group 1: Business & Standard Website Plans */}
      <div className="mb-14">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-3 border-b border-slate-200">
          <div>
            <h3 className="text-2xl font-black text-slate-900 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center text-sm">
                <i className="fa-solid fa-laptop-code"></i>
              </span>
              Business & Custom Website Plans
            </h3>
            <p className="text-xs text-slate-500 font-medium mt-1">
              Perfect for portfolios, institutes, service providers, and growing businesses.
            </p>
          </div>
          <span className="text-xs font-bold text-slate-500 bg-white border border-slate-200 px-3 py-1 rounded-full self-start sm:self-auto">
            {businessWebsitePlans.length} Plans
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {businessWebsitePlans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>
      </div>

      {/* Group 2: E-commerce & Multi-Vendor Plans */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-3 border-b border-slate-200">
          <div>
            <h3 className="text-2xl font-black text-slate-900 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center text-sm">
                <i className="fa-solid fa-store"></i>
              </span>
              E-commerce & Multi-Vendor Plans
            </h3>
            <p className="text-xs text-slate-500 font-medium mt-1">
              Full-featured online stores and multi-vendor marketplaces with wallet, OTP, and auto-invoice billing.
            </p>
          </div>
          <span className="text-xs font-bold text-slate-500 bg-white border border-slate-200 px-3 py-1 rounded-full self-start sm:self-auto">
            {ecommerceWebsitePlans.length} Plans
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {ecommerceWebsitePlans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>
      </div>

      {/* Common Note */}
      <div className="mt-10 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="flex items-start sm:items-center gap-3 text-left">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <i className="fa-solid fa-circle-info"></i>
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">
              Standard, Premium, E-commerce & Custom plans include 1 Year Free Domain, Cloud Hosting, SSL & Technical Support.
            </p>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              Annual renewal for hosting is ₹5,000. Basic One Page Plan (₹3,000) covers website build only (no domain or hosting provided). 18% GST applies as indicated.
            </p>
          </div>
        </div>
        <a
          href="tel:+916306474331"
          className="shrink-0 bg-slate-900 hover:bg-blue-600 text-white font-bold text-xs px-5 py-3 rounded-full flex items-center gap-2 transition"
        >
          <i className="fa-solid fa-phone"></i> Discuss Custom Plan
        </a>
      </div>
    </section>
  );
}
