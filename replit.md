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

## Features Implementadas

### 1. Formulário de Captura de Leads
- **Schema de Leads:** Tabela PostgreSQL com campos: email, name, phone, source, createdAt
- **API Endpoint:** `POST /api/leads` - salva leads no banco de dados
- **Frontend:** Componente `LeadForm` reutilizável com validação
- **Seção na Landing Page:** "Receba 3 Receitas Bônus Grátis" - lead magnet estratégico
- **Validação:** Zod schema com validação de email

### 2. Contador Regressivo de Oferta
- **Componente:** `CountdownTimer` - mostra tempo restante da oferta
- **Localização:** Seção de CTA final
- **Configuração:** Atualmente configurado para 3 dias a partir da visita
- **Recursos:** Atualização em tempo real, formatação de dias/horas/minutos/segundos

### 3. Pop-up de Saída (Exit Intent)
- **Componente:** `ExitIntentPopup` - detecta quando usuário tenta sair
- **Funcionalidade:** Aparece quando mouse sai pelo topo da página
- **Oferta Especial:** Desconto de 30% (R$ 97 → R$ 67)
- **Captura de Lead:** Formulário integrado para receber código de desconto
- **Controle:** Mostra apenas uma vez por sessão (sessionStorage)

### 4. Integração Stripe Checkout
- **API Endpoint:** `POST /api/create-checkout-session` - cria sessão de checkout
- **Modo:** Stripe Checkout hospedado (hosted checkout page)
- **Configuração de Preço:** R$ 97 (configurável no código)
- **Moeda:** BRL (Real Brasileiro)
- **Redirecionamento:** Success URL e Cancel URL configurados

#### Como Configurar Stripe

Para ativar os pagamentos via Stripe, você precisa adicionar a seguinte variável de ambiente:

1. **STRIPE_SECRET_KEY:** Chave secreta do Stripe
   - Acesse: https://dashboard.stripe.com/apikeys
   - Copie sua "Secret key" (começa com `sk_`)
   - **IMPORTANTE:** Esta chave deve ser mantida em segredo
   
2. **Modo de Teste vs Produção:**
   - Use chaves de teste (`sk_test_...`) durante desenvolvimento
   - Use chaves de produção (`sk_live_...`) apenas quando publicar

**Status Atual:** A integração está implementada e funcionará assim que as chaves forem adicionadas às variáveis de ambiente.

## Banco de Dados

### Tabelas
- **leads:** Armazena leads capturados (email, nome, telefone, origem)

### Como Acessar
```bash
# Ver todas as leads capturadas
# Acesse: http://localhost:5000/api/leads (endpoint GET)
```

## Próximos Passos Potenciais
- Criar página de sucesso pós-compra
- Implementar envio automático de emails (confirmação de lead, entrega do produto)
- Analytics e tracking de conversões
- A/B testing de CTAs
- Dashboard admin para visualizar leads e vendas
