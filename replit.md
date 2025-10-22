# Panetone Gourmet Lucrativo - Landing Page

## Visão Geral
Landing page de vendas profissional para o guia digital "Panetone Gourmet Lucrativo" - um produto educacional completo que ensina a criar e vender panetones gourmet lucrativamente.

## Objetivos do Projeto
- Criar uma página de vendas de alta conversão
- Apresentar de forma atrativa todas as 35 receitas e benefícios do guia
- Construir confiança através de depoimentos e garantias
- Design responsivo e profissional com paleta de cores quente (dourado, marrom, vermelho)
- Otimizar para SEO e compartilhamento em redes sociais

## Estrutura da Aplicação

### Frontend (React + TypeScript + Tailwind CSS)
**Página Principal (`client/src/pages/home.tsx`):**
1. **Hero Section** - Imagem de fundo impactante com CTA principal
2. **Problem/Solution** - Apresenta o problema e a solução oferecida
3. **What's Inside** - 9 cards apresentando os capítulos do guia
4. **Benefits** - 3 benefícios principais (Baixo Investimento, Precificação, Divulgação)
5. **Recipe Gallery** - Galeria de fotos de panetones gourmet
6. **Social Proof** - 4 depoimentos de clientes com resultados
7. **For Whom** - Lista de 8 situações do público-alvo
8. **Guarantee** - Garantia de satisfação total
9. **Final CTA** - Seção de conversão com preço e lista de benefícios
10. **FAQ** - 8 perguntas frequentes em accordion
11. **Footer** - Informações de contato e links legais

### Design System
- **Tipografia:** Playfair Display (títulos) + Inter (corpo)
- **Cores:** Paleta quente inspirada em panetone (dourado/laranja para primário)
- **Componentes:** shadcn/ui (Button, Card, Badge, Accordion)
- **Imagens:** 4 imagens geradas via AI de panetones gourmet

### Funcionalidades
- Scroll suave para seção de CTA
- Hover effects em cards e imagens
- Animações sutis e transições
- Design 100% responsivo (mobile-first)
- SEO otimizado com meta tags

## Stack Tecnológico
- **Frontend:** React 18, TypeScript, Vite
- **Styling:** Tailwind CSS, shadcn/ui components
- **Icons:** Lucide React
- **Routing:** Wouter
- **Backend:** Express.js (servindo arquivos estáticos)

## Como Executar
```bash
npm run dev
```
Acessa em: http://localhost:5000

## Arquitetura de Arquivos
```
client/
├── index.html           # HTML principal com meta tags SEO
├── src/
│   ├── App.tsx         # Roteamento principal
│   ├── pages/
│   │   └── home.tsx    # Landing page completa
│   ├── components/ui/  # Componentes shadcn/ui
│   └── index.css       # Estilos globais e tema
attached_assets/
└── generated_images/   # Imagens de panetones geradas
```

## Próximos Passos Potenciais
- Integrar formulário de captura de leads
- Adicionar gateway de pagamento (Stripe/PayPal)
- Implementar contador regressivo de oferta
- Analytics e tracking de conversões
- A/B testing de CTAs
