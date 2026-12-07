import { motion } from 'framer-motion';
import { Factory, Target, Clock, ShieldCheck, Award } from 'lucide-react';
import { TRUST_PILLARS, type TrustPillar } from '../data/fabricationData';

function PillarIcon({ name }: { name: TrustPillar['iconName'] }) {
  const cls = 'h-6 w-6 text-[#F4C93B] stroke-[1.7]';
  switch (name) {
    case 'workshop':
      return <Factory className={cls} />;
    case 'accuracy':
      return <Target className={cls} />;
    case 'schedule':
      return <Clock className={cls} />;
    case 'quality':
      return <Award className={cls} />;
    case 'safety':
      return <ShieldCheck className={cls} />;
  }
}

export function AccuracyBannerSection() {
  return (
    <section
      id="accuracy"
      data-nav-surface="dark"
      className="relative overflow-hidden bg-[#062917] py-24 sm:py-28 text-white"
    >
      <div className="absolute inset-0">
        <img
          src="/images/brochure/photo-heat-exchanger.jpg"
          alt="Industrial heat exchanger insulation craftsmanship"
          className="h-full w-full object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#062917]/92 via-[#062917]/82 to-[#062917]/94" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="max-w-2xl space-y-3">
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#F4C93B] uppercase">
            Guided by Our Motto: “We Believe in Accuracy”
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.12]">
            Built on Accuracy,
            <br />
            Safety &amp; Timely Delivery
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {TRUST_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              whileHover={{ y: -6 }}
              transition={{
                type: 'spring',
                stiffness: 320,
                damping: 26,
                delay: idx * 0.04,
              }}
              className="group relative overflow-hidden flex min-h-[215px] flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.07] p-6 backdrop-blur-sm transition-colors duration-300 hover:border-[#F4C93B]/65 hover:bg-white/[0.12] hover:shadow-[0_18px_36px_rgba(0,0,0,0.28)]"
            >
              <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#F4C93B] transition-transform duration-300 group-hover:scale-x-100" />

              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#F4C93B]/30 bg-[#F4C93B]/10 transition-transform duration-300 group-hover:scale-105">
                <PillarIcon name={pillar.iconName} />
              </div>

              <div className="space-y-1.5 pt-6">
                <h3 className="font-display text-base font-bold text-white leading-snug group-hover:text-[#F4C93B] transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#D0DDD6]">
                  {pillar.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
