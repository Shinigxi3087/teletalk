import { motion } from 'framer-motion';
import { Download, QrCode, Smartphone, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import appMockupImage from '@/assets/app-mockup.png';

const Apps = () => {
  const features = [
    "Check balance and usage",
    "Recharge instantly",
    "Buy data packages",
    "View call history",
    "Bill payments",
    "Customer support"
  ];

  return (
    <section id="apps" className="py-16 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Teletalk Self-Care App
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Manage your Teletalk account on the go. Everything you need in one convenient app.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* App Features */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Everything at Your Fingertips
              </h3>
              <p className="text-muted-foreground mb-6">
                Take control of your Teletalk experience with our feature-rich mobile app. 
                Designed for convenience and built for reliability.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-3"
                >
                  <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                  <span className="text-foreground">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* App Rating */}
            <Card className="teletalk-shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <span className="text-sm font-medium text-foreground">4.8</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Based on 50K+ reviews</p>
                  </div>
                  <Smartphone className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            {/* Download Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg" className="flex-1">
                <Download className="w-5 h-5" />
                Google Play Store
              </Button>
              <Button variant="hero-outline" size="lg" className="flex-1">
                <QrCode className="w-5 h-5" />
                Scan QR Code
              </Button>
            </div>
          </motion.div>

          {/* App Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative lg:pl-8"
          >
            <div className="relative">
              {/* Background glow */}
              <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-full transform scale-150"></div>
              
              {/* App mockup */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 max-w-xs mx-auto"
              >
                <img
                  src={appMockupImage}
                  alt="Teletalk Self-Care App Interface"
                  className="w-full drop-shadow-2xl"
                />
              </motion.div>

              {/* Decorative elements */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/4 -right-4 w-16 h-16 border-2 border-primary/20 rounded-full"
              />
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute bottom-1/4 -left-4 w-12 h-12 bg-secondary rounded-full"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Apps;