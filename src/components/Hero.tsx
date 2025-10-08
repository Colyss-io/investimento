import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Shield, BookOpen } from "lucide-react";
import heroImage from "@/assets/hero-sports-betting.jpg";

const Hero = () => {
  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-hero">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-left space-y-8 animate-fade-in-up">
            {/* Trust Badges */}
            <div className="flex flex-wrap gap-3">
              <Badge variant="outline" className="border-primary text-primary bg-primary/10 px-4 py-2">
                <Shield className="w-4 h-4 mr-2" />
                Estratégias Comprovadas
              </Badge>
              <Badge variant="outline" className="border-primary text-primary bg-primary/10 px-4 py-2">
                <BookOpen className="w-4 h-4 mr-2" />
                Para Iniciantes
              </Badge>
              <Badge variant="outline" className="border-primary text-primary bg-primary/10 px-4 py-2">
                <TrendingUp className="w-4 h-4 mr-2" />
                Alto Retorno
              </Badge>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Descubra os Segredos para{" "}
              <span className="text-gradient">Lucrar</span> com Apostas Esportivas
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-muted-foreground">
              Aprenda estratégias passo a passo para maximizar seus ganhos e minimizar riscos
            </p>

            {/* CTA Button */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="gradient-primary text-lg px-8 py-6 glow-green hover:scale-105 transition-all duration-300"
                onClick={scrollToPricing}
              >
                Garantir Meu Ebook Agora
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg px-8 py-6 transition-all duration-300"
                onClick={() => document.getElementById('details')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Saiba Mais
              </Button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center gap-6 pt-4">
              <div className="text-left">
                <div className="text-3xl font-bold text-gradient">5.000+</div>
                <div className="text-sm text-muted-foreground">Leitores Satisfeitos</div>
              </div>
              <div className="h-12 w-px bg-border"></div>
              <div className="text-left">
                <div className="text-3xl font-bold text-gradient">4.9/5</div>
                <div className="text-sm text-muted-foreground">Avaliação Média</div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative animate-fade-in">
            <div className="relative rounded-2xl overflow-hidden glow-green">
              <img 
                src={heroImage} 
                alt="Dashboard de Análise de Apostas Esportivas" 
                className="w-full h-auto object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
