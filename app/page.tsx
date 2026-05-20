'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cloud, ShieldCheck, Layers, Monitor } from 'lucide-react';
import clsx from 'clsx';

export default function Page() {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <div className="bg-zinc-950 min-h-screen text-white">
      <header className="sticky top-0 z-50 backdrop-blur-xl">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#" className="text-2xl font-bold text-gradient">Astra</a>
          <div>
            <a href="#features" className="mr-6">Features</a>
            <a href="#pricing" className="mr-6">Pricing</a>
            <a href="#faq">FAQ</a>
          </div>
        </nav>
      </header>

      <main>
        <section className="pt-20 pb-32 bg-gradient-to-br from-cyan-500/20 via-purple-500/10 to-transparent">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto px-6">
            <h1 className="text-6xl font-bold tracking-tight text-gradient">Empowering SaaS to the Next Level</h1>
            <p className="mt-6 text-xl text-zinc-400">Join the future of software as a service.</p>
            <div className="mt-10 flex space-x-4">
              <a href="#" className="px-6 py-3 bg-cyan-500 text-black font-semibold rounded-xl hover:bg-cyan-400">Get Started</a>
              <a href="#features" className="px-6 py-3 border border-zinc-800 rounded-xl hover:bg-zinc-800 transition-colors">Learn More</a>
            </div>

            <div className="mt-12 flex space-x-8">
              <span>Trusted by:</span>
              <div className="flex space-x-4">
                <img src="/logo1.svg" alt="Logo 1" className="h-10" />
                <img src="/logo2.svg" alt="Logo 2" className="h-10" />
                <img src="/logo3.svg" alt="Logo 3" className="h-10" />
              </div>
            </div>
          </motion.div>
        </section>

        <section id="features" className="pt-32 pb-32">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, index) => (
              <motion.div key={index} whileHover={{ scale: 1.05 }} transition={{ type: 'spring', stiffness: 300 }}
                className="bg-zinc-900 p-8 rounded-xl glass shadow-lg hover:shadow-xl">
                <div className="text-3xl text-cyan-500">
                  {index % 3 === 0 ? <Cloud /> : index % 3 === 1 ? <ShieldCheck /> : <Layers />}
                </div>
                <h3 className="mt-4 text-xl font-bold">Feature #{index + 1}</h3>
                <p className="mt-2 text-zinc-400">A brief description of this amazing feature and how it improves your life.</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="stats" className="bg-gradient-to-b from-zinc-900 to-transparent pt-32 pb-24">
          <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
            {['750k+', '4.9/5', '20%'].map((stat, index) => (
              <motion.div key={index} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }}
                className="text-center">
                <div className="text-7xl font-extrabold text-gradient">{stat}</div>
                <p className="mt-4 text-zinc-400">{index === 0 ? 'Users worldwide' : index === 1 ? 'User rating' : 'Monthly growth'}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="testimonials" className="pt-24 pb-32">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-center mb-12">What our clients say</h2>
            <div className="flex overflow-x-auto space-x-8">
              {[1, 2, 3].map((num) => (
                <div key={num} className="min-w-[300px] p-6 bg-zinc-900 rounded-xl flex-shrink-0">
                  <p className="text-zinc-400 mb-4">"A game changer in the SaaS world. Highly recommended!"</p>
                  <p className="text-cyan-500">- Client #{num}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="bg-gradient-to-b from-zinc-900 to-transparent pt-32 pb-32">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
            {['Basic', 'Pro', 'Enterprise'].map((tier, index) => (
              <motion.div key={tier}
                className={clsx("p-8 rounded-xl glass shadow-lg hover:shadow-xl transition-transform transform",
                  { "scale-110": index === 1 })} whileHover={{ scale: 1.05 }}>
                <h3 className="text-2xl font-bold mb-4 text-gradient">{tier}</h3>
                <p className="text-4xl font-extrabold mb-4">${29 + index * 30}/mo</p>
                <p className="text-zinc-400 mb-6">Perfect for small & medium businesses.</p>
                <ul className="text-zinc-400 space-y-2 mb-6">
                  <li>Up to {5 + index * 15} projects</li>
                  <li>{1 + index} TB storage</li>
                  <li>Premium support</li>
                </ul>
                <button className="px-6 py-3 bg-cyan-500 text-black font-semibold rounded-xl hover:bg-cyan-400">Select</button>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="faq" className="pt-32 pb-24">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-center mb-12">FAQ</h2>
            <div className="space-y-4">
              {['What is Astra?', 'How does the trial work?', 'What payment methods are accepted?'].map((question, index) => (
                <div key={index} className="bg-zinc-900 p-6 rounded-xl">
                  <button onClick={() => setFaqOpen(faqOpen === index ? null : index)}
                    className="w-full text-left text-xl font-semibold flex justify-between items-center">
                    {question}
                    <span>{faqOpen === index ? '-' : '+'}</span>
                  </button>
                  <AnimatePresence>
                    {faqOpen === index && (
                      <motion.div key="content" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
                        className="mt-4 text-zinc-400">
                        This is the answer to the question.
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-cyan-500 text-black py-16">
          <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
            <h2 className="text-4xl font-bold">Get started with Astra today!</h2>
            <button className="px-8 py-4 bg-black text-white rounded-xl font-semibold shadow-lg hover:bg-zinc-800">
              Sign Up Now
            </button>
          </div>
        </section>
      </main>

      <footer className="py-12 bg-zinc-950 text-center text-zinc-500">
        <p>© 2023 Astra, Inc. All rights reserved.</p>
      </footer>
    </div>
  );
}
