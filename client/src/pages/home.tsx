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
      <section className="relative min-h-[600px] lg:min-h-[700px] overflow-hidden">
        {/* Background gradient - pastel blue/green/yellow */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #C5D8E8 0%, #D0E4D8 25%, #E8EED0 50%, #E5EAC8 75%, #D8E8C8 100%)'
          }}
        />
        
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Text Content */}
            <div className="z-10">
              <h1 className="text-3xl lg:text-4xl xl:text-5xl font-extrabold text-[#1A2B1F] leading-[1.15] mb-6 italic">
                Venda mais todos<br />
                os dias com anúncios<br />
                online que realmente<br />
                funcionam
              </h1>
              
              <p className="text-base lg:text-lg text-[#1A2B1F] mb-8 max-w-sm italic">
                Transforme seu investimento<br />
                em anúncios em faturamento<br />
                real, <span className="font-bold not-italic">sem desperdício de dinheiro.</span>
              </p>
              
              <button 
                data-testid="button-hero-cta"
                className="inline-flex items-center bg-[#D4F53A] text-[#1A2B1F] px-8 py-4 font-bold text-sm tracking-wide hover:bg-[#C4E52A] transition-all duration-300"
              >
                ENTRAR EM CONTATO
              </button>
            </div>
            
            {/* Hero Image - Diamond shape with multiple borders */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative w-[280px] h-[280px] lg:w-[340px] lg:h-[340px]">
                {/* Outer decorative borders */}
                <div 
                  className="absolute inset-0 border-2 border-[#B8D4A8] rotate-45 rounded-[40px] lg:rounded-[50px]"
                  style={{ transform: 'rotate(45deg) scale(1.15)' }}
                />
                <div 
                  className="absolute inset-0 border-2 border-[#C8E4B8]/60 rotate-45 rounded-[40px] lg:rounded-[50px]"
                  style={{ transform: 'rotate(45deg) scale(1.08)' }}
                />
                
                {/* Main diamond container */}
                <div 
                  className="absolute inset-0 bg-white/80 rotate-45 rounded-[35px] lg:rounded-[45px] overflow-hidden border-4 border-[#9CC88A]"
                  style={{ transform: 'rotate(45deg)' }}
                >
                  {/* Photo placeholder - counter-rotate */}
                  <div 
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ transform: 'rotate(-45deg) scale(1.4)' }}
                    data-testid="img-hero-daniel"
                  >
                    <span className="text-[#1A2B1F]/30 text-center text-sm">
                      [Foto Daniel]
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problems Section - Green Background */}
      <section className="py-8 lg:py-10 px-6 lg:px-8 bg-[#D4F53A]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-start lg:items-center justify-center">
            {/* Left Column - Main Text */}
            <div className="flex-shrink-0">
              <h2 className="text-3xl lg:text-4xl xl:text-[40px] font-extrabold text-[#1A2B1F] leading-[1.15] mb-4">
                <span className="italic">Já investiu muito</span><br />
                <span className="italic">em campanhas</span><br />
                <span className="text-[#4A7C4E] italic">que não deram</span><br />
                <span className="text-[#4A7C4E] italic">resultados?</span>
              </h2>
              
              <p className="text-sm lg:text-base text-[#1A2B1F] leading-relaxed max-w-[280px]">
                Se você já investiu em campanhas online e não viu retorno, sabe como isso é frustrante. Muitos negócios{" "}
                <span className="underline decoration-[#1A2B1F] underline-offset-2">enfrentam os mesmos desafios...</span>
              </p>
            </div>
            
            {/* Right Column - Card with bullet points */}
            <div className="bg-[#D5E3E5] rounded-lg p-5 lg:p-6 lg:max-w-[400px]">
              <ul className="space-y-2 text-[#1A2B1F] text-sm">
                <li className="flex items-start gap-2">
                  <span className="font-bold mt-0.5">•</span>
                  <span>Chegada de pessoas curiosas <span className="font-semibold">que nunca fecham.</span></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold mt-0.5">•</span>
                  <span><span className="font-semibold">Leads de regiões que você não atende.</span></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold mt-0.5">•</span>
                  <span><span className="font-semibold">Pessoas que buscam por soluções que você não oferece.</span></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold mt-0.5">•</span>
                  <span><span className="font-semibold">Fornecedores que gastam a verba do seu anúncio para te prospectar.</span></span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Managing Campaigns Section */}
      <section className="py-16 lg:py-20 px-6 lg:px-8 bg-[#E6EAEB]">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Left Column - Text */}
            <div>
              <h2 className="text-3xl lg:text-4xl xl:text-[42px] font-extrabold text-[#1A2B1F] leading-tight mb-6">
                Gerenciar as<br />
                campanhas sozinho<br />
                <span className="text-[#4A7C4E]">têm sido confuso</span><br />
                <span className="text-[#4A7C4E]">e desgastante?</span>
              </h2>
              
              <p className="text-base lg:text-lg text-[#1A2B1F] leading-relaxed mb-4">
                Muitos negócios já descobriram que apenas{" "}
                <span className="underline decoration-[#1A2B1F] underline-offset-2">investir em anúncios não é suficiente.</span>
              </p>
              
              <p className="text-base lg:text-lg text-[#1A2B1F] leading-relaxed">
                Sem experiência e estratégia, tentar gerenciar suas próprias campanhas pode acabar custando tempo, dinheiro e{" "}
                <span className="underline decoration-[#1A2B1F] underline-offset-2">oportunidades de vendas.</span>
              </p>
            </div>
            
            {/* Right Column - Laptop with Card overlay */}
            <div className="relative">
              {/* Green card with bullet points - wider, shorter */}
              <div className="bg-[#D4F53A]/30 border border-[#4A7C4E]/30 rounded-xl p-4 lg:p-6 mb-4 lg:absolute lg:left-0 lg:top-0 lg:w-[320px] lg:z-10">
                <ul className="space-y-2 text-[#1A2B1F] text-sm">
                  <li className="flex items-start gap-2">
                    <span className="font-bold mt-0.5">•</span>
                    <span>Perde muito tempo tentando decifrar configurações complexas.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold mt-0.5">•</span>
                    <span>Fica confuso ao analisar as métricas das plataformas.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold mt-0.5">•</span>
                    <span>Não sabe muito bem como otimizar as campanhas.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold mt-0.5">•</span>
                    <span>Acaba perdendo performance ao fazer alterações nas campanhas.</span>
                  </li>
                </ul>
              </div>
              
              {/* Laptop placeholder */}
              <div 
                className="lg:ml-auto lg:w-[400px] h-[280px] lg:h-[320px] bg-[#4A7C4E] rounded-lg flex items-center justify-center lg:mt-8"
                data-testid="img-laptop-placeholder"
              >
                <span className="text-white/60 text-center px-8">
                  [Imagem do laptop]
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

      {/* Section Divider - Straight line with small bubble around circle */}
      <div className="relative h-[100px] overflow-visible">
        {/* Top part - dark background */}
        <div className="absolute inset-x-0 top-0 h-[50px] bg-[#0D1810]"></div>
        
        {/* Bottom part - light background */}
        <div className="absolute inset-x-0 bottom-0 h-[50px] bg-[#E6EAEB]"></div>
        
        {/* SVG divider - Desktop version */}
        <svg 
          className="absolute inset-0 w-full h-full hidden md:block" 
          viewBox="0 0 1440 100" 
          preserveAspectRatio="none"
          fill="none"
        >
          <rect x="0" y="0" width="1440" height="50" fill="#0D1810"/>
          <path 
            d="M0 100 L0 50 L200 50 Q230 50 240 35 Q260 5 300 5 Q340 5 360 35 Q370 50 400 50 L1440 50 L1440 100 Z" 
            fill="#E6EAEB"
          />
        </svg>
        
        {/* SVG divider - Mobile version with proportional bump */}
        <svg 
          className="absolute inset-0 w-full h-full md:hidden" 
          viewBox="0 0 400 100" 
          preserveAspectRatio="none"
          fill="none"
        >
          <rect x="0" y="0" width="400" height="50" fill="#0D1810"/>
          <path 
            d="M0 100 L0 50 L40 50 Q52 50 58 40 Q68 18 90 18 Q112 18 122 40 Q128 50 140 50 L400 50 L400 100 Z" 
            fill="#E6EAEB"
          />
        </svg>
        
        {/* Circular button with arrow - aligned left */}
        <div className="absolute left-[22.5%] md:left-[20.8%] top-[25px] -translate-x-1/2 z-10">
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

      {/* Testimonials Section */}
      <section className="pt-12 pb-20 px-6 lg:px-8 bg-[#E6EAEB]">
        <div className="max-w-4xl mx-auto">
          <div className="text-left mb-12">
            <p className="text-lg lg:text-xl text-[#1A2B1F] mb-1 italic">
              Como eu sempre digo:
            </p>
            <p className="text-xl lg:text-2xl text-[#1A2B1F] italic mb-6">
              "Quem anuncia não fica sem cliente"
            </p>
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-extrabold text-[#1A2B1F] leading-tight">
              Veja a opinião de quem<br />
              já provou isso na prática
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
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
      <section className="py-16 lg:py-20 px-6 lg:px-8 bg-[#E6EAEB]">
        <div className="max-w-6xl mx-auto">
          {/* Title */}
          <div className="mb-8 lg:mb-12">
            <p className="text-2xl lg:text-3xl text-[#1A2B1F] italic mb-2">
              Quem é
            </p>
            <h2 className="text-5xl lg:text-6xl xl:text-7xl font-extrabold text-[#1A2B1F] tracking-tight">
              Daniel Ledo?
            </h2>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Left - Text Content */}
            <div className="space-y-6 text-[#1A2B1F]">
              <p className="text-base lg:text-lg leading-relaxed">
                <span className="font-semibold">Prazer, eu sou o Daniel Ledo. Tenho 27 anos, sou de São Paulo e trabalho como gestor de tráfego especializado em Google Ads e Meta Ads.</span> Ao longo da minha trajetória já investi mais de 10 milhões de reais em tráfego pago.
              </p>
              
              <p className="text-base lg:text-lg leading-relaxed">
                Entrei no mundo do tráfego pago quando percebi que poderia transformar a realidade de negócios através da minha profissão.
              </p>
              
              <p className="text-base lg:text-lg leading-relaxed">
                Nos últimos 5 anos tenho feito exatamente isso, ajudando empreendedores a gerar leads qualificados, aumentar faturamento e usar cada real do jeito certo.
              </p>
              
              <p className="text-base lg:text-lg leading-relaxed">
                No meu método de trabalho priorizo ética, transparência e excelência. Meu objetivo é que você se sinta seguro, saiba onde seu dinheiro está indo e tenha resultados consistentes, com campanhas planejadas para crescer e manter seu ROI sempre no positivo.
              </p>
            </div>
            
            {/* Right - Photo and Button */}
            <div className="flex flex-col items-center lg:items-end">
              <div 
                className="w-full max-w-[380px] h-[400px] lg:h-[450px] bg-[#D4F53A] rounded-sm flex items-end justify-center overflow-hidden"
                data-testid="img-daniel-about"
              >
                <span className="text-[#1A2B1F]/40 text-center px-8 mb-20">
                  [Foto do Daniel Ledo]
                </span>
              </div>
              
              <button 
                data-testid="button-contact-about"
                className="mt-6 w-full max-w-[380px] bg-[#D4F53A] border-2 border-[#1A2B1F] text-[#1A2B1F] py-4 font-bold text-base tracking-wide hover:bg-[#C4E52A] transition-all duration-300"
              >
                ENTRAR EM CONTATO
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-20 px-6 lg:px-8 bg-[#E6EAEB]">
        <div className="max-w-6xl mx-auto">
          {/* Top row - Title and description */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 mb-8">
            <div>
              <h2 className="text-3xl lg:text-4xl xl:text-[42px] font-extrabold text-[#1A2B1F] leading-tight">
                Pronto para vender<br />
                mais todos os dias<br />
                com anúncios online?
              </h2>
            </div>
            
            <div className="flex items-center">
              <p className="text-base lg:text-lg text-[#1A2B1F]/80 italic leading-relaxed">
                A partir de agora você pode ter campanhas otimizadas, leads qualificados, mais vendas e tranquilidade, cada real investido direcionado para onde traz retorno, sem desperdício.
              </p>
            </div>
          </div>
          
          {/* Bottom row - Dark CTA card */}
          <div className="bg-[#1A2B1F] rounded-2xl lg:rounded-3xl p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              <div>
                <h3 className="text-3xl lg:text-4xl xl:text-5xl font-extrabold text-[#D4F53A] leading-tight">
                  Agora é ganhar<br />
                  <span className="italic">ou ganhar!</span>
                </h3>
              </div>
              
              <div>
                <p className="text-white/90 text-base lg:text-lg leading-relaxed">
                  Chega de cliques irrelevantes, tempo perdido tentando aprender sozinho, campanhas sem estratégia e resultados incertos.
                </p>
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
