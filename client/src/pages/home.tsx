import { useState } from "react";
import { Check, X, ChevronRight, ArrowRight, Phone, Mail, Instagram, Quote } from "lucide-react";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    business: "",
    budget: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F0]">
      {/* Hero Section */}
      <section className="relative min-h-[700px] overflow-hidden">
        {/* Background gradient */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #D4F53A 0%, #E2F77A 30%, #F0F5C0 60%, #F5F5F0 100%)'
          }}
        />
        
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="z-10">
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-[#1A2B1F] leading-tight mb-6">
                Venda mais todos os dias com anúncios online que realmente{" "}
                <span className="relative">
                  funcionam!
                  <span className="absolute -bottom-2 left-0 w-full h-1 bg-[#1A2B1F]"></span>
                </span>
              </h1>
              
              <p className="text-lg lg:text-xl text-[#1A2B1F]/80 mb-8 max-w-lg">
                Transformamos seu investimento em campanhas pagas em resultados reais,{" "}
                <span className="font-semibold">sem desperdício de dinheiro.</span>
              </p>
              
              <button 
                data-testid="button-hero-cta"
                className="inline-flex items-center gap-3 bg-[#1A2B1F] text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#2A3B2F] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                FALAR COM CONSULTOR
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            
            {/* Hero Image Placeholder */}
            <div className="relative flex justify-center lg:justify-end">
              <div 
                className="w-[350px] h-[450px] lg:w-[400px] lg:h-[500px] bg-[#1A2B1F]/10 rounded-3xl flex items-center justify-center"
                data-testid="img-hero-placeholder"
              >
                <span className="text-[#1A2B1F]/40 text-center px-8">
                  [Foto do profissional apontando]
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problems Section */}
      <section className="py-20 px-6 lg:px-8 bg-[#F5F5F0]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Column - Main Text */}
            <div>
              <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-[#1A2B1F] leading-tight mb-6">
                Já investiu muito em campanhas que{" "}
                <span className="text-[#D4F53A] bg-[#1A2B1F] px-3 py-1 inline-block">
                  não deram resultados?
                </span>
              </h2>
              
              <p className="text-lg text-[#1A2B1F]/70 mb-8">
                Se você já investiu em campanhas que não funcionaram, entenda que o problema provavelmente não é você, nem o seu negócio, e sim a estratégia por trás dos anúncios, métricas erradas.
              </p>
            </div>
            
            {/* Right Column - Checklist */}
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-[#D4F53A] flex items-center justify-center flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-[#1A2B1F]" />
                </div>
                <p className="text-lg text-[#1A2B1F]">
                  <span className="font-semibold">Dificuldades de segmentar</span> corretamente
                </p>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-[#D4F53A] flex items-center justify-center flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-[#1A2B1F]" />
                </div>
                <p className="text-lg text-[#1A2B1F]">
                  <span className="font-semibold">Leads de registro que você não atende</span>
                </p>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-[#D4F53A] flex items-center justify-center flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-[#1A2B1F]" />
                </div>
                <p className="text-lg text-[#1A2B1F]">
                  <span className="font-semibold">Pouco para baixíssimo retorno</span>
                </p>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-[#D4F53A] flex items-center justify-center flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-[#1A2B1F]" />
                </div>
                <p className="text-lg text-[#1A2B1F]">
                  <span className="font-semibold">Anunciantes que gastam e vendem</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Managing Campaigns Section */}
      <section className="py-20 px-6 lg:px-8 bg-[#F5F5F0]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Column */}
            <div>
              <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-[#1A2B1F] leading-tight mb-6">
                Gerenciar as campanhas sozinho tem sido{" "}
                <span className="text-[#D4F53A] bg-[#1A2B1F] px-3 py-1 inline-block">
                  confuso
                </span>{" "}
                e{" "}
                <span className="text-[#D4F53A] bg-[#1A2B1F] px-3 py-1 inline-block">
                  desgastante?
                </span>
              </h2>
              
              <p className="text-lg text-[#1A2B1F]/70 mb-8">
                Muitos negócios já desistiram porque acharam muito complexo usar todas as técnicas de tráfego. A situação de fazer tudo sozinho pode ser desgastante. Você quer gerenciar seu negócio ou ficar o dia inteiro tentando aprender a configurar campanhas?
              </p>
            </div>
            
            {/* Right Column - Laptop Image */}
            <div className="flex justify-center">
              <div 
                className="w-full max-w-[500px] h-[350px] bg-[#1A2B1F]/10 rounded-2xl flex items-center justify-center"
                data-testid="img-laptop-placeholder"
              >
                <span className="text-[#1A2B1F]/40 text-center px-8">
                  [Imagem do laptop com dashboard]
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Not Invest Section - Dark Background with Neon Icons */}
      <section className="py-20 px-6 lg:px-8 bg-[#0D1810] relative overflow-hidden">
        {/* Subtle grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'linear-gradient(rgba(212, 245, 58, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(212, 245, 58, 0.03) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}
        />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Column - Text */}
            <div>
              <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-white leading-tight mb-4">
                Por que não<br />
                investir em gestão<br />
                de tráfego inteligente
              </h2>
              
              <p className="text-xl text-[#D4F53A] italic mb-8">
                e ver seu negócio crescer<br />
                sem desperdiçar dinheiro?
              </p>
              
              <p className="text-base text-white/70 leading-relaxed max-w-md">
                Você não precisa mais desperdiçar dinheiro e tempo tentando adivinhar como gerenciar seus anúncios. Eu cuido de cada detalhe das suas campanhas, aplicando visão estratégica e otimizações contínuas para transformar seu investimento em leads qualificados e faturamento real.
              </p>
            </div>
            
            {/* Right Column - Icons Grid */}
            <div>
              <div className="grid grid-cols-2 gap-8">
                {/* Icon 1 - Chart with checkmark */}
                <div className="flex flex-col items-start">
                  <div className="mb-4 relative">
                    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" className="drop-shadow-[0_0_15px_rgba(212,245,58,0.5)]">
                      <rect x="4" y="20" width="8" height="28" rx="2" stroke="#D4F53A" strokeWidth="2" fill="none"/>
                      <rect x="16" y="12" width="8" height="36" rx="2" stroke="#D4F53A" strokeWidth="2" fill="none"/>
                      <rect x="28" y="4" width="8" height="44" rx="2" stroke="#D4F53A" strokeWidth="2" fill="none"/>
                      <circle cx="46" cy="10" r="8" stroke="#D4F53A" strokeWidth="2" fill="none"/>
                      <path d="M42 10L45 13L50 8" stroke="#D4F53A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <p className="text-white text-sm leading-relaxed">
                    <span className="font-semibold">Crio campanhas de alta performance</span> que atraem leads prontos para comprar.
                  </p>
                </div>
                
                {/* Icon 2 - Money chart */}
                <div className="flex flex-col items-start">
                  <div className="mb-4 relative">
                    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" className="drop-shadow-[0_0_15px_rgba(212,245,58,0.5)]">
                      <rect x="4" y="28" width="8" height="20" rx="2" stroke="#D4F53A" strokeWidth="2" fill="none"/>
                      <rect x="16" y="20" width="8" height="28" rx="2" stroke="#D4F53A" strokeWidth="2" fill="none"/>
                      <rect x="28" y="12" width="8" height="36" rx="2" stroke="#D4F53A" strokeWidth="2" fill="none"/>
                      <circle cx="46" cy="12" r="8" stroke="#D4F53A" strokeWidth="2" fill="none"/>
                      <text x="46" y="16" textAnchor="middle" fill="#D4F53A" fontSize="10" fontWeight="bold">$</text>
                    </svg>
                  </div>
                  <p className="text-white text-sm leading-relaxed">
                    <span className="font-semibold">Faço seu orçamento render mais,</span> cortando desperdícios e gerando resultados.
                  </p>
                </div>
                
                {/* Icon 3 - Handshake with dollar */}
                <div className="flex flex-col items-start">
                  <div className="mb-4 relative">
                    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" className="drop-shadow-[0_0_15px_rgba(212,245,58,0.5)]">
                      <path d="M8 28C8 28 16 20 24 24C32 28 40 20 48 28" stroke="#D4F53A" strokeWidth="2" strokeLinecap="round" fill="none"/>
                      <path d="M12 32L20 36L28 32L36 36L44 32" stroke="#D4F53A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                      <circle cx="28" cy="16" r="8" stroke="#D4F53A" strokeWidth="2" fill="none"/>
                      <text x="28" y="20" textAnchor="middle" fill="#D4F53A" fontSize="10" fontWeight="bold">$</text>
                    </svg>
                  </div>
                  <p className="text-white text-sm leading-relaxed">
                    <span className="font-semibold">Otimizo suas campanhas</span> para aumentar resultados sem perder performance.
                  </p>
                </div>
                
                {/* Icon 4 - Eye with smile */}
                <div className="flex flex-col items-start">
                  <div className="mb-4 relative">
                    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" className="drop-shadow-[0_0_15px_rgba(212,245,58,0.5)]">
                      <ellipse cx="28" cy="28" rx="24" ry="16" stroke="#D4F53A" strokeWidth="2" fill="none"/>
                      <circle cx="28" cy="28" r="10" stroke="#D4F53A" strokeWidth="2" fill="none"/>
                      <circle cx="28" cy="28" r="4" fill="#D4F53A"/>
                      <path d="M20 36C22 40 26 42 28 42C30 42 34 40 36 36" stroke="#D4F53A" strokeWidth="2" strokeLinecap="round" fill="none"/>
                    </svg>
                  </div>
                  <p className="text-white text-sm leading-relaxed">
                    <span className="font-semibold">Gerencio tudo para que você foque no que importa:</span> seu negócio.
                  </p>
                </div>
              </div>
              
              {/* CTA Button */}
              <button 
                data-testid="button-contact-dark"
                className="mt-12 px-10 py-4 border-2 border-[#D4F53A] text-[#D4F53A] font-bold text-lg rounded-lg hover:bg-[#D4F53A] hover:text-[#0D1810] transition-all duration-300 shadow-[0_0_20px_rgba(212,245,58,0.3)] hover:shadow-[0_0_30px_rgba(212,245,58,0.5)]"
              >
                ENTRAR EM CONTATO
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section Divider - Straight line with bubble around circle */}
      <div className="relative h-[80px] overflow-visible">
        {/* Top part - dark background */}
        <div className="absolute inset-x-0 top-0 h-[40px] bg-[#0D1810]"></div>
        
        {/* Bottom part - light background */}
        <div className="absolute inset-x-0 bottom-0 h-[40px] bg-[#E6EAEB]"></div>
        
        {/* Container for both SVG and button aligned together */}
        <div className="absolute inset-x-0 top-0 h-full max-w-4xl mx-auto px-6 lg:px-8">
          {/* SVG bubble - perfect semicircle around the button */}
          <svg 
            className="absolute h-full" 
            width="120"
            height="80"
            viewBox="0 0 120 80" 
            fill="none"
            style={{ left: '0', marginLeft: '-4px' }}
          >
            {/* Dark background top */}
            <rect x="0" y="0" width="120" height="40" fill="#0D1810"/>
            {/* Light background bottom */}
            <rect x="0" y="40" width="120" height="40" fill="#E6EAEB"/>
            {/* Semicircle cutout from dark into light - uniform padding around 56px circle */}
            <circle cx="60" cy="40" r="48" fill="#E6EAEB"/>
          </svg>
          
          {/* Circular button with arrow - centered in the semicircle */}
          <div className="absolute z-10" style={{ top: '12px', left: '32px' }}>
            <div className="w-14 h-14 rounded-full border-2 border-[#1A2B1F] bg-[#E6EAEB] flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path 
                  d="M10 4L10 16M10 16L5 11M10 16L15 11" 
                  stroke="#1A2B1F" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
        
        {/* Full width backgrounds for areas outside the bubble */}
        <svg 
          className="absolute inset-0 w-full h-full -z-10" 
          viewBox="0 0 1440 80" 
          preserveAspectRatio="none"
          fill="none"
        >
          <rect x="0" y="0" width="1440" height="40" fill="#0D1810"/>
          <rect x="0" y="40" width="1440" height="40" fill="#E6EAEB"/>
        </svg>
      </div>

      {/* Testimonials Section */}
      <section className="pt-12 pb-20 px-6 lg:px-8 bg-[#E6EAEB]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-4">
            <p className="text-sm text-[#1A2B1F]/60 mb-2">Como eu sempre digo:</p>
            <p className="text-lg font-semibold text-[#1A2B1F] italic">
              "Quem anuncia não fica sem cliente"
            </p>
          </div>
          
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-[#1A2B1F] text-center mb-16">
            Veja a opinião de quem<br />
            já provou isso na prática
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Testimonial 1 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#1A2B1F]/5">
              <div className="flex items-center gap-4 mb-6">
                <div 
                  className="w-16 h-16 rounded-full bg-[#D4F53A]/30 flex items-center justify-center"
                  data-testid="img-testimonial-1"
                >
                  <span className="text-[#1A2B1F]/40 text-xs">Foto</span>
                </div>
                <div>
                  <h4 className="font-bold text-[#1A2B1F]">Daniel Perini - Agência ZH6</h4>
                </div>
              </div>
              
              <Quote className="w-8 h-8 text-[#D4F53A] mb-4" />
              
              <p className="text-[#1A2B1F]/70 leading-relaxed">
                Trabalhar com a gestão de tráfego do Daniel foi um divisor de águas para minha empresa. As campanhas são sempre otimizadas, os relatórios são claros, e o retorno sobre investimento superou todas as expectativas.
              </p>
              
              <div className="mt-6 flex gap-1">
                {[1,2,3,4,5].map((star) => (
                  <span key={star} className="text-[#D4F53A] text-xl">★</span>
                ))}
              </div>
            </div>
            
            {/* Testimonial 2 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#1A2B1F]/5">
              <div className="flex items-center gap-4 mb-6">
                <div 
                  className="w-16 h-16 rounded-full bg-[#D4F53A]/30 flex items-center justify-center"
                  data-testid="img-testimonial-2"
                >
                  <span className="text-[#1A2B1F]/40 text-xs">Foto</span>
                </div>
                <div>
                  <h4 className="font-bold text-[#1A2B1F]">Jorge Santos - Jorge Design</h4>
                </div>
              </div>
              
              <Quote className="w-8 h-8 text-[#D4F53A] mb-4" />
              
              <p className="text-[#1A2B1F]/70 leading-relaxed">
                Antes de conhecer o trabalho do Daniel, eu tentava fazer tudo sozinho e gastava muito sem resultado. Agora tenho campanhas profissionais, do conceito ao resultado, e minha agenda está sempre cheia.
              </p>
              
              <div className="mt-6 flex gap-1">
                {[1,2,3,4,5].map((star) => (
                  <span key={star} className="text-[#D4F53A] text-xl">★</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Daniel Section */}
      <section className="py-20 px-6 lg:px-8 bg-[#F5F5F0]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Photo */}
            <div className="flex justify-center lg:justify-start">
              <div 
                className="w-[350px] h-[450px] lg:w-[400px] lg:h-[500px] bg-[#1A2B1F]/10 rounded-3xl flex items-center justify-center"
                data-testid="img-daniel-about"
              >
                <span className="text-[#1A2B1F]/40 text-center px-8">
                  [Foto do Daniel Ledo]
                </span>
              </div>
            </div>
            
            {/* Content */}
            <div>
              <p className="text-sm font-semibold text-[#1A2B1F]/60 mb-4 uppercase tracking-wider">
                SOBRE
              </p>
              
              <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-[#1A2B1F] mb-8">
                Quem é<br />
                <span className="text-[#D4F53A]">Daniel Ledo?</span>
              </h2>
              
              <div className="space-y-4 text-lg text-[#1A2B1F]/70">
                <p>
                  Prazer, me eu o Daniel Ledo. Tenho 27 anos, sou natural de São Paulo, especialista em tráfego pago e marketing digital. Já gerenciei mais de 2,5 milhões de reais em tráfego pago.
                </p>
                
                <p>
                  E não me restrinjo ao tráfego pago. Sou formado em Marketing e especialista em vendas. Meu objetivo é entender o seu negócio e seus clientes para criar uma estratégia assertiva.
                </p>
                
                <p>
                  Nos últimos 6 anos tenho feito daquilo que parecia impossível para muitos empresários algo simples. Por isso me chamam de especialista.
                </p>
                
                <p>
                  Hoje estou aqui para fazer o mesmo por você. Estou à sua disposição para você conhecer meu trabalho ou tirar qualquer dúvida.
                </p>
              </div>
              
              <button 
                data-testid="button-contact-about"
                className="mt-8 inline-flex items-center gap-3 bg-[#1A2B1F] text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#2A3B2F] transition-all duration-300"
              >
                ENTRAR EM CONTATO
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 lg:px-8 bg-[#F5F5F0]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-[#1A2B1F] leading-tight mb-8">
                Pronto para vender mais todos os dias com anúncios online?
              </h2>
              
              <button 
                data-testid="button-cta-main"
                className="inline-flex items-center gap-3 bg-[#D4F53A] text-[#1A2B1F] px-10 py-5 rounded-full font-bold text-xl hover:bg-[#C4E52A] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Agora é ganhar ou ganhar!
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-6">
              <p className="text-lg text-[#1A2B1F]/70">
                A partir de agora você pode ter campanhas otimizadas, segmentação precisa e resultados reais para o seu negócio.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#D4F53A] flex items-center justify-center">
                    <Check className="w-4 h-4 text-[#1A2B1F]" />
                  </div>
                  <span className="text-[#1A2B1F]">Chega de cifras misteriosas.</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#D4F53A] flex items-center justify-center">
                    <Check className="w-4 h-4 text-[#1A2B1F]" />
                  </div>
                  <span className="text-[#1A2B1F]">Chega de resultados, campanhas promissoras.</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#D4F53A] flex items-center justify-center">
                    <Check className="w-4 h-4 text-[#1A2B1F]" />
                  </div>
                  <span className="text-[#1A2B1F]">Chega de investir errado.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section - Dark Green */}
      <section className="py-20 px-6 lg:px-8 bg-[#1A2B1F]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-4">
            Preencha o formulário e ganhe uma{" "}
            <span className="text-[#D4F53A]">consultoria gratuita</span>
          </h2>
          
          <p className="text-white/70 mb-12">
            Deixe seus dados abaixo que nossa equipe vai entrar em contato para entender o seu negócio, apresentar uma proposta personalizada para os seus resultados. Não vamos enviar spam. Prometemos!
          </p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-left text-white/80 mb-2 text-sm font-medium">
                Qual o seu nome?
              </label>
              <input
                type="text"
                data-testid="input-name"
                placeholder="Digite seu nome completo"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#D4F53A] transition-colors"
              />
            </div>
            
            <div>
              <label className="block text-left text-white/80 mb-2 text-sm font-medium">
                E o seu e-mail?
              </label>
              <input
                type="email"
                data-testid="input-email"
                placeholder="exemplo@email.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#D4F53A] transition-colors"
              />
            </div>
            
            <div>
              <label className="block text-left text-white/80 mb-2 text-sm font-medium">
                E o seu WhatsApp?
              </label>
              <input
                type="tel"
                data-testid="input-phone"
                placeholder="(00) 00000-0000"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#D4F53A] transition-colors"
              />
            </div>
            
            <div>
              <label className="block text-left text-white/80 mb-2 text-sm font-medium">
                Qual o seu nicho?
              </label>
              <input
                type="text"
                data-testid="input-business"
                placeholder="Ex: E-commerce, Serviços, Educação..."
                value={formData.business}
                onChange={(e) => setFormData({...formData, business: e.target.value})}
                className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#D4F53A] transition-colors"
              />
            </div>
            
            <button
              type="submit"
              data-testid="button-submit-form"
              className="w-full bg-[#D4F53A] text-[#1A2B1F] py-5 rounded-xl font-bold text-lg hover:bg-[#C4E52A] transition-all duration-300 mt-8"
            >
              QUERO MINHA CONSULTORIA GRATUITA
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 lg:px-8 bg-[#151F18]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/60 text-sm">
            Todos os direitos reservados • Instagram: @danielledo
          </p>
          
          <div className="flex items-center gap-4">
            <a 
              href="#" 
              data-testid="link-instagram"
              className="text-white/60 hover:text-[#D4F53A] transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
