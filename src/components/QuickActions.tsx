import { motion } from 'framer-motion';
import { CreditCard, Wallet, Wifi, ArrowLeftRight, Smartphone, Settings } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import quickActionsData from '@/data/quickActions.json';

const iconMap = {
  CreditCard,
  Wallet,
  Wifi,
  ArrowLeftRight,
  Smartphone,
  Settings,
};

const QuickActions = () => {
  const getIconComponent = (iconName: string) => {
    return iconMap[iconName as keyof typeof iconMap] || CreditCard;
  };

  const getColorClass = (color: string) => {
    switch (color) {
      case 'primary':
        return 'bg-primary text-white';
      case 'secondary':
        return 'bg-secondary text-secondary-foreground';
      case 'accent':
        return 'bg-accent text-accent-foreground';
      default:
        return 'bg-primary text-white';
    }
  };

  return (
    <section id="services" className="py-16 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Quick Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Instant access to all your telecom needs. Manage your account, 
            recharge, and explore services with just a few taps.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickActionsData.map((action, index) => {
            const IconComponent = getIconComponent(action.icon);
            
            return (
              <motion.div
                key={action.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card className="h-full teletalk-shadow-sm hover:teletalk-shadow-md teletalk-transition cursor-pointer group">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className={`p-3 rounded-xl ${getColorClass(action.color)} group-hover:scale-110 teletalk-transition`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-foreground mb-2">
                          {action.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          {action.description}
                        </p>
                        
                        <div className="bg-muted rounded-lg p-2 text-xs font-mono text-muted-foreground">
                          {action.ussd}
                        </div>
                      </div>
                    </div>
                    
                    <Button 
                      variant="ghost" 
                      className="w-full mt-4 justify-start text-primary hover:text-primary hover:bg-primary/10"
                    >
                      Learn More →
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default QuickActions;