import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Facebook, Twitter, Youtube, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const footerSections = [
    {
      title: 'Services',
      links: [
        'Prepaid Plans',
        'Postpaid Plans', 
        'Data Packages',
        'Voice Packages',
        'International Roaming',
        'Value Added Services'
      ]
    },
    {
      title: 'Support',
      links: [
        'Customer Care',
        'Service Centers',
        'Online Support',
        'FAQ',
        'Complaint Portal',
        'Feedback'
      ]
    },
    {
      title: 'Government Services',
      links: [
        'NID SIM Registration',
        'Number Verification',
        'Bornomala Package',
        'Student Verification',
        'Government Portal',
        'Digital Bangladesh'
      ]
    },
    {
      title: 'Company',
      links: [
        'About Teletalk',
        'Career Opportunities',
        'Press Releases',
        'Investor Relations',
        'Corporate Governance',
        'Social Responsibility'
      ]
    }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ];

  return (
    <footer id="footer" className="bg-foreground text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <div className="flex items-center mb-6">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center mr-3">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">Teletalk</span>
              </div>
              
              <p className="text-gray-300 mb-6 text-sm leading-relaxed">
                Bangladesh's own mobile network operator, connecting the nation 
                with reliable, affordable telecommunications services since 2004.
              </p>

              {/* Emergency Contact */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                  <div>
                    <div className="text-sm font-medium">Customer Care</div>
                    <div className="text-primary font-bold">121</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                  <div>
                    <div className="text-sm">info@teletalk.com.bd</div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex space-x-3">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <Button
                      key={index}
                      variant="ghost"
                      size="icon"
                      className="text-gray-300 hover:text-white hover:bg-primary/20"
                      asChild
                    >
                      <a href={social.href} aria-label={social.label}>
                        <IconComponent className="w-5 h-5" />
                      </a>
                    </Button>
                  );
                })}
              </div>
            </motion.div>

            {/* Footer Links */}
            {footerSections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h3 className="text-lg font-semibold mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href="#"
                        className="text-gray-300 hover:text-white hover:text-primary transition-colors text-sm"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Important Services Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="py-6 border-t border-gray-700"
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-primary/10 rounded-lg p-4 text-center">
              <Smartphone className="w-6 h-6 text-primary mx-auto mb-2" />
              <div className="text-sm font-medium">NID SIM Registration</div>
              <div className="text-xs text-gray-300">Required by law</div>
            </div>
            <div className="bg-primary/10 rounded-lg p-4 text-center">
              <Phone className="w-6 h-6 text-primary mx-auto mb-2" />
              <div className="text-sm font-medium">Number Check</div>
              <div className="text-xs text-gray-300">Verify ownership</div>
            </div>
            <div className="bg-primary/10 rounded-lg p-4 text-center">
              <MapPin className="w-6 h-6 text-primary mx-auto mb-2" />
              <div className="text-sm font-medium">Service Centers</div>
              <div className="text-xs text-gray-300">Nationwide locations</div>
            </div>
            <div className="bg-primary/10 rounded-lg p-4 text-center">
              <Mail className="w-6 h-6 text-primary mx-auto mb-2" />
              <div className="text-sm font-medium">Helpline 121</div>
              <div className="text-xs text-gray-300">24/7 support</div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-gray-300">
              © 2024 Teletalk Bangladesh Limited. All rights reserved.
            </div>
            <div className="flex flex-wrap gap-6 text-sm">
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                Cookie Policy
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;