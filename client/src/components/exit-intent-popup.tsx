import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { LeadForm } from "@/components/lead-form";
import { X, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ExitIntentPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    // Check if popup was already shown in this session
    const wasShown = sessionStorage.getItem("exitPopupShown");
    if (wasShown) {
      setHasShown(true);
      return;
    }

    let timeout: NodeJS.Timeout;
    
    const handleMouseLeave = (e: MouseEvent) => {
      // Detect when mouse leaves the viewport from the top
      if (e.clientY <= 0 && !hasShown && !isOpen) {
        timeout = setTimeout(() => {
          setIsOpen(true);
          setHasShown(true);
          sessionStorage.setItem("exitPopupShown", "true");
        }, 100);
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      document.removeEventListener("mouseleave", handleMouseLeave);
      if (timeout) clearTimeout(timeout);
    };
  }, [hasShown, isOpen]);

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden" data-testid="dialog-exit-popup">
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-4 top-4 z-10"
          onClick={handleClose}
          data-testid="button-close-exit-popup"
        >
          <X className="h-4 w-4" />
        </Button>

        <div className="bg-destructive/5 border-l-4 border-destructive p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center">
              <TrendingDown className="w-6 h-6 text-destructive" />
            </div>
            <div>
              <DialogTitle className="text-2xl font-bold text-foreground mb-1">
                Espere! Não Vá Embora Ainda...
              </DialogTitle>
              <DialogDescription className="text-base">
                Receba um desconto especial antes de sair
              </DialogDescription>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="mb-6">
            <div className="inline-block bg-destructive text-destructive-foreground px-4 py-2 rounded-lg font-bold text-lg mb-4">
              DESCONTO EXCLUSIVO DE 30%
            </div>
            <h3 className="text-2xl font-bold mb-3 text-foreground">
              De R$ 97 por apenas R$ 67
            </h3>
            <p className="text-foreground/70 mb-4">
              Esta é uma oferta única e exclusiva para quem está saindo da página.
              Não perca essa oportunidade de transformar sua paixão por confeitaria
              em um negócio lucrativo com um super desconto!
            </p>
            <ul className="space-y-2 mb-6">
              {[
                "35 Receitas Exclusivas de Panetones Gourmet",
                "Estratégias Completas de Precificação",
                "Técnicas de Divulgação que Funcionam",
                "Bônus: 3 Receitas Extras Grátis",
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <span className="text-primary mt-0.5">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t pt-6">
            <p className="font-semibold mb-4 text-center">
              Deixe seu email para receber o código de desconto:
            </p>
            <LeadForm
              source="exit_intent"
              submitButtonText="Quero o Desconto de 30%"
              onSuccess={handleClose}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
