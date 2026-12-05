'use client';

import { motion } from 'framer-motion';

import StoreButtons from '@/components/StoreButtons';

export default function CallToAction() {
  return (
    // id="download": the nav's "Get the app" button lands here on computers,
    // where it cannot tell which phone the visitor has (lib/useDevicePlatform.ts).
    <section id="download" className="relative py-24 px-6 overflow-hidden scroll-mt-16" style={{ backgroundColor: '#2A4D24' }}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, transparent 0%, rgba(0, 0, 0, 0.18) 100%)',
        }}
      />
      <div
        className="absolute -top-24 -left-24 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'rgba(255,255,255,0.05)' }}
      />
      <div
        className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'rgba(255,255,255,0.05)' }}
      />

      <div className="relative max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-4xl sm:text-5xl text-white mb-6 leading-tight">
            Your next walk can be your first session.
          </h2>
          <p className="text-xl text-green-100 mb-10 leading-relaxed max-w-2xl mx-auto">
            There is no gym and no equipment beyond the earbuds you already own. You download
            the app, put them in, and go for a walk.
          </p>

          <StoreButtons
            buttonClassName="btn btn-cream !gap-5 !px-10 !py-5"
            variant="stacked"
            iconClassName="w-9 h-9"
            smallClassName="block text-sm text-gray-500 leading-none mb-1"
            bigClassName="block text-2xl font-bold leading-none"
          />

          <p className="mt-8 text-green-200 text-sm">
            The app is free to download, and the first strides are free to try.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
