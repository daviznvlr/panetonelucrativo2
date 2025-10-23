import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Check,
  BookOpen,
  Lightbulb,
  Wrench,
  ChefHat,
  DollarSign,
  Megaphone,
  Calendar,
  CalendarDays,
  Gift,
  CheckCircle2,
  ArrowRight,
  Star,
  TrendingUp,
  Users,
  Shield,
  ShieldCheck,
  Download,
  Loader2,
  CreditCard,
  Smartphone,
  Wallet,
} from "lucide-react";
import { SiPix } from "react-icons/si";
import heroImage from "@assets/generated_images/Gourmet_panettone_hero_image_d67a1fd6.png";
import chocolateImage from "@assets/generated_images/Chocolate_panettone_closeup_43d57864.png";
import fruitImage from "@assets/generated_images/Fruit_nut_panettone_slice_7ac624ff.png";
import bakingImage from "@assets/generated_images/Woman_baking_panettones_happily_91ce2dad.png";
import testimonial1 from "@assets/f5fa9ca8-3586-46f7-b8c7-0dcee09a2db0_1761168314681.jfif";
import testimonial2 from "@assets/74e98264-0477-4c86-8a1f-54b4f07022da_1761168316020.jfif";
import testimonial3 from "@assets/b3e2508e-4f03-479c-a86a-26981fe1a9d6_1761168317341.jfif";
import testimonial4 from "@assets/6b31be25-fdc9-4175-94f0-6a98be390c0c_1761168318567.jfif";
import recipeTradicional from "@assets/1_1761168382482.jpg";
import recipeChocolate from "@assets/2_1761168433372.jpg";
import recipeFrutas from "@assets/3_1761168458334.png";
import panetoneVideo from "@assets/panetone-video.mp4";
import { LeadForm } from "@/components/lead-form";
import { CountdownTimer } from "@/components/countdown-timer";
import { useStripeCheckout } from "@/hooks/use-stripe-checkout";

declare global {
  interface Window {
    fbq?: (action: string, event: string, params?: Record<string, any>) => void;
  }
}

