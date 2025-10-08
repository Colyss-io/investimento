import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, DollarSign, BarChart3, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

const details = [
  {
    icon: TrendingUp,
    title: "Estratégias de Apostas Passo a Passo",
    description: "Aprenda os métodos mais eficazes para lucrar consistentemente com apostas esportivas usando técnicas comprovadas."
  },
  {
    icon: DollarSign,
    title: "Técnicas de Gestão de Banca",
    description: "Proteja seu investimento e cresça com segurança através de estratégias profissionais de gestão de dinheiro."
  },
  {
    icon: BarChart3,
    title: "Segredos de Análise Esportiva",
    description: "Entenda estatísticas para prever resultados com confiança e tomar decisões de apostas baseadas em dados."
  },
  {
    icon: AlertTriangle,
    title: "Erros a Evitar",
    description: "Economize tempo e dinheiro evitando armadilhas comuns que prejudicam a maioria dos apostadores amadores."
  }
];

const CourseDetails = () => {
  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="details" className="py-24 px-4 bg-background">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            O Que Você Vai Aprender Neste <span className="text-gradient">Ebook</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Tudo que você precisa para começar a lucrar com apostas esportivas, do básico às estratégias avançadas
          </p>
        </div>

        {/* Details Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {details.map((detail, index) => (
            <Card 
              key={index} 
              className="bg-card border-primary/20 hover:border-primary transition-all duration-300 hover:glow-green animate-scale-in group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6 text-center">
                <div className="mb-4 inline-flex p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-all duration-300">
                  <detail.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{detail.title}</h3>
                <p className="text-muted-foreground">{detail.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center animate-fade-in">
          <Button 
            size="lg" 
            className="gradient-primary text-lg px-10 py-6 glow-green hover:scale-105 transition-all duration-300"
            onClick={scrollToPricing}
          >
            Baixar Agora & Começar a Ganhar
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CourseDetails;
