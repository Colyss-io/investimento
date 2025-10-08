import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Alex M.",
    role: "Apostador Profissional",
    quote: "Dobrei meus lucros mensais usando essas estratégias! Só a seção de gestão de banca já valeu o preço.",
    rating: 5
  },
  {
    name: "Jéssica R.",
    role: "Apostadora Casual",
    quote: "Finalmente, um ebook que realmente funciona! Conselhos claros e práticos sem enrolação.",
    rating: 5
  },
  {
    name: "Miguel T.",
    role: "Analista Esportivo",
    quote: "A seção de análise transformou minha abordagem nas apostas. Minha taxa de acerto aumentou 40% em apenas dois meses.",
    rating: 5
  },
  {
    name: "Sara K.",
    role: "Iniciante",
    quote: "Perfeito para iniciantes! Comecei do zero e agora estou fazendo lucros consistentes toda semana.",
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 px-4 bg-card/50">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            O Que Nossos <span className="text-gradient">Leitores Dizem</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Junte-se a milhares de apostadores de sucesso que transformaram seus resultados
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="bg-card border-primary/20 hover:border-primary transition-all duration-300 hover:glow-green animate-scale-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-foreground mb-6 italic">"{testimonial.quote}"</p>

                {/* Author */}
                <div className="border-t border-border pt-4">
                  <p className="font-bold text-primary">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
