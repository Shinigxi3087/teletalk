import { motion } from 'framer-motion';
import { GraduationCap, Shield, Users, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const GovtOffers = () => {
  const offers = [
    {
      id: 'student',
      title: 'Student Special Package',
      description: 'Exclusive discounts for verified students with government ID',
      discount: 'Up to 40% Off',
      icon: GraduationCap,
      benefits: ['Discounted data packs', 'Free educational content', 'Student verification'],
      color: 'primary'
    },
    {
      id: 'bornomala',
      title: 'Bornomala Package',
      description: 'Special government employee package with enhanced benefits',
      discount: 'Government Rate',
      icon: Shield,
      benefits: ['Priority network access', 'Government service integration', 'Special rates'],
      color: 'secondary'
    },
    {
      id: 'senior',
      title: 'Senior Citizen Offer',
      description: 'Dedicated support and special rates for senior citizens',
      discount: '30% Discount',
      icon: Users,
      benefits: ['Simplified interface', 'Dedicated support', 'Health emergency features'],
      color: 'accent'
    }
  ];

  const getIconColorClass = (color: string) => {
    switch (color) {
      case 'primary':
        return 'bg-primary/10 text-primary';
      case 'secondary':
        return 'bg-secondary text-secondary-foreground';
      case 'accent':
        return 'bg-accent text-accent-foreground';
      default:
        return 'bg-primary/10 text-primary';
    }
  };

  return (
    <section id="offers" className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <Award className="w-8 h-8 text-primary mr-3" />
            <Badge variant="secondary" className="text-sm font-medium">
              Government Partnership
            </Badge>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Special Government & Student Offers
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Exclusive packages designed for students, government employees, and senior citizens. 
            Benefit from our partnership with the Government of Bangladesh.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offers.map((offer, index) => {
            const IconComponent = offer.icon;
            
            return (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="h-full"
              >
                <Card className="h-full teletalk-shadow-md hover:teletalk-shadow-lg teletalk-transition">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-xl ${getIconColorClass(offer.color)}`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <Badge variant="outline" className="text-primary border-primary">
                        {offer.discount}
                      </Badge>
                    </div>
                    
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {offer.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {offer.description}
                    </p>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      {offer.benefits.map((benefit, benefitIndex) => (
                        <div key={benefitIndex} className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0"></div>
                          <span className="text-sm text-foreground">{benefit}</span>
                        </div>
                      ))}
                    </div>

                    <Button variant="hero-outline" className="w-full mt-6">
                      Learn More & Apply
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Card className="max-w-4xl mx-auto teletalk-shadow-sm">
            <CardContent className="p-8">
              <h3 className="text-xl font-semibold text-foreground mb-4">
                Eligibility & Documentation
              </h3>
              <div className="grid md:grid-cols-3 gap-6 text-sm text-muted-foreground">
                <div>
                  <strong className="text-foreground">Students:</strong> Valid student ID, 
                  institutional verification required
                </div>
                <div>
                  <strong className="text-foreground">Government:</strong> Employee ID, 
                  department authorization needed
                </div>
                <div>
                  <strong className="text-foreground">Senior Citizens:</strong> National ID 
                  showing age 60+ required
                </div>
              </div>
              <Button variant="hero" className="mt-6">
                Visit Nearest Teletalk Center
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default GovtOffers;