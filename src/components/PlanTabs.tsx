import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import plansData from '@/data/plans.json';

const PlanTabs = () => {
  const [copiedUSSD, setCopiedUSSD] = useState<string | null>(null);

  const copyUSSD = (ussd: string) => {
    navigator.clipboard.writeText(ussd);
    setCopiedUSSD(ussd);
    setTimeout(() => setCopiedUSSD(null), 2000);
  };

  const PlanCard = ({ plan, type }: { plan: any; type: string }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.02 }}
      className="h-full"
    >
      <Card className={`h-full relative overflow-hidden teletalk-transition ${
        plan.popular ? 'ring-2 ring-primary teletalk-shadow-lg' : 'teletalk-shadow-sm hover:teletalk-shadow-md'
      }`}>
        {plan.popular && (
          <div className="absolute top-0 right-0 bg-primary text-white px-3 py-1 text-xs font-semibold rounded-bl-lg">
            <Crown className="w-3 h-3 inline mr-1" />
            Popular
          </div>
        )}
        
        <CardHeader className="pb-4">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-foreground">{plan.name}</h3>
            <div className="flex items-baseline space-x-1">
              <span className="text-3xl font-bold text-primary">{plan.price}</span>
              <span className="text-muted-foreground">/{plan.validity}</span>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Plan details */}
          <div className="space-y-2">
            {plan.data && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Data:</span>
                <span className="font-medium">{plan.data}</span>
              </div>
            )}
            {plan.voice && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Voice:</span>
                <span className="font-medium">{plan.voice}</span>
              </div>
            )}
            {plan.sms && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">SMS:</span>
                <span className="font-medium">{plan.sms}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-muted-foreground">Validity:</span>
              <span className="font-medium">{plan.validity}</span>
            </div>
          </div>

          {/* USSD Code */}
          <div className="pt-2 border-t border-border">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">USSD:</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => copyUSSD(plan.ussd)}
                className="h-8 px-2 font-mono text-sm"
              >
                {copiedUSSD === plan.ussd ? (
                  <Check className="w-4 h-4 text-primary" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                <span className="ml-1">{plan.ussd}</span>
              </Button>
            </div>
          </div>

          {/* Subscribe button */}
          <Button 
            variant={plan.popular ? "hero" : "hero-outline"} 
            className="w-full mt-4"
          >
            Subscribe Now
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <section id="plans" className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Choose Your Perfect Plan
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Flexible packages designed for your lifestyle. From daily data to unlimited voice, 
            find the plan that fits your needs.
          </p>
        </motion.div>

        <Tabs defaultValue="data" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto mb-8">
            <TabsTrigger value="data">Data Packs</TabsTrigger>
            <TabsTrigger value="combo">Combo Packs</TabsTrigger>
            <TabsTrigger value="voice">Voice Packs</TabsTrigger>
          </TabsList>

          <TabsContent value="data" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {plansData.data.map((plan) => (
                <PlanCard key={plan.id} plan={plan} type="data" />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="combo" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {plansData.combo.map((plan) => (
                <PlanCard key={plan.id} plan={plan} type="combo" />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="voice" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {plansData.voice.map((plan) => (
                <PlanCard key={plan.id} plan={plan} type="voice" />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default PlanTabs;