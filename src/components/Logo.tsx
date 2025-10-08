import { TrendingUp } from "lucide-react";

const Logo = () => {
  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <div className="absolute inset-0 gradient-primary blur-lg opacity-50"></div>
        <div className="relative p-2 rounded-lg gradient-primary">
          <TrendingUp className="w-6 h-6 text-primary-foreground" />
        </div>
      </div>
      <span className="text-xl font-bold text-gradient">Domínio em Apostas Esportivas</span>
    </div>
  );
};

export default Logo;
