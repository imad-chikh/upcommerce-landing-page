'use client';

import { FAQ_DATA, PRICING_TIERS } from '@/constants/pricing';
import Link from 'next/link';
import { useState } from 'react';

export default function PricingSection() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const calculateSavings = (monthlyPrice: number, yearlyPrice: number) => {
    const yearlyTotal = monthlyPrice * 12;
    const savings = yearlyTotal - yearlyPrice;
    return Math.round((savings / yearlyTotal) * 100);
  };

  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the plan that fits your business needs. All plans include a 14-day free trial.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-lg p-1 shadow-sm border">
            <div className="flex">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  billingCycle === 'monthly'
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-200 relative ${
                  billingCycle === 'yearly'
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Yearly
                {billingCycle === 'yearly' && (
                  <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-full">
                    Save 17%
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`group relative bg-white rounded-2xl shadow-lg border-2 transition-all duration-500 hover:shadow-2xl hover:scale-105 transform ${
                tier.popular
                  ? 'border-teal-500 scale-105 hover:scale-110'
                  : 'border-gray-200 hover:border-teal-300 hover:shadow-[0_0_30px_rgba(20,184,166,0.2)]'
              }`}
            >
              {/* Popular Badge */}
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-teal-600 text-white px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="p-8">
                {/* Tier Header */}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 transition-colors duration-300 group-hover:text-teal-600">
                    {tier.name}
                  </h3>
                  <p className="text-gray-600 mb-6 transition-colors duration-300 group-hover:text-gray-700">{tier.description}</p>
                  
                                     {/* Price */}
                   <div className="mb-6">
                     <div className="flex items-baseline justify-center">
                       {tier.price.monthly === 0 ? (
                         <span className="text-4xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-teal-600">Free</span>
                       ) : (
                         <>
                           <span className="text-4xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-teal-600">
                             {billingCycle === 'monthly' ? tier.price.monthly : tier.price.yearly}
                           </span>
                           <span className="text-gray-600 ml-2 transition-colors duration-300 group-hover:text-gray-700">
                             DZD/{billingCycle === 'monthly' ? 'month' : 'year'}
                           </span>
                         </>
                       )}
                     </div>
                     {billingCycle === 'yearly' && tier.price.monthly > 0 && (
                       <p className="text-sm text-green-600 mt-2 transition-colors duration-300 group-hover:text-green-700">
                         Save {tier.price.monthly * 12 - tier.price.yearly} DZD per year
                       </p>
                     )}
                   </div>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-start transition-all duration-300 hover:translate-x-1">
                      <svg
                        className="w-5 h-5 text-teal-600 mt-0.5 mr-3 flex-shrink-0 transition-colors duration-300 group-hover:text-teal-500"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-gray-700 transition-colors duration-300 group-hover:text-gray-800">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Link
                  href="/join-waitlist"
                  className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 inline-block text-center ${
                    tier.popular
                      ? 'bg-teal-600 hover:bg-teal-700 text-white shadow-lg hover:shadow-xl hover:shadow-teal-500/25'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-900 hover:shadow-md hover:shadow-gray-500/25'
                  }`}
                >
                  {tier.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">
            Frequently Asked Questions
          </h3>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto text-left">
            {FAQ_DATA.map((faq, index) => (
              <div key={index}>
                <h4 className="font-semibold text-gray-900 mb-2">
                  {faq.question}
                </h4>
                <p className="text-gray-600">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">
            Need a custom plan for your enterprise?
          </p>
          <button className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-3 rounded-lg font-medium transition-colors">
            Contact Sales Team
          </button>
        </div>
      </div>
    </section>
  );
}
