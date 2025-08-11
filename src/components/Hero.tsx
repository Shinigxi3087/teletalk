import { motion } from 'framer-motion';
import { ArrowRight, Check, Smartphone, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroSimImage from '@/assets/hero-sim.png';

const Hero = () => {
  const usps = [
    "4G Nationwide Coverage",
    "Affordable Data Bundles", 
    "Government Services Access"
  ];

  return (
    <section className="pt-24 pb-16 bg-gradient-to-br from-background via-secondary/20 to-secondary/40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:pr-8"
          >
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                  <span className="block text-primary">
                    Bangladesh's Own
                  </span>
                  <span className="block text-3xl md:text-4xl lg:text-5xl text-muted-foreground font-medium">
                    Mobile Network
                  </span>
                </h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-lg md:text-xl text-muted-foreground max-w-xl"
              >
                Fast, affordable 4G with nationwide coverage. Experience reliable connectivity with Bangladesh's trusted telecom partner.
              </motion.p>

              {/* USPs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="space-y-3"
              >
                {usps.map((usp, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-foreground font-medium">{usp}</span>
                  </div>
                ))}
              </motion.div>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 pt-4"
              >
                <Button variant="cta" size="xl" className="group">
                  <Smartphone className="w-5 h-5" />
                  Buy SIM Card
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="hero-outline" size="xl">
                  <Download className="w-5 h-5" />
                  Download App
                </Button>
              </motion.div>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative lg:pl-8"
          >
            <div className="relative">
              {/* Background glow */}
              <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full transform scale-150"></div>
              
              {/* Floating SIM card */}
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 2, 0]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative z-10"
              >
                <img
                  src={heroSimImage}
                  alt="Teletalk SIM Card"
                  className="w-full max-w-lg mx-auto drop-shadow-2xl"
                />
              </motion.div>

              {/* Decorative elements */}
              <motion.div
                animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute top-1/4 right-0 w-32 h-32 bg-primary/20 rounded-full blur-xl"
              />
              <motion.div
                animate={{ scale: [1.1, 1, 1.1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="absolute bottom-1/4 left-0 w-24 h-24 bg-secondary rounded-full blur-lg"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;