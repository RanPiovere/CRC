import { useState } from "react";
import { useCreateOrder } from "@/hooks/use-orders";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, Package, Sparkles, ArrowRight } from "lucide-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  productName: z.string().min(1, "Product name is required"),
});

export function CreateOrderForm() {
  const { mutate: createOrder, isPending } = useCreateOrder();
  const { toast } = useToast();
  const [isFocused, setIsFocused] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      productName: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    createOrder(values, {
      onSuccess: () => {
        toast({
          title: "Order Placed Successfully",
          description: `Processing order for ${values.productName}...`,
        });
        form.reset();
      },
      onError: (error) => {
        toast({
          title: "Failed to place order",
          description: error.message,
          variant: "destructive",
        });
      },
    });
  }

  return (
    <div className="relative group">
      {/* Decorative gradient blur behind the form */}
      <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 via-accent/30 to-primary/30 rounded-2xl blur-xl opacity-50 group-hover:opacity-100 transition duration-1000"></div>
      
      <div className="relative bg-card rounded-2xl p-8 border border-border/50 shadow-xl shadow-black/5">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 bg-primary/10 rounded-xl text-primary">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold font-display">New Order</h2>
            <p className="text-sm text-muted-foreground">Submit a new request to the reactive system</p>
          </div>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="productName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground/80 font-medium">Product Name</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        {...field}
                        placeholder="e.g. Quantum Processor X-1"
                        className="pl-4 py-6 bg-secondary/30 border-2 border-transparent focus:border-primary/20 focus:bg-background focus:shadow-lg focus:shadow-primary/5 transition-all duration-300 rounded-xl text-lg placeholder:text-muted-foreground/50"
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                      />
                      <AnimatePresence>
                        {isFocused && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-primary pointer-events-none"
                          >
                            <Sparkles className="w-5 h-5" />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <button
              type="submit"
              disabled={isPending}
              className="w-full group relative overflow-hidden rounded-xl bg-primary px-8 py-4 font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {isPending ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Order</span>
                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </span>
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-accent to-primary opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-300% animate-gradient" />
            </button>
          </form>
        </Form>
      </div>
    </div>
  );
}
