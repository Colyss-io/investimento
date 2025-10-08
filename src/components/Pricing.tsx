import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, CreditCard, Shield, Zap } from "lucide-react";
import ebookCover from "@/assets/image-lucrar.png";

const features = [
  "Guia completo de estratégias de apostas",
  "Templates de gestão de banca",
  "Ferramentas de avaliação de risco",
  "Checklist semanal de apostas",
  "Acesso vitalício às atualizações"
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-5xl">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <Badge className="mb-4 bg-primary text-primary-foreground px-4 py-2">
            <Zap className="w-4 h-4 mr-2" />
            Oferta por Tempo Limitado
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Garanta Seu <span className="text-gradient">Ebook Hoje</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Comece sua jornada para lucrar com apostas esportivas
          </p>
        </div>

        {/* Pricing Card */}
        <Card className="border-primary/30 glow-green animate-scale-in overflow-hidden">
          <CardContent className="p-0">
            <div className="grid md:grid-cols-5 gap-0">
              {/* Ebook Cover */}
              <div className="md:col-span-2 bg-gradient-primary p-8 flex items-center justify-center">
                <img 
                  src={ebookCover} 
                  alt="Capa do Ebook" 
                  className="w-full max-w-xs rounded-lg shadow-2xl"
                />
              </div>

              {/* Pricing Details */}
              <div className="md:col-span-3 p-8 md:p-12">
                <div className="mb-8">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-5xl md:text-6xl font-bold text-gradient">R$29</span>
                    <span className="text-muted-foreground line-through text-2xl">R$99</span>
                  </div>
                  <p className="text-muted-foreground">Pagamento único • Acesso instantâneo</p>
                </div>

                {/* Features List */}
                <div className="space-y-3 mb-8">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <Button 
                  size="lg" 
                  className="w-full gradient-primary text-lg py-6 glow-green hover:scale-105 transition-all duration-300 mb-6"
                >
                  Comprar Agora - Acesso Instantâneo
                </Button>

                {/* Trust Signals */}
                <div className="flex flex-wrap items-center justify-center gap-4 pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Shield className="w-4 h-4 text-primary" />
                    <span>Pagamento Seguro</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CreditCard className="w-4 h-4 text-primary" />
                    <span>Visa, Mastercard, PayPal</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Money Back Guarantee */}
        <div className="text-center mt-8 animate-fade-in">
          <p className="text-muted-foreground">
            <Shield className="w-4 h-4 inline mr-2 text-primary" />
            Garantia de Reembolso de 30 Dias • Sem Perguntas
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
