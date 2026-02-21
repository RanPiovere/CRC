import { useOrders, type Order } from "@/hooks/use-orders";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, CheckCircle2, AlertCircle, RefreshCw, Box } from "lucide-react";

export function OrderList() {
  const { data: orders, isLoading, error } = useOrders();

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 space-y-4 text-muted-foreground animate-pulse">
        <RefreshCw className="w-8 h-8 animate-spin text-primary" />
        <p>Connecting to reactive stream...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 rounded-2xl bg-destructive/5 border border-destructive/20 text-destructive flex items-center gap-4">
        <AlertCircle className="w-6 h-6 shrink-0" />
        <div>
          <h3 className="font-bold">Connection Error</h3>
          <p className="text-sm opacity-90">{error.message}</p>
        </div>
      </div>
    );
  }

  const sortedOrders = [...(orders || [])].sort((a, b) => {
    // Sort by ID descending (newest first)
    return b.id - a.id;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold font-display">Recent Orders</h2>
        <div className="px-3 py-1 rounded-full bg-secondary text-xs font-medium text-muted-foreground flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Live Updates
        </div>
      </div>

      <div className="grid gap-4">
        <AnimatePresence mode="popLayout">
          {sortedOrders.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="py-16 text-center bg-card rounded-2xl border border-dashed border-border"
            >
              <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Box className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">No orders yet</h3>
              <p className="text-muted-foreground">Create your first order to see the system in action.</p>
            </motion.div>
          ) : (
            sortedOrders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function OrderCard({ order }: { order: Order }) {
  const isPending = order.status === "PENDING";
  
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="group relative bg-card rounded-xl p-5 border border-border/50 shadow-sm hover:shadow-md hover:border-border transition-all duration-300"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className={`
            w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-500
            ${isPending 
              ? "bg-amber-500/10 text-amber-500" 
              : "bg-green-500/10 text-green-500"}
          `}>
            {isPending ? (
              <Clock className="w-6 h-6 animate-pulse" />
            ) : (
              <CheckCircle2 className="w-6 h-6" />
            )}
          </div>
          <div>
            <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
              {order.productName}
            </h3>
            <p className="text-sm text-muted-foreground font-mono">
              ID: #{order.id.toString().padStart(6, '0')}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          <StatusBadge status={order.status} />
          {order.createdAt && (
            <span className="text-xs text-muted-foreground">
              {format(new Date(order.createdAt), "MMM d, h:mm:ss a")}
            </span>
          )}
        </div>
      </div>
      
      {/* Progress indicator for pending items */}
      {isPending && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-secondary overflow-hidden rounded-b-xl">
          <div className="h-full bg-amber-500/50 w-full animate-progress origin-left" />
        </div>
      )}
    </motion.div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const isPending = status === "PENDING";
  
  return (
    <span className={`
      px-3 py-1 rounded-full text-xs font-bold tracking-wide border uppercase
      ${isPending 
        ? "bg-amber-500/10 text-amber-600 border-amber-500/20" 
        : "bg-green-500/10 text-green-600 border-green-500/20"}
    `}>
      {status}
    </span>
  );
}
