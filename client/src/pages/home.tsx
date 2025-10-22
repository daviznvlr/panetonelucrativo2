import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
} from "lucide-react";
import heroImage from "@assets/generated_images/Gourmet_panettone_hero_image_d67a1fd6.png";
import chocolateImage from "@assets/generated_images/Chocolate_panettone_closeup_43d57864.png";
import fruitImage from "@assets/generated_images/Fruit_nut_panettone_slice_7ac624ff.png";
import bakingImage from "@assets/generated_images/Woman_baking_panettones_happily_91ce2dad.png";
import { LeadForm } from "@/components/lead-form";
import { CountdownTimer } from "@/components/countdown-timer";
import { ExitIntentPopup } from "@/components/exit-intent-popup";
import { useStripeCheckout } from "@/hooks/use-stripe-checkout";

export default function Home() {
  const scrollToCTA = () => {
    document.getElementById('final-cta')?.scrollIntoView({ behavior: 'smooth' });
  };

  const { createCheckout, isLoading } = useStripeCheckout();

  const handlePurchaseClick = () => {
    createCheckout({ discount: 0 });
  };

  // Set countdown to 3 days from now
  const offerEndDate = new Date();
  offerEndDate.setDate(offerEndDate.getDate() + 3);

  return (
    <div className="min-h-screen bg-background">
      <ExitIntentPopup />
      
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

          <Button
            size="lg"
            onClick={scrollToCTA}
            className="text-lg font-semibold uppercase tracking-wide bg-primary/90 border-primary-border backdrop-blur-sm shadow-2xl transition-all duration-300"
            data-testid="button-hero-cta"
          >
            Quero Começar Agora
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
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
              <p className="text-lg leading-relaxed text-foreground font-semibold">
                Este é o seu passo a passo para fazer, vender e lucrar com panetones
                irresistíveis e construir uma renda real na confeitaria.
              </p>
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
                  O coração do guia! Receitas testadas e aprovadas de panetones
                  tradicionais, recheados, veganos e muito mais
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
            className="font-serif font-bold text-4xl md:text-5xl text-center mb-16 text-foreground"
            data-testid="text-benefits-title"
          >
            Por Que Este Guia é Diferente?
          </h2>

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
                src={heroImage}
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
                src={chocolateImage}
                alt="Panetone de Chocolate Belga"
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <p className="text-white font-semibold text-xl p-6">
                  Panetone de Chocolate Belga
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
              <img
                src={fruitImage}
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

      {/* Lead Capture Section */}
      <section className="py-20 md:py-24 bg-primary/5">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Download className="w-8 h-8 text-primary" />
              </div>
              <h2 className="font-serif font-bold text-3xl md:text-4xl mb-4 text-foreground">
                Receba 3 Receitas Bônus Grátis!
              </h2>
              <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
                Cadastre-se agora e receba gratuitamente 3 receitas exclusivas de
                panetones gourmet direto no seu email, além de dicas especiais para
                começar seu negócio lucrativo.
              </p>
              <ul className="space-y-3">
                {[
                  "Panetone de Chocolate com Ganache",
                  "Panetone Vegano de Frutas Secas",
                  "Panetone Red Velvet Premium",
                ].map((recipe, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{recipe}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Card className="p-8">
              <LeadForm 
                source="lead_magnet"
                submitButtonText="Quero as Receitas Grátis"
              />
            </Card>
          </div>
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
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-primary">MC</span>
                </div>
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
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-primary">AS</span>
                </div>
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
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-primary">JM</span>
                </div>
                <div>
                  <p className="font-semibold text-lg text-card-foreground">
                    João Mendes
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
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-primary">PC</span>
                </div>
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
            <div className="mb-8">
              <p className="text-muted-foreground text-lg mb-2">De R$ 297,00 por apenas</p>
              <p className="text-6xl font-bold text-primary mb-2">R$ 97</p>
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
              className="w-full text-xl font-semibold uppercase tracking-wide shadow-xl transition-all duration-300"
              data-testid="button-final-cta"
              onClick={handlePurchaseClick}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Processando...
                </>
              ) : (
                <>
                  Quero Acesso Completo Agora
                  <ArrowRight className="ml-2 w-6 h-6" />
                </>
              )}
            </Button>

            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mt-4">
              <ShieldCheck className="w-4 h-4" />
              <p>Pagamento 100% seguro • Acesso imediato após confirmação</p>
            </div>
          </Card>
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
            <div className="flex justify-center gap-4 mb-6">
              <a
                href="mailto:contato@panetonegourmet.com"
                className="text-card-foreground/70 hover:text-primary transition-colors"
              >
                contato@panetonegourmet.com
              </a>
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
