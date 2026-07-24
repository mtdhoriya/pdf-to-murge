import React, { useState } from 'react';
import {
  ShieldCheck,
  Zap,
  Layers,
  Lock,
  ChevronDown,
  CheckCircle2,
  HardDrive,
  Cpu,
  Globe2,
  FileText
} from 'lucide-react';

export const FeaturesSection: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Is it completely safe to merge sensitive PDF files here?',
      a: 'Yes, 100%! Unlike conventional online PDF converters that upload your documents to remote cloud servers, our PDF Merge Tool processes every file directly inside your browser engine using WebAssembly and Web Workers. Your documents never leave your computer.'
    },
    {
      q: 'Are there any file size or document count limits?',
      a: 'No! You can merge as many PDF files as your local device memory can handle. There are no paywalls, artificial daily limits, or hidden fees.'
    },
    {
      q: 'Can I select specific page ranges from each PDF before combining?',
      a: 'Yes. For each uploaded PDF, you can specify custom page ranges (e.g., "1-3, 5, 8-10") or select "all". Only the specified pages will be copied into the final combined PDF.'
    },
    {
      q: 'Does it support password-protected or encrypted PDFs?',
      a: 'Our tool automatically detects if a PDF is password protected and flags it. If a file requires an owner password to read, you will be alerted.'
    },
    {
      q: 'What browsers are supported?',
      a: 'PDF Merge Tool works smoothly on all modern web browsers including Google Chrome, Mozilla Firefox, Apple Safari, Microsoft Edge, Brave, and Opera on Windows, macOS, Linux, iOS, and Android.'
    }
  ];

  return (
    <section className="w-full space-y-16 py-12">
      {/* 3 Core Value Props */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-slate-800/40 border border-slate-700/60 backdrop-blur-xl relative overflow-hidden group hover:border-indigo-500/50 transition-all">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4 group-hover:scale-110 transition-transform">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">100% Private & Secure</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            All PDF rendering and merging happens client-side in your web browser memory. No data is ever transmitted or stored on external servers.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-800/40 border border-slate-700/60 backdrop-blur-xl relative overflow-hidden group hover:border-indigo-500/50 transition-all">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-4 group-hover:scale-110 transition-transform">
            <Zap className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Instant High Speed</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Eliminate server wait times and network latency. Combined PDFs are created instantly in native memory for high-performance throughput.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-800/40 border border-slate-700/60 backdrop-blur-xl relative overflow-hidden group hover:border-indigo-500/50 transition-all">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4 group-hover:scale-110 transition-transform">
            <Layers className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Custom Page Reordering</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Easily reorder files via drag and drop, auto-sort by name or size, and isolate exact page ranges per file for a tailored output document.
          </p>
        </div>
      </div>

      {/* Step by step guide */}
      <div className="bg-slate-800/60 border border-slate-700/80 rounded-2xl p-8 space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-2">How to Merge PDF Files Online</h2>
          <p className="text-sm text-slate-300">
            Combine multiple PDF documents into a single file in three effortless steps:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center shrink-0 shadow-lg shadow-indigo-500/30">
              1
            </div>
            <div>
              <h4 className="text-base font-semibold text-white mb-1">Upload PDF Files</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Drag and drop your PDF documents into the drop zone above, or click "Choose PDF Files" to pick files from your folder or paste from clipboard.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center shrink-0 shadow-lg shadow-indigo-500/30">
              2
            </div>
            <div>
              <h4 className="text-base font-semibold text-white mb-1">Arrange & Customize</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Reorder files with drag handles, sort by name or size, and customize page ranges (e.g. "1-5") for each document if desired.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center shrink-0 shadow-lg shadow-indigo-500/30">
              3
            </div>
            <div>
              <h4 className="text-base font-semibold text-white mb-1">Merge & Download</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Enter your preferred output filename and click "Merge PDF Files Now" to instantly generate and download your combined PDF.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-2">Frequently Asked Questions</h2>
          <p className="text-sm text-slate-300">
            Everything you need to know about combining PDFs safely in your web browser.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-xl border border-slate-800 bg-slate-800/40 overflow-hidden transition-colors"
            >
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full p-4 text-left flex items-center justify-between gap-4 font-semibold text-sm text-white hover:bg-slate-800/80 transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                    openFaq === index ? 'rotate-180 text-indigo-400' : ''
                  }`}
                />
              </button>

              {openFaq === index && (
                <div className="p-4 pt-0 text-xs text-slate-300 leading-relaxed border-t border-slate-800/60 bg-slate-900/40">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
