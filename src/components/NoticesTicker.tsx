import { motion } from 'framer-motion';
import { Bell } from 'lucide-react';
import noticesData from '@/data/notices.json';

const NoticesTicker = () => {
  return (
    <section className="bg-primary/5 border-y border-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-4">
          <div className="flex items-center">
            {/* News Label */}
            <div className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg mr-6 flex-shrink-0">
              <Bell className="w-4 h-4" />
              <span className="text-sm font-medium">Latest News</span>
            </div>

            {/* Scrolling Content */}
            <div className="flex-1 overflow-hidden">
              <motion.div
                className="flex space-x-8 whitespace-nowrap"
                animate={{ x: ["100%", "-100%"] }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear"
                }}
                whileHover={{ animationPlayState: "paused" }}
              >
                {[...noticesData, ...noticesData].map((notice, index) => (
                  <span
                    key={index}
                    className="text-sm text-foreground font-medium flex-shrink-0"
                  >
                    {notice}
                  </span>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NoticesTicker;