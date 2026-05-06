"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Shield,
  Zap,
  Bell,
  BarChart3,
  FileText,
  ChevronDown,
  Check,
  ArrowRight,
  Star,
} from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: Search,
    title: "Every UK Auction Lot",
    description:
      "Aggregated listings from 10+ leading auction houses, updated every 6 hours. Never miss a lot.",
  },
  {
    icon: Shield,
    title: "AI Due Diligence",
    description:
      "Claude-powered risk scoring, legal pack analysis, and deal recommendations on every listing.",
  },
  {
    icon: Zap,
    title: "Instant Risk Flags",
    description:
      "Short leases, restrictive covenants, cladding issues, flooding — flagged before you bid.",
  },
  {
    icon: Bell,
    title: "Smart Alerts",
    description:
      "Set your criteria and get notified instantly when matching lots appear. Email, SMS, or push.",
  },
  {
    icon: BarChart3,
    title: "Comparable Data",
    description:
      "Land Registry sold prices, estimated yields, and price-per-sqft benchmarks for every lot.",
  },
  {
    icon: FileText,
    title: "Legal Pack Automation",
    description:
      "One-click legal pack requests. AI summarisation of title deeds, searches, and covenants.",
  },
];

const tiers = [
  {
    name: "Starter",
    price: { monthly: 49, annual: 39 },
    features: [
      "20 latest lots visible",
      "3 saved alerts",
      "5 AI legal summaries/mo",
      "10 outreach emails/mo",
      "Basic pipeline CRM",
      "1 seat",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Pro",
    price: { monthly: 149, annual: 124 },
    features: [
      "Unlimited lots",
      "20 saved alerts",
      "50 AI legal summaries/mo",
      "100 outreach emails/mo",
      "SMS alerts",
      "Full pipeline CRM",
      "1 seat",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Firm",
    price: { monthly: 399, annual: 332 },
    features: [
      "Unlimited lots",
      "Unlimited alerts",
      "Unlimited AI summaries",
      "Unlimited outreach",
      "SMS alerts",
      "Full pipeline CRM",
      "Up to 10 seats",
      "API access",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

const faqs = [
  {
    q: "How often is lot data updated?",
    a: "Our scrapers run every 6 hours across all supported auction houses. New lots appear within minutes of being listed.",
  },
  {
    q: "How accurate is the AI deal scoring?",
    a: "Our AI analyses comparable sales, risk factors, and market conditions to generate scores. Scores are indicative and should supplement, not replace, your own due diligence.",
  },
  {
    q: "Can I try Auction Fox before subscribing?",
    a: "Yes — all plans include a 14-day free trial with full access. No credit card required to start.",
  },
  {
    q: "Which auction houses do you cover?",
    a: "We currently cover Allsop, Savills, BidX1, iamsold, SDL, Barnard Marcus, Network Auctions, Paul Fosh, Auction House UK, and Clive Emson. More added regularly.",
  },
  {
    q: "Is my data secure?",
    a: "All data is encrypted in transit and at rest. We use Supabase (built on PostgreSQL) with row-level security. GDPR compliant with full data deletion on account closure.",
  },
];

export default function LandingPage() {
  const [annual, setAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-fox-bg-primary">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-fox-border/50 bg-fox-bg-primary/80 backdrop-blur-md">
        <div className="flex h-full items-center justify-between px-4 lg:px-8 max-w-7xl mx-auto">
          <div className="flex items-center gap-2.5">
            <FoxLogo />
            <span className="font-display text-xl font-bold text-fox-text-primary">
              Auction<span className="text-fox-amber">Fox</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-fox-text-secondary">
            <a href="#features" className="hover:text-fox-text-primary transition-colors">
              Features
            </a>
            <a href="#pricing" className="hover:text-fox-text-primary transition-colors">
              Pricing
            </a>
            <a href="#faq" className="hover:text-fox-text-primary transition-colors">
              FAQ
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard">Log In</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/dashboard">Get Started</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(239,159,39,0.08),transparent_70%)]" />
        <div className="max-w-4xl mx-auto text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="default" className="mb-6 text-xs">
              <Star className="h-3 w-3 mr-1" />
              Now tracking 500+ active UK auction lots
            </Badge>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              Every UK auction lot.{" "}
              <span className="text-fox-amber">
                Analysed before the gavel drops.
              </span>
            </h1>
            <p className="mt-6 text-lg text-fox-text-secondary max-w-2xl mx-auto leading-relaxed">
              AI-powered due diligence on every property auction listing in the
              UK. Risk scoring, legal pack summarisation, comparable data, and
              deal pipeline — all in one place.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <Button size="lg" asChild>
                <Link href="/dashboard">
                  Start Free Trial
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#features">See How It Works</a>
              </Button>
            </div>
          </motion.div>

          {/* Mock Lot Card Animation */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-16 mx-auto max-w-lg"
          >
            <div className="rounded-xl border border-fox-border bg-fox-bg-card p-5 shadow-fox-glow-lg">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-display font-semibold text-sm">
                    3 Bedroom House, Mortimer Road
                  </p>
                  <p className="text-xs text-fox-text-secondary mt-0.5">
                    NW10 5SN · Kensal Rise, London
                  </p>
                </div>
                <div className="px-2.5 py-1 rounded-md bg-fox-green/20 text-fox-green text-xs font-bold">
                  82/100
                </div>
              </div>
              <div className="mt-3 font-mono text-2xl font-bold text-fox-amber">
                £285,000
              </div>
              <div className="flex items-center gap-2 mt-2 text-[10px]">
                <span className="px-1.5 py-0.5 rounded bg-fox-bg-secondary text-fox-text-secondary">
                  residential
                </span>
                <span className="px-1.5 py-0.5 rounded bg-fox-bg-secondary text-fox-text-secondary">
                  freehold
                </span>
                <span className="px-1.5 py-0.5 rounded bg-fox-green/10 text-fox-green">
                  low risk
                </span>
                <span className="font-mono text-fox-green ml-auto">
                  7.2% yield
                </span>
              </div>
              <div className="mt-3 p-3 rounded-lg bg-fox-amber/5 border border-fox-amber/20">
                <p className="text-[10px] text-fox-amber font-medium mb-1">
                  AI RECOMMENDATION
                </p>
                <p className="text-xs text-fox-text-secondary leading-relaxed">
                  Strong buy opportunity. Well-priced relative to comparable
                  sales. Good rental demand in the area with low risk profile.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4 lg:px-8 bg-fox-bg-secondary">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold">
              Everything you need to win at auction
            </h2>
            <p className="text-fox-text-secondary mt-3 max-w-lg mx-auto">
              From discovery to deal close — Fox gives you an unfair advantage
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 rounded-xl border border-fox-border bg-fox-bg-card hover:shadow-fox-glow transition-shadow"
                >
                  <div className="h-10 w-10 rounded-lg bg-fox-amber/10 flex items-center justify-center mb-4">
                    <Icon className="h-5 w-5 text-fox-amber" />
                  </div>
                  <h3 className="font-display font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-fox-text-secondary leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-bold">
              Simple, transparent pricing
            </h2>
            <p className="text-fox-text-secondary mt-3">
              14-day free trial on all plans. No credit card required.
            </p>
            <div className="flex items-center justify-center gap-3 mt-6">
              <span
                className={cn(
                  "text-sm",
                  !annual ? "text-fox-text-primary" : "text-fox-text-muted"
                )}
              >
                Monthly
              </span>
              <button
                onClick={() => setAnnual(!annual)}
                className={cn(
                  "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
                  annual ? "bg-fox-amber" : "bg-fox-border"
                )}
              >
                <span
                  className={cn(
                    "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                    annual ? "translate-x-6" : "translate-x-1"
                  )}
                />
              </button>
              <span
                className={cn(
                  "text-sm",
                  annual ? "text-fox-text-primary" : "text-fox-text-muted"
                )}
              >
                Annual{" "}
                <Badge variant="success" className="ml-1 text-[10px]">
                  2 months free
                </Badge>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={cn(
                  "rounded-xl border p-6 flex flex-col",
                  tier.popular
                    ? "border-fox-amber/50 bg-fox-bg-card shadow-fox-glow-lg relative"
                    : "border-fox-border bg-fox-bg-card"
                )}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="default" className="text-[10px]">
                      Most Popular
                    </Badge>
                  </div>
                )}
                <h3 className="font-display text-lg font-semibold">
                  {tier.name}
                </h3>
                <div className="mt-3">
                  <span className="font-mono text-3xl font-bold text-fox-amber">
                    £{annual ? tier.price.annual : tier.price.monthly}
                  </span>
                  <span className="text-sm text-fox-text-muted">/mo</span>
                </div>
                <ul className="mt-6 space-y-2.5 flex-1">
                  {tier.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-sm text-fox-text-secondary"
                    >
                      <Check className="h-4 w-4 text-fox-green flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={tier.popular ? "default" : "secondary"}
                  className="mt-6 w-full"
                  asChild
                >
                  <Link href="/dashboard">{tier.cta}</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 lg:px-8 bg-fox-bg-secondary">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-center mb-10">
            Trusted by investors who hate wasted time
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                quote:
                  "Fox saved me from a property with a 62-year lease that I'd have missed in the legal pack. The AI flagged it instantly.",
                name: "James T.",
                role: "Portfolio Investor, London",
              },
              {
                quote:
                  "I was spending 3 hours per lot on due diligence. Now it's 10 minutes. Fox pays for itself on the first deal.",
                name: "Sarah M.",
                role: "Property Developer, Manchester",
              },
              {
                quote:
                  "The deal scoring is eerily accurate. It's like having a senior analyst on every lot. Essential for our fund.",
                name: "Richard P.",
                role: "Investment Fund Manager",
              },
            ].map((t, i) => (
              <div
                key={i}
                className="p-5 rounded-xl border border-fox-border bg-fox-bg-card"
              >
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      className="h-3.5 w-3.5 fill-fox-amber text-fox-amber"
                    />
                  ))}
                </div>
                <p className="text-sm text-fox-text-secondary leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-4">
                  <p className="text-sm font-semibold text-fox-text-primary">
                    {t.name}
                  </p>
                  <p className="text-[10px] text-fox-text-muted">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-4 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-center mb-10">
            Frequently asked questions
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="rounded-xl border border-fox-border overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex items-center justify-between w-full p-4 text-left text-sm font-medium text-fox-text-primary hover:bg-fox-bg-card/50 transition-colors"
                >
                  {faq.q}
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 text-fox-text-muted transition-transform",
                      openFaq === i && "rotate-180"
                    )}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-4 pb-4 text-sm text-fox-text-secondary leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-fox-border py-10 px-4 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <FoxLogo />
            <span className="font-display text-sm font-bold text-fox-text-primary">
              Auction<span className="text-fox-amber">Fox</span>
            </span>
          </div>
          <div className="flex items-center gap-6 text-xs text-fox-text-muted">
            <a href="#" className="hover:text-fox-text-secondary">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-fox-text-secondary">
              Terms of Service
            </a>
            <a href="#" className="hover:text-fox-text-secondary">
              Cookie Policy
            </a>
            <span>&copy; {new Date().getFullYear()} Auction Fox Ltd</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FoxLogo() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 6L10 2L16 8L22 2L28 6L24 16L28 28H20L16 22L12 28H4L8 16L4 6Z"
        fill="#EF9F27"
        fillOpacity="0.9"
      />
      <path
        d="M12 18C12 18 14 20 16 20C18 20 20 18 20 18"
        stroke="#0D0D0B"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="12" cy="13" r="1.5" fill="#0D0D0B" />
      <circle cx="20" cy="13" r="1.5" fill="#0D0D0B" />
    </svg>
  );
}
