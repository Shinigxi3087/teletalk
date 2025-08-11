import { motion } from 'framer-motion';
import { ArrowRight, Smartphone, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CTABand = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-primary via-primary to-primary-dark text-white overflow-hidden relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-32 -translate-y-32"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-48 translate-y-48"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <div className="flex items-center justify-center mb-4">
              <Zap className="w-8 h-8 mr-3" />
              <span className="text-lg font-medium opacity-90">Ready to Switch?</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Join Millions of Satisfied
              <span className="block">Teletalk Users Today!</span>
            </h2>
            
            <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
              Experience the difference with Bangladesh's most trusted mobile network. 
              Fast, reliable, and affordable connectivity for everyone.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button 
              variant="secondary" 
              size="xl" 
              className="group bg-white text-primary hover:bg-white/90 font-bold"
            >
              <Smartphone className="w-5 h-5" />
              Get Your SIM Now
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button 
              variant="outline" 
              size="xl"
              className="border-white text-white hover:bg-white hover:text-primary font-semibold"
            >
              Port Your Number
            </Button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
          >
            <div className="opacity-90">
              <div className="text-2xl font-bold">15M+</div>
              <div className="text-sm">Active Users</div>
            </div>
            <div className="opacity-90">
              <div className="text-2xl font-bold">24/7</div>
              <div className="text-sm">Customer Support</div>
            </div>
            <div className="opacity-90">
              <div className="text-2xl font-bold">99.9%</div>
              <div className="text-sm">Network Uptime</div>
            </div>
            <div className="opacity-90">
              <div className="text-2xl font-bold">20+ Years</div>
              <div className="text-sm">Trust & Experience</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTABand;