import React from "react";

const faqs = [
  {
    q: "Is NoteNexus really free?",
    a: "Yes, the basic local-first version is completely free. We have premium cloud sync features coming down the pipeline."
  },
  {
    q: "Does it support full Markdown syntax?",
    a: "Absolutely. Code blocks, headers, bold/italic, checkboxes, and even LaTeX formula rendering are supported natively."
  },
  {
    q: "Where are my notes stored?",
    a: "Your notes are stored securely on your local device first, meaning you own your data. Absolute privacy."
  }
];

export default function FAQ() {
  return (
    <section id="faq" className="max-w-4xl mx-auto px-6 py-20 relative z-10">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-semibold tracking-tight text-[#1e1e24]">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div key={idx} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
            <h3 className="text-base font-bold text-gray-900 mb-2 flex items-center gap-2">
              <span className="text-purple-600 font-bold">?</span> {faq.q}
            </h3>
            <p className="text-sm text-gray-500 pl-5 leading-relaxed">
              {faq.a}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}