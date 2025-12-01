import { motion } from 'framer-motion';
import RevealText from './ui/RevealText';

const About = () => {
  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative z-10 rounded-3xl overflow-hidden border border-white/10"
            >
              <div className="aspect-[4/5] bg-gradient-to-br from-surface to-background p-8 flex flex-col justify-between">
                <div className="text-8xl">🎯</div>
                <div>
                  <h3 className="font-heading text-3xl font-bold text-white mb-2">Mission</h3>
                  <p className="text-white/60">To make business success easier, faster, and sustainable for every entrepreneur.</p>
                </div>
              </div>
            </motion.div>

            {/* Decorative Elements */}
            <div className="absolute -top-10 -left-10 w-full h-full border border-primary/20 rounded-3xl -z-10" />
            <div className="absolute -bottom-10 -right-10 w-full h-full border border-secondary/20 rounded-3xl -z-10" />
          </div>

          <div>
            <div className="mb-8">
              <span className="text-primary font-bold tracking-widest uppercase text-sm">Who We Are</span>
            </div>

            <RevealText
              text="Your strategic partner in business evolution."
              className="font-heading text-4xl md:text-5xl font-bold text-white mb-8 leading-tight"
            />

            <div className="space-y-6 text-lg text-white/60 font-light">
              <p>
                At <span className="text-white font-medium">Business Nesta</span>, we don't just consult; we co-create success. We believe every business deserves the right guidance to navigate the complex landscape of modern commerce.
              </p>
              <p>
                From newly registered startups to established enterprises, we provide an end-to-end ecosystem of support. Whether it's securing funding, navigating compliance, or crafting a digital identity, we are the engine behind your growth.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-8">
              <div>
                <h4 className="font-heading text-4xl font-bold text-white">500+</h4>
                <p className="text-sm text-white/40 uppercase tracking-wider mt-1">Clients Served</p>
              </div>
              <div>
                <h4 className="font-heading text-4xl font-bold text-white">₹100Cr+</h4>
                <p className="text-sm text-white/40 uppercase tracking-wider mt-1">Funds Raised</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
