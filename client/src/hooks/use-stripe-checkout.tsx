import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface CheckoutOptions {
  discount?: number;
}

export function useStripeCheckout() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const createCheckout = async (options: CheckoutOptions = {}) => {
    setIsLoading(true);
    
    try {
      const data: any = await apiRequest("POST", "/api/create-checkout-session", {
        discount: options.discount || 0,
      });

      if (data.success && data.url) {
        // Redirect to Stripe Checkout
        window.location.href = data.url;
      } else {
        toast({
          title: "Erro",
          description: data.error || "Não foi possível iniciar o checkout",
          variant: "destructive",
        });
        setIsLoading(false);
      }
    } catch (error: any) {
      console.error("Checkout error:", error);
      toast({
        title: "Erro no Checkout",
        description: error.message || "Ocorreu um erro ao processar o checkout. Tente novamente.",
        variant: "destructive",
      });
      setIsLoading(false);
    }
  };

  return { createCheckout, isLoading };
}