export default function Home() {
  const scrollToCTA = () => {
    document.getElementById('final-cta')?.scrollIntoView({ behavior: 'smooth' });
  };

  const { createCheckout, isLoading } = useStripeCheckout();

  const handlePurchaseClick = () => {
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'InitiateCheckout', {
        content_name: 'Panetone Gourmet Lucrativo',
        content_category: 'Digital Product',
        value: 19.90,
        currency: 'BRL'
      });
    }
    window.open('https://pay.kiwify.com.br/gDLcgEB', '_blank');
  };

  // Set countdown to 15 minutes from now
  const offerEndDate = new Date();
  offerEndDate.setMinutes(offerEndDate.getMinutes() + 15);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Dark Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Panetone Gourmet Artesanal"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <Badge
            className="mb-6 px-6 py-2 text-base bg-primary/90 backdrop-blur-sm border-primary-border text-primary-foreground"
            data-testid="badge-trust"
          >
            <Star className="w-4 h-4 mr-2 fill-current" />
            35 Receitas Exclusivas + Estratégias Completas de Lucro
          </Badge>

          <h1
            className="font-serif font-black text-5xl md:text-7xl mb-6 text-white leading-tight"
            data-testid="text-hero-title"
          >
            PANETONE GOURMET LUCRATIVO
          </h1>

          <p
            className="text-xl md:text-2xl text-white/95 mb-8 max-w-3xl mx-auto leading-relaxed font-medium"
            data-testid="text-hero-subtitle"
          >
            Transforme sua paixão por confeitaria em um negócio doce, lucrativo e
            irresistível!
          </p>

          <p
            className="text-lg md:text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed"
            data-testid="text-hero-benefit"
          >
            Aprenda a fazer panetones gourmet e transforme sua cozinha em uma fonte de renda em poucos dias!
          </p>

          <Button
            size="lg"
            onClick={scrollToCTA}
            className="text-lg font-semibold uppercase tracking-wide bg-primary/90 border-primary-border backdrop-blur-sm shadow-2xl transition-all duration-300 mb-6"
            data-testid="button-hero-cta"
          >
            Quero Lucrar com Panetones Agora
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>

          <div className="flex items-center justify-center gap-2 text-white/90 text-sm md:text-base" data-testid="text-trust-badge">
            <ShieldCheck className="w-5 h-5" />
            <p>Mais de 2.000 alunas já transformaram suas receitas em lucro</p>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-16 md:py-20 bg-accent/20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-8">
            <h2 className="font-serif font-bold text-3xl md:text-4xl mb-4 text-foreground">
              Veja Como É Simples Começar
            </h2>
            <p className="text-lg text-foreground/80">
              Em poucos dias, você vai estar vendendo seus próprios panetones gourmet
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl" data-testid="video-container">
              <video
                controls
                className="w-full aspect-video"
                poster={heroImage}
                data-testid="video-panetone"
              >
                <source src={panetoneVideo} type="video/mp4" />
                Seu navegador não suporta o elemento de vídeo.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* Problem/Solution Section */}
      <section className="py-20 md:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2
                className="font-serif font-bold text-4xl md:text-5xl mb-6 text-foreground"
                data-testid="text-problem-title"
              >
                Você ama confeitar, mas ainda não sabe como transformar isso em
                lucro?
              </h2>
              <p className="text-lg leading-relaxed text-foreground mb-6">
                Com este guia completo, você vai aprender 35 receitas exclusivas de
                panetones gourmet, descobrir como precificar corretamente, dominar
                estratégias simples de divulgação e começar com baixo investimento,
                mesmo do zero.
              </p>
              <p className="text-lg leading-relaxed text-foreground font-semibold mb-6">
                Este é o seu passo a passo para fazer, vender e lucrar com panetones
                irresistíveis e construir uma renda real na confeitaria.
              </p>
              <Button
                size="lg"
                onClick={scrollToCTA}
                className="text-base font-semibold uppercase tracking-wide"
                data-testid="button-problem-cta"
              >
                Quero Lucrar com Panetones Agora
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={bakingImage}
                alt="Confeiteira preparando panetones com amor"
                className="w-full h-full object-cover"
                data-testid="img-baking"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What's Inside Section */}
      <section className="py-20 md:py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <h2
            className="font-serif font-bold text-4xl md:text-5xl text-center mb-16 text-card-foreground"
            data-testid="text-inside-title"
          >
            O Que Você Vai Receber
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Chapter Cards */}
            <Card className="hover-elevate transition-transform duration-300 hover:-translate-y-1">
              <CardHeader className="gap-1">
                <BookOpen className="w-8 h-8 text-primary mb-2" />
                <CardTitle className="text-lg" data-testid="text-chapter-1">
                  Introdução
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-card-foreground/80">
                  Fundamentos essenciais para começar sua jornada no mundo dos
                  panetones gourmet
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate transition-transform duration-300 hover:-translate-y-1">
              <CardHeader className="gap-1">
                <Lightbulb className="w-8 h-8 text-primary mb-2" />
                <CardTitle className="text-lg" data-testid="text-chapter-2">
                  Mentalidade Lucrativa
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-card-foreground/80">
                  Desenvolva o mindset de empreendedor para ter sucesso na confeitaria
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate transition-transform duration-300 hover:-translate-y-1">
              <CardHeader className="gap-1">
                <Wrench className="w-8 h-8 text-primary mb-2" />
                <CardTitle className="text-lg" data-testid="text-chapter-3">
                  Equipamentos com Baixo Investimento
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-card-foreground/80">
                  Liste o essencial para começar sem gastar muito
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate transition-transform duration-300 hover:-translate-y-1 md:col-span-2 lg:col-span-1 bg-primary/5 border-primary/20">
              <CardHeader className="gap-1">
                <ChefHat className="w-10 h-10 text-primary mb-2" />
                <CardTitle className="text-xl" data-testid="text-chapter-4">
                  35 Receitas Exclusivas de Panetones Gourmet
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-card-foreground/80 font-medium">
                  Aprenda a criar panetones irresistíveis que encantam os olhos e o paladar — e vendem rápido! Receitas testadas e aprovadas de panetones tradicionais, recheados, veganos e muito mais.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate transition-transform duration-300 hover:-translate-y-1">
              <CardHeader className="gap-1">
                <DollarSign className="w-8 h-8 text-primary mb-2" />
                <CardTitle className="text-lg" data-testid="text-chapter-5">
                  Precificação para o Lucro
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-card-foreground/80">
                  Aprenda a calcular custos e definir preços que garantem seu lucro
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate transition-transform duration-300 hover:-translate-y-1">
              <CardHeader className="gap-1">
                <Megaphone className="w-8 h-8 text-primary mb-2" />
                <CardTitle className="text-lg" data-testid="text-chapter-6">
                  Estratégias de Divulgação
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-card-foreground/80">
                  Métodos simples e eficazes para atrair e conquistar clientes
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate transition-transform duration-300 hover:-translate-y-1">
              <CardHeader className="gap-1">
                <Calendar className="w-8 h-8 text-primary mb-2" />
                <CardTitle className="text-lg" data-testid="text-chapter-7">
                  Cronograma de Produção
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-card-foreground/80">
                  Organize seu tempo para produzir e entregar com eficiência
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate transition-transform duration-300 hover:-translate-y-1">
              <CardHeader className="gap-1">
                <CalendarDays className="w-8 h-8 text-primary mb-2" />
                <CardTitle className="text-lg" data-testid="text-chapter-8">
                  Calendário de Vendas Natalinas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-card-foreground/80">
                  Planejamento completo para vender mais na época mais lucrativa
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate transition-transform duration-300 hover:-translate-y-1">
              <CardHeader className="gap-1">
                <Gift className="w-8 h-8 text-primary mb-2" />
                <CardTitle className="text-lg" data-testid="text-chapter-9">
                  Dicas Bônus para Encantar
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-card-foreground/80">
                  Segredos especiais para fidelizar clientes e aumentar vendas
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Showcase */}
      <section className="py-20 md:py-24 bg-accent/30">
        <div className="max-w-7xl mx-auto px-6">
          <h2
            className="font-serif font-bold text-4xl md:text-5xl text-center mb-4 text-foreground"
            data-testid="text-benefits-title"
          >
            Por Que Este Guia é Diferente?
          </h2>
          <p className="text-center text-foreground/80 text-lg mb-12 max-w-3xl mx-auto">
            Mais de 3.500 confeiteiras já aplicaram este método e começaram a lucrar — mesmo do zero.
          </p>

          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="flex items-center gap-3 text-foreground/80">
              <span className="text-xl font-semibold">Do hobby</span>
              <ArrowRight className="w-6 h-6 text-primary" />
              <span className="text-xl font-semibold text-primary">à renda real</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <DollarSign className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-foreground">
                Baixo Investimento Inicial
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Comece com o que você já tem em casa. Sem necessidade de equipamentos
                caros ou industriais para começar a lucrar.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-foreground">
                Precificação Lucrativa
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Fórmulas claras para calcular seus custos e definir preços que garantem
                margem de lucro real em cada venda.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-foreground">
                Divulgação Simples
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Estratégias práticas e acessíveis para divulgar seus panetones, mesmo
                sem investir em anúncios pagos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recipe Preview Gallery */}
      <section className="py-20 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <h2
            className="font-serif font-bold text-4xl md:text-5xl text-center mb-4 text-foreground"
            data-testid="text-recipes-title"
          >
            Algumas das 35 Receitas Exclusivas
          </h2>
          <p className="text-center text-muted-foreground text-lg mb-12">
            Variedades irresistíveis para todos os gostos
          </p>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
              <img
                src={recipeTradicional}
                alt="Panetone Tradicional Gourmet"
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <p className="text-white font-semibold text-xl p-6">
                  Panetone Tradicional Gourmet
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
              <img
                src={recipeChocolate}
                alt="Panetone de Chocolate Trufado"
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <p className="text-white font-semibold text-xl p-6">
                  Panetone de Chocolate Trufado
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
              <img
                src={recipeFrutas}
                alt="Panetone de Frutas Cristalizadas"
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <p className="text-white font-semibold text-xl p-6">
                  Panetone de Frutas Cristalizadas
                </p>
              </div>
            </div>
          </div>

          <p className="text-center text-foreground/70 mt-8 text-lg">
            E mais 32 receitas incríveis esperando por você!
          </p>
        </div>
      </section>


      {/* Social Proof Section */}
      <section className="py-20 md:py-24 bg-card">
        <div className="max-w-6xl mx-auto px-6">
          <h2
            className="font-serif font-bold text-4xl md:text-5xl text-center mb-16 text-card-foreground"
            data-testid="text-testimonials-title"
          >
            Veja Quem Já Está Lucrando
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="relative p-8">
              <div className="absolute top-6 right-6 text-6xl text-primary/10 font-serif">
                "
              </div>
              <div className="flex items-start gap-4 mb-4">
                <Avatar className="w-16 h-16 flex-shrink-0">
                  <AvatarImage src={testimonial1} alt="Maria Clara" />
                  <AvatarFallback className="bg-primary/20 text-primary text-2xl font-bold">MC</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-lg text-card-foreground">
                    Maria Clara
                  </p>
                  <div className="flex text-primary">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-card-foreground/80 leading-relaxed mb-4">
                "Comecei do zero e em 3 meses já estava faturando R$ 8.000 por mês só
                com panetones! As receitas são incríveis e fáceis de seguir."
              </p>
              <Badge className="bg-primary/10 text-primary border-primary/20">
                Faturamento: R$ 8.000/mês
              </Badge>
            </Card>

            <Card className="relative p-8">
              <div className="absolute top-6 right-6 text-6xl text-primary/10 font-serif">
                "
              </div>
              <div className="flex items-start gap-4 mb-4">
                <Avatar className="w-16 h-16 flex-shrink-0">
                  <AvatarImage src={testimonial2} alt="Ana Silva" />
                  <AvatarFallback className="bg-primary/20 text-primary text-2xl font-bold">AS</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-lg text-card-foreground">
                    Ana Silva
                  </p>
                  <div className="flex text-primary">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-card-foreground/80 leading-relaxed mb-4">
                "A estratégia de precificação mudou tudo! Antes eu vendia barato e
                trabalhava muito. Agora lucro de verdade e tenho fila de espera."
              </p>
              <Badge className="bg-primary/10 text-primary border-primary/20">
                150+ clientes fixos
              </Badge>
            </Card>

            <Card className="relative p-8">
              <div className="absolute top-6 right-6 text-6xl text-primary/10 font-serif">
                "
              </div>
              <div className="flex items-start gap-4 mb-4">
                <Avatar className="w-16 h-16 flex-shrink-0">
                  <AvatarImage src={testimonial3} alt="Roberta Silveira" />
                  <AvatarFallback className="bg-primary/20 text-primary text-2xl font-bold">RS</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-lg text-card-foreground">
                    Roberta Silveira
                  </p>
                  <div className="flex text-primary">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-card-foreground/80 leading-relaxed mb-4">
                "Nunca tinha trabalhado com confeitaria. Com este guia, aprendi tudo e
                hoje vendo 200 panetones por mês no Natal!"
              </p>
              <Badge className="bg-primary/10 text-primary border-primary/20">
                200 panetones/mês
              </Badge>
            </Card>

            <Card className="relative p-8">
              <div className="absolute top-6 right-6 text-6xl text-primary/10 font-serif">
                "
              </div>
              <div className="flex items-start gap-4 mb-4">
                <Avatar className="w-16 h-16 flex-shrink-0">
                  <AvatarImage src={testimonial4} alt="Paula Costa" />
                  <AvatarFallback className="bg-primary/20 text-primary text-2xl font-bold">PC</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-lg text-card-foreground">
                    Paula Costa
                  </p>
                  <div className="flex text-primary">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-card-foreground/80 leading-relaxed mb-4">
                "As dicas de divulgação funcionam mesmo! Consegui clientes sem gastar
                nada com anúncios, só seguindo o passo a passo."
              </p>
              <Badge className="bg-primary/10 text-primary border-primary/20">
                Crescimento orgânico
              </Badge>
            </Card>
          </div>
        </div>
      </section>

      {/* For Whom Section */}
      <section className="py-20 md:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-6">
          <h2
            className="font-serif font-bold text-4xl md:text-5xl text-center mb-12 text-foreground"
            data-testid="text-forwho-title"
          >
            Este Guia é Para Você Se...
          </h2>

          <div className="space-y-4">
            {[
              "Você ama confeitaria mas não sabe como transformar isso em renda",
              "Quer começar um negócio próprio com baixo investimento",
              "Já faz doces mas tem dificuldade em precificar corretamente",
              "Sonha em trabalhar de casa e ter autonomia financeira",
              "Quer aproveitar a temporada de Natal para lucrar muito",
              "Busca receitas exclusivas e testadas de panetones gourmet",
              "Precisa de estratégias simples de divulgação que funcionam",
              "Quer aprender do zero, mesmo sem experiência profissional",
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-4 rounded-lg hover-elevate transition-all duration-300"
              >
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <p className="text-lg text-foreground">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-20 md:py-24 bg-primary/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
            <Shield className="w-16 h-16 text-primary" />
          </div>
          <h2 className="font-serif font-bold text-3xl md:text-4xl mb-6 text-foreground">
            Garantia de Satisfação Total
          </h2>
          <p className="text-lg leading-relaxed text-foreground/80 max-w-2xl mx-auto">
            Estamos tão confiantes na qualidade deste guia que oferecemos garantia
            incondicional. Se você não ficar completamente satisfeito, devolvemos seu
            investimento. Simples assim. Você não tem nada a perder e muito a ganhar!
          </p>
        </div>
      </section>

      {/* Final CTA Section */}
      <section id="final-cta" className="py-20 md:py-24 bg-card">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2
            className="font-serif font-bold text-4xl md:text-5xl mb-6 text-card-foreground"
            data-testid="text-final-cta-title"
          >
            Comece Sua Jornada Lucrativa Hoje
          </h2>
          <p className="text-xl text-card-foreground/80 mb-6">
            Tudo o que você precisa para começar a lucrar com panetones gourmet
          </p>
          
          <div className="flex justify-center mb-8">
            <CountdownTimer targetDate={offerEndDate} />
          </div>

          <Card className="max-w-2xl mx-auto mb-8 p-8">
            <p className="text-center text-lg text-card-foreground/80 mb-6">
              Você pode começar seu negócio doce hoje por menos do que o preço de um café!
            </p>

            <div className="mb-8">
              <p className="text-muted-foreground text-lg mb-2">De R$ 47,00 por apenas</p>
              <p className="text-6xl font-bold text-primary mb-2">R$ 19,90</p>
              <p className="text-muted-foreground">Pagamento único • Acesso imediato</p>
            </div>

            <div className="space-y-3 mb-8 text-left">
              {[
                "35 Receitas Exclusivas de Panetones Gourmet",
                "Guia Completo de Precificação Lucrativa",
                "Estratégias de Divulgação Simples e Eficazes",
                "Cronograma de Produção e Entrega",
                "Calendário Completo de Vendas Natalinas",
                "Dicas Bônus para Encantar Clientes",
                "Acesso Vitalício • Atualizações Gratuitas",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-card-foreground">{item}</span>
                </div>
              ))}
            </div>

            <Button
              size="lg"
              className="w-full text-xl font-semibold uppercase tracking-wide shadow-xl transition-all duration-300 mb-6"
              data-testid="button-final-cta"
              onClick={handlePurchaseClick}
            >
              Quero Acesso Completo Agora
              <ArrowRight className="ml-2 w-6 h-6" />
            </Button>

            <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-card-border">
              <div className="flex flex-col items-center gap-2">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={testimonial1} alt="Maria" />
                  <AvatarFallback className="bg-primary/20 text-primary text-sm font-bold">MC</AvatarFallback>
                </Avatar>
                <p className="text-xs text-center text-card-foreground/70 italic">"Vale cada centavo!"</p>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={testimonial2} alt="Ana" />
                  <AvatarFallback className="bg-primary/20 text-primary text-sm font-bold">AS</AvatarFallback>
                </Avatar>
                <p className="text-xs text-center text-card-foreground/70 italic">"Melhor investimento!"</p>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={testimonial3} alt="Roberta" />
                  <AvatarFallback className="bg-primary/20 text-primary text-sm font-bold">RS</AvatarFallback>
                </Avatar>
                <p className="text-xs text-center text-card-foreground/70 italic">"Mudou minha vida!"</p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <SiPix className="w-6 h-6" />
                <span className="text-sm">Pix</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <CreditCard className="w-6 h-6" />
                <span className="text-sm">Cartão</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Wallet className="w-6 h-6" />
                <span className="text-sm">Boleto</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <ShieldCheck className="w-4 h-4" />
              <p>Pagamento 100% seguro • Acesso imediato após confirmação</p>
            </div>
          </Card>

          <div className="flex justify-center mt-6">
            <Card className="inline-flex items-center gap-3 px-8 py-4 bg-primary/10 border-primary/30">
              <Shield className="w-8 h-8 text-primary" />
              <div className="text-left">
                <p className="font-bold text-lg text-card-foreground">Garantia de 7 Dias</p>
                <p className="text-sm text-card-foreground/70">100% do seu dinheiro de volta se não ficar satisfeito</p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-6">
          <h2
            className="font-serif font-bold text-4xl md:text-5xl text-center mb-12 text-foreground"
            data-testid="text-faq-title"
          >
            Perguntas Frequentes
          </h2>

          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="border rounded-lg px-6">
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="font-semibold">
                  Preciso de experiência prévia em confeitaria?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-foreground/80">
                Não! O guia foi desenvolvido para iniciantes. Todas as receitas são
                explicadas passo a passo, desde o básico até técnicas mais avançadas.
                Se você sabe ler e seguir instruções, consegue fazer!
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="border rounded-lg px-6">
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="font-semibold">
                  Quanto preciso investir para começar?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-foreground/80">
                Uma das grandes vantagens é que você pode começar com muito pouco!
                Muitos equipamentos você já tem em casa (forno, batedeira, formas). O
                investimento inicial em ingredientes pode ser de R$ 200 a R$ 300, e você
                já consegue fazer seus primeiros panetones para vender.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="border rounded-lg px-6">
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="font-semibold">
                  Quanto tempo leva para fazer um panetone?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-foreground/80">
                O tempo varia conforme a receita, mas em média leva de 6 a 8 horas
                (incluindo o tempo de fermentação). O guia ensina como organizar sua
                produção para otimizar o tempo e fazer vários ao mesmo tempo.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="border rounded-lg px-6">
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="font-semibold">
                  Como faço para divulgar meus panetones?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-foreground/80">
                O guia inclui estratégias simples e gratuitas de divulgação usando redes
                sociais, grupos de WhatsApp, boca a boca e parcerias locais. Você não
                precisa gastar com anúncios para começar a vender!
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="border rounded-lg px-6">
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="font-semibold">
                  Posso vender o ano todo ou só no Natal?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-foreground/80">
                Embora o Natal seja a época mais forte para panetones, você pode vender
                o ano todo! O guia ensina adaptações e estratégias para manter vendas em
                outras datas comemorativas como Páscoa, Dia das Mães, festas juninas,
                etc.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6" className="border rounded-lg px-6">
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="font-semibold">
                  Como sei se estou precificando corretamente?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-foreground/80">
                O guia traz fórmulas claras e planilhas para você calcular todos os seus
                custos (ingredientes, energia, embalagem, tempo) e definir um preço que
                garanta lucro real. Você nunca mais vai vender no prejuízo!
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-7" className="border rounded-lg px-6">
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="font-semibold">
                  E se eu não gostar do guia?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-foreground/80">
                Você tem nossa garantia incondicional de satisfação. Se por qualquer
                motivo você não ficar satisfeito, devolvemos 100% do seu investimento.
                Sem perguntas, sem burocracia.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-8" className="border rounded-lg px-6">
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="font-semibold">
                  Quando terei acesso ao conteúdo?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-foreground/80">
                Imediatamente após a confirmação do pagamento! Você receberá os dados de
                acesso por e-mail e poderá começar a estudar e aplicar as receitas na
                mesma hora.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-card border-t border-card-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-8">
            <h3 className="font-serif font-bold text-2xl mb-4 text-card-foreground">
              Panetone Gourmet Lucrativo
            </h3>
            <p className="text-card-foreground/70 mb-6">
              Transforme sua paixão em lucro
            </p>
            <div className="flex justify-center gap-4 mb-8">
              <a
                href="mailto:contato@panetonegourmet.com"
                className="text-card-foreground/70 hover:text-primary transition-colors"
              >
                contato@panetonegourmet.com
              </a>
            </div>

            <div className="max-w-2xl mx-auto mb-8">
              <Card className="p-8 bg-primary/5 border-primary/20 text-center">
                <div className="mb-6">
                  <h4 className="font-serif font-bold text-2xl md:text-3xl mb-3 text-card-foreground">
                    Não Deixe Para Depois
                  </h4>
                  <p className="text-lg text-card-foreground/80 leading-relaxed">
                    O Natal está chegando — comece hoje e colha os resultados!
                  </p>
                </div>
                <Button
                  size="lg"
                  onClick={scrollToCTA}
                  className="text-lg font-semibold uppercase tracking-wide"
                  data-testid="button-footer-cta"
                >
                  Quero Lucrar com Panetones Agora
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Card>
            </div>
          </div>

          <div className="border-t border-card-border pt-8 text-center">
            <p className="text-sm text-card-foreground/60">
              © 2025 Panetone Gourmet Lucrativo. Todos os direitos reservados.
            </p>
            <div className="flex justify-center gap-6 mt-4">
              <a
                href="#"
                className="text-sm text-card-foreground/60 hover:text-primary transition-colors"
              >
                Política de Privacidade
              </a>
              <a
                href="#"
                className="text-sm text-card-foreground/60 hover:text-primary transition-colors"
              >
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
