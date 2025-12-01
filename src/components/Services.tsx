import { motion } from 'framer-motion';
import GlowCard from './ui/GlowCard';
import RevealText from './ui/RevealText';

const services = [
  { icon: '🚀', title: 'Startup India', desc: 'Government recognition & benefits' },
  { icon: '💰', title: 'Seed Funding', desc: 'Secure initial capital' },
  { icon: '📊', title: 'Tax Exemption', desc: 'Navigate tax benefits' },
  { icon: '✅', title: 'ISO Certified', desc: 'International quality standards' },
  { icon: '🌍', title: 'Import/Export', desc: 'Global trade licensing' },
  { icon: '🏪', title: 'MSME Reg', desc: 'Small enterprise benefits' },
  { icon: '🎁', title: 'Grant Funds', desc: 'Non-repayable grants' },
  { icon: '🏦', title: 'Business Loans', desc: 'Expansion financing' },
  { icon: '📱', title: 'Digital Growth', desc: 'Marketing & Web Dev' },
  { icon: '🤖', title: 'AI Solutions', desc: 'Business automation' },
];

const Services = () => {
  return (
    <section id="services" className="relative py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-20">
          <RevealText
            text="Our Expertise"
            className="font-heading text-4xl font-bold uppercase text-white sm:text-6xl mb-6"
          />
          <p className="max-w-xl text-xl text-white/60">
            Comprehensive solutions designed to accelerate your business growth at every stage.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <GlowCard className="h-full">
                <div className="flex flex-col h-full">
                  <div className="mb-6 text-4xl bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center border border-white/10">
                    {service.icon}
                  </div>
                  <h3 className="font-heading text-xl font-bold text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
