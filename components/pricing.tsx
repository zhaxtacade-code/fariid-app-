"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import { Zap, Star, Crown } from "lucide-react";

type Feature = { text: string; muted?: boolean };

// Accent color and check color for a nicer look
const ACCENT = "#6366F1"; // indigo-500
const CHECK = "#22C55E"; // lime-500

function FeatureItem({ text, muted = false }: Feature) {
  return (
    <li className="flex items-start gap-2">
      <CheckCircle2 className="mt-0.5 h-4 w-4" style={{ color: CHECK }} />
      <span
        className={`text-sm ${muted ? "text-neutral-400" : "text-neutral-700"}`}
      >
        {text}
      </span>
    </li>
  );
}

type Currency = "INR" | "USD";

const PRICES: Record<
  Currency,
  { startup: string; pro: string; premium: string; save: string }
> = {
  INR: {
    startup: "₹25,000/-",
    pro: "₹55,000/-",
    premium: "₹1,70,500/-",
    save: "Save Flat ₹1,500/-",
  },
  USD: {
    startup: "$10",
    pro: "$15",
    premium: "$20",
   
  },
};

function guessLocalCurrency(): Currency {
  const lang = typeof navigator !== "undefined" ? navigator.language : "";
  const tz =
    typeof Intl !== "undefined"
      ? Intl.DateTimeFormat().resolvedOptions().timeZone
      : "";
  if (/-(IN|PK|BD)\b/i.test(lang) || /(Kolkata|Karachi|Dhaka)/i.test(tz || ""))
    return "INR";
  return "USD";
}

// No videos/modals in this simpler membership layout

export function Pricing() {
  const [currency] = useState<Currency>("USD");

  const plans = [
    {
      name: "Basic",
      price: 15,
      period: "bishiiba",
      description: "",
      icon: Zap,
      popular: false,
      features: [
        "Basic Islamic & Cultural Lessons",
        "Short Story Content for Kids",
        "Simple Games for Young Children",
      ],
      limitations: [],
     
    },
    {
      name: "Premium",
      price: 20,
      period: "bishiiba",
      description: "",
      icon: Star,
      popular: true,
      features: [
        "Includes Everything in Startup Plan",
        "Somali Language Learning Lessons",
        "Introductory Math Tutorials",
        "Extra Games that Boost Brain Development",
      ],
      limitations: [],
    },
    {
      name: "Elite",
      price: 25,
      period: "bishiiba",
      description: "",
      icon: Crown,
      popular: false,
      features: [
        "Includes Everything in Pro Plan",
        "Advanced Lessons in Religion, Culture, and Language",
        "Access to Exclusive Stories & Custom Games",
        "Dedicated Support & Parental Guidance Tips",
      ],
      limitations: [],
    },
  ];

  return (
    <section
      id="pricing"
      className="text-neutral-900"
      itemScope
      itemType="https://schema.org/PriceSpecification"
    >
      <div className="container mx-auto px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <div
            className="mx-auto mb-4 inline-flex items-center rounded-full px-3 py-1 text-xs font-medium"
            style={{ backgroundColor: "rgba(177,6,109,0.10)", color: "#FFFFFF" }}
          >
            QIIMAHA IYO XIRMOOYINKA
          </div>
          <h2
            className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl"
            itemProp="name"
          >
            QIIMAHEENA .
          </h2>
          <p
            className="mx-auto mt-2 max-w-xl text-sm text-white"
            itemProp="description"
          >
            MA JIRO QIIMO QARSAN. QIIMO KU HABOON MACAMIILKENA.
          </p>
          <div className="mt-6">
            <Button
              asChild
              className="rounded-full px-5 text-white hover:brightness-110"
              style={{ backgroundColor: ACCENT }}
            >
              <Link href="https://wa.link/rc25na" target="_blank">
                NALA SOO XARIIR
              </Link>
            </Button>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => {
            const Icon = plan.icon;
            return (
              <Card
                key={plan.name}
                className={`relative overflow-hidden rounded-2xl bg-white ring-1 ${plan.popular ? "ring-indigo-300 shadow-[0_12px_36px_rgba(99,102,241,0.15)]" : "ring-neutral-200 shadow-[0_6px_24px_rgba(0,0,0,0.06)]"} transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(0,0,0,0.12)]`}
              >
                <CardHeader className="space-y-4 pb-6 p-6 sm:p-8">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-indigo-200 bg-gradient-to-br from-indigo-50 to-white shadow">
                    <Icon className="h-7 w-7" style={{ color: ACCENT }} />
                  </div>
                  <div className="text-lg font-semibold text-neutral-900 text-center">
                    {plan.name}
                  </div>
                  <p className="text-sm text-neutral-500 text-center">{plan.description}</p>
                  <div className="flex items-end justify-center gap-2 text-neutral-900">
                    <div className="text-4xl font-extrabold tracking-tight">${plan.price}</div>
                    <span className="pb-0.5 text-[11px] text-neutral-500">/{plan.period}</span>
                  </div>
                  <Button asChild className={`mt-3 w-full rounded-full px-4 py-2 text-sm font-medium shadow ${plan.popular ? "bg-indigo-600 text-white hover:bg-indigo-500" : "bg-neutral-900 text-white hover:bg-neutral-800"}`}>
                    <Link href={`/#pricing-${plan.name.toLowerCase()}`}>{plan.popular ? `Choose ${plan.name}` : `Choose ${plan.name}`}</Link>
                  </Button>
                </CardHeader>
                <CardContent className="pt-0 pb-6 px-6 sm:px-8">
                  <ul className="grid gap-2">
                    {plan.features.map((f) => (
                      <FeatureItem key={f} text={f} />
                    ))}
                    {plan.limitations.map((l) => (
                      <FeatureItem key={l} text={l} muted />
                    ))}
                  </ul>
                </CardContent>
                <CardFooter />
              </Card>
            );
          })}
        </div>
      </div>

      {/* no modals for this layout */}
    </section>
  );
}
