import { CreateOrderForm } from "@/components/CreateOrderForm";
import { OrderList } from "@/components/OrderList";
import { motion } from "framer-motion";
import { Activity, Server, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background/50 selection:bg-primary/20 selection:text-primary">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-card border-b border-border">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:bg-grid-slate-700/25 dark:[mask-image:linear-gradient(0deg,rgba(255,255,255,0.1),rgba(255,255,255,0.5))]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4 border border-primary/20 shadow-sm shadow-primary/5">
              <Zap className="w-4 h-4 fill-primary" />
              <span>Reactive Java Architecture Demo</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold font-display tracking-tight text-foreground">
              Order Processing <span className="text-gradient">Redefined</span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed">
              Experience real-time order handling with our Spring WebFlux based reactive microservices architecture.
            </p>

            <div className="flex flex-wrap justify-center gap-8 pt-8 text-sm font-medium text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
                  <Server className="w-5 h-5" />
                </div>
                Order Service
              </div>
              <div className="flex items-center gap-2">
                <div className="p-2 bg-purple-500/10 rounded-lg text-purple-500">
                  <Activity className="w-5 h-5" />
                </div>
                Stream Processor
              </div>
              <div className="flex items-center gap-2">
                <div className="p-2 bg-green-500/10 rounded-lg text-green-500">
                  <Zap className="w-5 h-5" />
                </div>
                Reactive Notify
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left Column: Form */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="lg:sticky lg:top-8">
              <CreateOrderForm />
              
              <div className="mt-8 p-6 bg-secondary/30 rounded-2xl border border-border/50">
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-primary" />
                  System Status
                </h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p className="flex justify-between">
                    <span>Order Service</span>
                    <span className="text-green-500 font-medium">Operational</span>
                  </p>
                  <p className="flex justify-between">
                    <span>Processor Node</span>
                    <span className="text-green-500 font-medium">Active</span>
                  </p>
                  <p className="flex justify-between">
                    <span>Latency</span>
                    <span className="text-foreground font-mono">12ms</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: List */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="bg-card rounded-3xl border border-border/50 shadow-2xl shadow-black/5 overflow-hidden">
              <div className="p-8 space-y-8">
                <OrderList />
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-24 border-t border-border bg-card py-12 text-center text-sm text-muted-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p>© 2024 Reactive Order System. Powered by Spring WebFlux & Node.js.</p>
        </div>
      </footer>
    </div>
  );
}
