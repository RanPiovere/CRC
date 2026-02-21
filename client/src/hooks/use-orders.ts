import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type InsertOrder } from "@shared/routes"; // Assuming exports exist in provided routes
import { z } from "zod";

// Define schema locally if not exported from shared/routes yet
const orderSchema = z.object({
  id: z.number(),
  productName: z.string(),
  status: z.string(),
  createdAt: z.string().or(z.date()).nullable(), // Handle potential string dates from JSON
});

export type Order = z.infer<typeof orderSchema>;

export function useOrders() {
  return useQuery({
    queryKey: [api.orders.list.path],
    queryFn: async () => {
      const res = await fetch(api.orders.list.path);
      if (!res.ok) throw new Error("Failed to fetch orders");
      const data = await res.json();
      return z.array(orderSchema).parse(data);
    },
    refetchInterval: 1000, // Poll every second for reactive updates
  });
}

export function useCreateOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (order: InsertOrder) => {
      const res = await fetch(api.orders.create.path, {
        method: api.orders.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order),
      });
      
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to create order");
      }
      
      return orderSchema.parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.orders.list.path] });
    },
  });
}
