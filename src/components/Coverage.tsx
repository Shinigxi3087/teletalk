import { motion } from 'framer-motion';
import { MapPin, Antenna, Users, Globe } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import coverageMapImage from '@/assets/coverage-map.png';

const Coverage = () => {
  const stats = [
    {
      icon: Globe,
      number: "64",
      label: "Districts Covered",
      description: "Nationwide presence"
    },
    {
      icon: MapPin,
      number: "492", 
      label: "Upazilas Connected",
      description: "Rural reach"
    },
    {
      icon: Antenna,
      number: "12,000+",
      label: "Network Towers",
      description: "Strong infrastructure"
    },
    {
      icon: Users,
      number: "8,500+",
      label: "4G Sites",
      description: "High-speed coverage"
    }
  ];

  return (
    <section id="coverage" className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Network Coverage & Infrastructure
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Connecting Bangladesh from city centers to remote villages. 
            Our robust network ensures you stay connected wherever you are.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden teletalk-shadow-lg">
              <img
                src={coverageMapImage}
                alt="Teletalk Network Coverage Map of Bangladesh"
                className="w-full h-auto"
              />
              
              {/* Animated network pins */}
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute top-1/3 left-1/2 w-4 h-4 bg-primary rounded-full transform -translate-x-1/2 -translate-y-1/2"
              />
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                className="absolute top-1/2 left-1/3 w-3 h-3 bg-primary rounded-full transform -translate-x-1/2 -translate-y-1/2"
              />
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                className="absolute bottom-1/3 right-1/3 w-3 h-3 bg-primary rounded-full transform translate-x-1/2 translate-y-1/2"
              />
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="grid gap-6">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon;
                
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                  >
                    <Card className="teletalk-shadow-sm hover:teletalk-shadow-md teletalk-transition">
                      <CardContent className="p-6">
                        <div className="flex items-center space-x-4">
                          <div className="p-3 bg-primary/10 rounded-xl">
                            <IconComponent className="w-6 h-6 text-primary" />
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-baseline space-x-2">
                              <motion.span
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 0.5 + index * 0.1 }}
                                viewport={{ once: true }}
                                className="text-3xl font-bold text-primary"
                              >
                                {stat.number}
                              </motion.span>
                            </div>
                            <h3 className="text-lg font-semibold text-foreground">
                              {stat.label}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {stat.description}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Coverage;