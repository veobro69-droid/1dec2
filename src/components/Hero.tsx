import { motion } from 'framer-motion';
import MagneticButton from './ui/MagneticButton';
import RevealText from './ui/RevealText';

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8 flex justify-center"
        >
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium uppercase tracking-widest text-primary backdrop-blur-md">
            Business Consultancy Reimagined
          </span>
        </motion.div>

        <h1 className="font-heading text-6xl font-bold uppercase tracking-tighter sm:text-8xl lg:text-9xl">
          <RevealText text="Business" className="justify-center text-white" />
          <RevealText text="Nesta" className="justify-center text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary" delay={0.2} />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mx-auto mt-8 max-w-2xl text-lg text-white/60 sm:text-xl font-light"
        >
          From startup to scale-up, we provide the strategic guidance and resources you need to dominate your market.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row"
        >
          <MagneticButton onClick={() => scrollToSection('contact')}>
            Start Your Journey
          </MagneticButton>

          <MagneticButton variant="ghost" onClick={() => scrollToSection('services')}>
            Explore Services
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs uppercase tracking-widest text-white/40">Scroll</span>
          <div className="h-12 w-[1px] bg-gradient-to-b from-white/0 via-white/40 to-white/0" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
