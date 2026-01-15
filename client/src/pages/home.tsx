import { useState } from "react";
import { Check, X, ChevronRight, ArrowRight, Phone, Mail, Instagram, Quote } from "lucide-react";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    business: "",
    traffic: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    if (numbers.length <= 2) return numbers;
    if (numbers.length <= 7) return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
    if (numbers.length <= 11) return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7)}`;
    return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`;
  };

  const handleNameChange = (value: string) => {
    const filtered = value.replace(/[^a-zA-ZÀ-ÿ\s]/g, "");
    setFormData({ ...formData, name: filtered });
  };

  const handleEmailChange = (value: string) => {
    setFormData({ ...formData, email: value.toLowerCase() });
  };

  const handlePhoneChange = (value: string) => {
    const formatted = formatPhone(value);
    setFormData({ ...formData, phone: formatted });
  };

  const isEmailValid = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, nextFieldId: string | null) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (nextFieldId) {
        const nextField = document.getElementById(nextFieldId);
        if (nextField) nextField.focus();
      } else {
        const form = e.currentTarget.form;
        if (form) form.requestSubmit();
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.business || !formData.traffic) {
      setSubmitMessage("Por favor, preencha todos os campos.");
      return;
    }
    if (!isEmailValid(formData.email)) {
      setSubmitMessage("Por favor, insira um email válido.");
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage("");

    const controller = new AbortController();
    // Em produção, o backend pode levar mais tempo (ex.: tentativa SMTP + fallback).
    const timeoutId = setTimeout(() => controller.abort(), 25000);

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
        signal: controller.signal,
      });

      const data = await response.json().catch(() => undefined);

      if (response.ok && data?.success) {
        setSubmitMessage("Formulário enviado com sucesso! Entraremos em contato em breve.");
        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          business: "",
          traffic: ""
        });
      } else {
        setSubmitMessage(
          data?.message || "Erro ao enviar formulário. Tente novamente.",
        );
      }
    } catch (error) {
      if ((error as DOMException)?.name === "AbortError") {
        setSubmitMessage("Tempo esgotado ao enviar. Tente novamente em instantes.");
      } else {
        setSubmitMessage("Erro ao enviar formulário. Verifique sua conexão e tente novamente.");
      }
    } finally {
      clearTimeout(timeoutId);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F0]">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background gradient - pastel blue/green/yellow */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #C5D8E8 0%, #D0E4D8 25%, #E8EED0 50%, #E5EAC8 75%, #D8E8C8 100%)'
          }}
        />
        
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 xl:px-12 py-12 lg:py-16 xl:py-20">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-8">
            {/* Text Content */}
            <div className="z-10 text-center lg:text-left flex-shrink-0 lg:pl-0">
              <h1 className="text-3xl lg:text-4xl xl:text-5xl font-extrabold text-[#051412] leading-[1.12] mb-5 lg:mb-6 italic">
                Venda mais todos<br />
                os dias com anúncios<br />
                online que realmente<br />
                funcionam
              </h1>
              
              <p className="text-base lg:text-lg text-[#051412] mb-6 lg:mb-8 max-w-sm mx-auto lg:mx-0 italic leading-relaxed">
                Transforme seu investimento<br />
                em anúncios em faturamento<br />
                real, <span className="font-bold not-italic underline decoration-[#051412] underline-offset-4">sem desperdício de dinheiro.</span>
              </p>
              
              <div className="text-center lg:text-left">
                <a 
                  href="#formulario"
                  data-testid="button-hero-cta"
                  className="inline-block bg-[#D4F53A] text-[#051412] px-8 py-4 font-bold text-sm tracking-wide hover:bg-[#C4E52A] transition-all duration-300"
                >
                  ENTRAR EM CONTATO
                </a>
              </div>
            </div>
            
            {/* Hero Image - Diamond with photo */}
            <div className="relative flex justify-center lg:justify-start items-center">
              <img 
                src="/daniel_hero.png" 
                alt="Daniel Ledo" 
                className="w-[300px] h-[300px] lg:w-[420px] lg:h-[420px] xl:w-[500px] xl:h-[500px] object-contain"
                data-testid="img-hero-daniel"
              />
            </div>
          </div>
        </div>
      </section>
      {/* Problems Section - Green Background */}
      <section className="py-10 lg:py-14 px-6 lg:px-16 xl:px-20 bg-[#d3f76d]">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left Column - Main Text */}
            <div className="flex-shrink-0">
              <h2 className="text-3xl lg:text-4xl xl:text-[40px] font-extrabold text-[#051412] leading-[1.12] mb-5">
                <span className="italic font-semibold">Já investiu muito</span><br />
                <span className="italic font-semibold">em campanhas</span><br />
                <span className="italic text-[#051412]">que não deram</span><br />
                <span className="italic text-[#051412]">resultados?</span>
              </h2>
              
              <p className="text-sm lg:text-base text-[#051412] leading-relaxed max-w-[300px] mx-auto lg:mx-0">
                Se você já investiu em campanhas online e não viu retorno, sabe como isso é frustrante. Muitos negócios{" "}
                <span className="underline decoration-[#051412] underline-offset-2">enfrentam os mesmos desafios...</span>
              </p>
            </div>
            
            {/* Right Column - Card with bullet points */}
            <div className="rounded-2xl p-6 lg:p-8 lg:max-w-[420px] bg-[#dfeaeb] lg:ml-auto">
              <ul className="space-y-3 text-[#051412] text-sm lg:text-base">
                <li className="flex items-start gap-3">
                  <span className="font-bold mt-0.5 text-[#051412]">•</span>
                  <span className="font-semibold leading-relaxed">Chegada de pessoas curiosas que nunca fecham.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold mt-0.5 text-[#051412]">•</span>
                  <span className="font-semibold leading-relaxed">Leads de regiões que você não atende.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold mt-0.5 text-[#051412]">•</span>
                  <span className="font-semibold leading-relaxed">Pessoas que buscam por soluções que você não oferece.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold mt-0.5 text-[#051412]">•</span>
                  <span className="font-semibold leading-relaxed">Fornecedores que gastam a verba do seu anúncio para te prospectar.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      {/* Managing Campaigns Section */}
      <section className="py-14 lg:py-20 px-6 lg:px-16 xl:px-20 bg-[#dfeaeb]">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            {/* Left Column - Text */}
            <div>
              <h2 className="text-3xl lg:text-4xl xl:text-[42px] font-extrabold text-[#051412] leading-[1.1] mb-6 lg:mb-8">
                Gerenciar as<br />
                campanhas sozinho<br />
                <span className="text-[#051412] font-semibold">têm sido confuso</span><br />
                <span className="text-[#051412] font-semibold">e desgastante?</span>
              </h2>
              
              <div className="space-y-4">
                <p className="text-base lg:text-lg text-[#051412] leading-relaxed">
                  Muitos negócios já descobriram que apenas{" "}
                  <span className="underline decoration-[#051412] underline-offset-2">investir em anúncios não é suficiente.</span>
                </p>
                
                <p className="text-base lg:text-lg text-[#051412] leading-relaxed">
                  Sem experiência e estratégia, tentar gerenciar suas próprias campanhas pode acabar custando tempo, dinheiro e{" "}
                  <span className="underline decoration-[#051412] underline-offset-2">oportunidades de vendas.</span>
                </p>
              </div>
            </div>
            
            {/* Right Column - Laptop with Card overlay */}
            <div className="relative w-full max-w-[550px] lg:ml-auto">
              {/* Desktop Image */}
              <img 
                src="/laptop_section.png" 
                alt="Laptop com gráficos" 
                className="hidden lg:block w-full h-auto"
                data-testid="img-laptop-desktop"
              />
              {/* Mobile Image */}
              <img 
                src="/laptop_section_mobile.png" 
                alt="Laptop com gráficos" 
                className="lg:hidden w-full h-auto"
                data-testid="img-laptop-mobile"
              />
              {/* Text overlay - Desktop positioning */}
              <div className="hidden lg:flex absolute top-[6.5%] left-[4%] w-[52%] h-[58%] p-6 items-start">
                <ul className="space-y-2 text-[#051412] text-sm lg:text-base">
                  <li className="flex items-start gap-2">
                    <span className="font-bold mt-0.5">•</span>
                    <span className="font-semibold leading-relaxed">Perde muito tempo tentando decifrar configurações complexas.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold mt-0.5">•</span>
                    <span className="font-semibold leading-relaxed">Fica confuso ao analisar as métricas das plataformas.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold mt-0.5">•</span>
                    <span className="font-semibold leading-relaxed">Não sabe muito bem como otimizar as campanhas.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold mt-0.5">•</span>
                    <span className="font-semibold leading-relaxed">Acaba perdendo performance ao fazer alterações nas campanhas.</span>
                  </li>
                </ul>
              </div>
              {/* Text overlay - Mobile positioning */}
              <div className="lg:hidden absolute top-[1.5%] left-[6%] w-[88%] h-[42%] p-4 flex items-start">
                <ul className="space-y-2 text-[#051412] text-sm">
                  <li className="flex items-start gap-2">
                    <span className="font-bold mt-0.5">•</span>
                    <span className="font-semibold leading-relaxed">Perde muito tempo tentando decifrar configurações complexas.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold mt-0.5">•</span>
                    <span className="font-semibold leading-relaxed">Fica confuso ao analisar as métricas das plataformas.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold mt-0.5">•</span>
                    <span className="font-semibold leading-relaxed">Não sabe muito bem como otimizar as campanhas.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold mt-0.5">•</span>
                    <span className="font-semibold leading-relaxed">Acaba perdendo performance ao fazer alterações nas campanhas.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Why Not Invest Section - Dark Background with Neon Icons */}
      <section className="py-16 lg:py-20 px-6 lg:px-16 xl:px-20 bg-[#051412] relative overflow-hidden">
        {/* Subtle grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'linear-gradient(rgba(212, 245, 58, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(212, 245, 58, 0.05) 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }}
        />
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left Column - Text */}
            <div>
              <h2 className="text-3xl lg:text-4xl xl:text-[42px] font-extrabold leading-[1.1] mb-3 italic text-[#d4f53a]">
                Por que não<br />
                investir em gestão<br />
                de tráfego inteligente
              </h2>
              
              <p className="text-lg lg:text-xl text-[#D4F53A] italic mb-6">
                e ver seu negócio crescer<br />
                sem desperdiçar dinheiro?
              </p>
              
              <p className="text-sm lg:text-base leading-relaxed max-w-[380px] mx-auto lg:mx-0 text-[#ffffff]">
                Você não precisa mais desperdiçar dinheiro e tempo tentando adivinhar como gerenciar seus anúncios. Eu cuido de cada detalhe das suas campanhas, aplicando visão estratégica e otimizações contínuas para transformar seu investimento em leads qualificados e faturamento real.
              </p>
            </div>
            
            {/* Right Column - Icons Grid */}
            <div>
              <div className="grid grid-cols-2 gap-x-8 gap-y-10">
                {/* Icon 1 - Handshake */}
                <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                  <div className="mb-3">
                    <img 
                      src="/icon_campanhas.png" 
                      alt="Campanhas de alta performance" 
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                  <p className="text-white text-sm leading-relaxed font-semibold">
                    <span className="font-semibold">Crio campanhas de alta performance</span> que atraem leads prontos para comprar.
                  </p>
                </div>
                
                {/* Icon 2 - Money chart */}
                <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                  <div className="mb-3">
                    <img 
                      src="/icon_orcamento.png" 
                      alt="Orçamento" 
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                  <p className="text-white text-sm leading-relaxed font-semibold">
                    <span className="font-bold">Faço seu orçamento render mais,</span> cortando desperdícios e gerando resultados.
                  </p>
                </div>
                
                {/* Icon 3 - Optimize campaigns */}
                <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                  <div className="mb-3">
                    <img 
                      src="/icon_otimizo.png" 
                      alt="Otimizo campanhas" 
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                  <p className="text-white text-sm leading-relaxed font-semibold">
                    <span className="font-bold">Otimizo suas campanhas</span> para aumentar resultados sem perder performance.
                  </p>
                </div>
                
                {/* Icon 4 - Vision/Eye */}
                <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                  <div className="mb-3">
                    <img 
                      src="/icon_gerencio.png" 
                      alt="Gerencio tudo" 
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                  <p className="text-white text-sm leading-relaxed font-semibold">
                    <span className="font-bold">Gerencio tudo para que você foque no que importa:</span> seu negócio.
                  </p>
                </div>
              </div>
              
              {/* CTA Button */}
              <a 
                href="#formulario"
                data-testid="button-contact-dark"
                className="block w-full lg:inline-block lg:w-auto mt-10 px-6 lg:px-12 py-3 lg:py-4 border-2 border-[#D4F53A] text-[#D4F53A] font-bold text-sm lg:text-base tracking-wide hover:bg-[#D4F53A] hover:text-[#051412] transition-all duration-300 shadow-[0_0_25px_rgba(212,245,58,0.4)] hover:shadow-[0_0_35px_rgba(212,245,58,0.6)] text-center"
              >
                ENTRAR EM CONTATO
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* Section Divider - Curve with circle */}
      <div className="relative">
        {/* Top half - dark background */}
        <div className="h-[40px] lg:h-[50px] bg-[#051412]"></div>
        {/* Bottom half - light background */}
        <div className="h-[40px] lg:h-[50px] bg-[#dfeaeb]"></div>
        {/* Image aligned left on desktop */}
        <div className="absolute inset-0 flex items-center justify-center lg:justify-start lg:px-16 xl:px-20">
          <div className="lg:max-w-6xl lg:w-full lg:mx-auto">
            <img 
              src="/divider_curve.png" 
              alt="Divider" 
              className="h-[80px] lg:h-[100px] object-contain"
            />
          </div>
        </div>
      </div>
      {/* Testimonials Section */}
      <section className="pt-10 lg:pt-14 pb-16 lg:pb-20 px-6 lg:px-16 xl:px-20 bg-[#dfeaeb]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center lg:text-left mb-10 lg:mb-12">
            <p className="text-base lg:text-lg text-[#051412] mb-0 italic">
              Como eu sempre digo:
            </p>
            <p className="text-lg lg:text-xl text-[#051412] italic underline decoration-[#051412] underline-offset-4 mb-4">
              "Quem anuncia não fica sem cliente"
            </p>
            <h2 className="text-3xl lg:text-4xl xl:text-[42px] font-extrabold text-[#051412] leading-[1.1]">
              Veja a opinião de quem<br />
              já provou isso na prática
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 md:gap-8 lg:gap-12">
            {/* Testimonial 1 */}
            <div className="text-center lg:text-left">
              {/* Video Placeholder - 9:16 aspect ratio */}
              <div 
                className="w-full aspect-[9/16] max-w-[280px] mx-auto lg:mx-0 bg-[#5a6565] mb-6 overflow-hidden"
                data-testid="video-testimonial-1"
              >
                <iframe 
                  src="https://player.vimeo.com/video/1153191230?badge=0&autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0" 
                  width="100%" 
                  height="100%" 
                  frameBorder="0" 
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" 
                  referrerPolicy="strict-origin-when-cross-origin" 
                  title="Depoimento Daniel Penisi"
                  className="w-full h-full"
                />
              </div>
              
              <h4 className="font-bold text-[#051412] text-base lg:text-lg mb-6 md:mb-3">
                Daniel Penisi - Agência ZH8
              </h4>
              
              <p className="text-[#051412] leading-relaxed text-sm lg:text-base max-w-[320px] mx-auto lg:mx-0 mb-8 md:mb-0">
                A Agência ZH8 é uma agência 360° que oferece soluções completas em publicidade, com foco principal na criação e montagem de estandes para feiras e eventos, ajudando marcas a se destacarem e atraírem mais clientes.
              </p>
            </div>
            
            {/* Testimonial 2 */}
            <div className="text-center lg:text-left">
              {/* Video Placeholder - 9:16 aspect ratio */}
              <div 
                className="w-full aspect-[9/16] max-w-[280px] mx-auto lg:mx-0 bg-[#5a6565] mb-6 overflow-hidden"
                data-testid="video-testimonial-2"
              >
                <iframe 
                  src="https://player.vimeo.com/video/1153191213?badge=0&autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0" 
                  width="100%" 
                  height="100%" 
                  frameBorder="0" 
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" 
                  referrerPolicy="strict-origin-when-cross-origin" 
                  title="Depoimento Jorge Santos"
                  className="w-full h-full"
                />
              </div>
              
              <h4 className="font-bold text-[#051412] text-base lg:text-lg mb-3">
                Jorge Santos - Jorge Design
              </h4>
              
              <p className="text-[#051412] leading-relaxed text-sm lg:text-base max-w-[320px] mx-auto lg:mx-0">
                Jorge assina identidades visuais para eventos presenciais, do conceito ao key visual, sinalização e materiais, tudo alinhado para sua marca se destacar no dia e permanecer na memória.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* About Daniel Section */}
      <section className="py-12 lg:py-16 px-6 lg:px-16 xl:px-20 bg-[#dfeaeb]">
        <div className="max-w-6xl mx-auto">
          {/* Title */}
          <div className="mb-10 lg:mb-14">
            <p className="text-xl lg:text-2xl text-[#051412] italic mb-1">
              Quem é
            </p>
            <h2 
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[120px] font-extrabold text-[#051412] tracking-tighter leading-[0.95] daniel-heading"
              style={{ fontFamily: 'Degular, Plus Jakarta Sans, Inter, sans-serif' }}
            >
              Daniel Ledo?
            </h2>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            {/* Left - Text Content */}
            <div className="space-y-5 text-[#051412]">
              <p className="text-base lg:text-lg leading-relaxed">
                <span className="font-semibold">
                  Prazer, eu sou o Daniel Ledo. Tenho 27 anos, sou de São Paulo e trabalho como gestor de tráfego especializado em Google Ads e Meta Ads.
                </span>{" "}
                <span className="font-semibold">
                  Ao longo da minha trajetória já investi mais de 10 milhões de reais em tráfego pago.
                </span>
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
                className="w-full max-w-[360px] h-[380px] lg:h-[420px] rounded-sm flex items-end justify-center overflow-hidden"
                data-testid="img-daniel-about"
              >
                <img 
                  src="/daniel_about.png" 
                  alt="Daniel Ledo" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
              
              <a 
                href="#formulario"
                data-testid="button-contact-about"
                className="block mt-5 w-full max-w-[360px] bg-[#D4F53A] border-2 border-[#051412] text-[#051412] py-4 font-bold text-base tracking-wide hover:bg-[#C4E52A] transition-all duration-300 text-center"
              >
                ENTRAR EM CONTATO
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-12 lg:py-16 px-6 lg:px-16 xl:px-20 bg-[#dfeaeb]">
        <div className="max-w-6xl mx-auto">
          {/* Top row - Title and description */}
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 mb-6 lg:mb-8">
            <div>
              <h2 className="text-3xl lg:text-4xl xl:text-[42px] font-extrabold text-[#051412] leading-[1.1]">
                Pronto para vender<br />
                mais todos os dias<br />
                com anúncios online?
              </h2>
            </div>
            
            <div className="flex items-center">
              <p className="text-base lg:text-lg text-[#051412]/80 italic leading-relaxed font-semibold">
                A partir de agora você pode ter campanhas otimizadas, leads qualificados, mais vendas e tranquilidade, cada real investido direcionado para onde traz retorno, sem desperdício.
              </p>
            </div>
          </div>
          
          {/* Bottom row - Dark CTA card */}
          <div className="rounded-2xl lg:rounded-3xl p-6 lg:p-10 bg-[#051412]">
            <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-center">
              <div>
                <h3 className="text-2xl lg:text-3xl xl:text-4xl font-extrabold text-[#D4F53A] leading-[1.1]">
                  Agora é ganhar<br />
                  <span className="italic">ou ganhar!</span>
                </h3>
              </div>
              
              <div>
                <p className="text-white/90 text-sm lg:text-base leading-relaxed">
                  Chega de cliques irrelevantes, tempo perdido tentando aprender sozinho, campanhas sem estratégia e resultados incertos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Social Media Icons - Divider between sections */}
      <div className="relative">
        {/* Top half - light background */}
        <div className="h-[60px] lg:h-[80px] bg-[#dfeaeb]"></div>
        {/* Bottom half - dark background */}
        <div className="h-[60px] lg:h-[80px] bg-[#051412]"></div>
        {/* Image centered on the line */}
        <div className="absolute inset-0 flex items-center justify-center">
          <img 
            src="/redes_sociais.png" 
            alt="Google Ads, Meta, Facebook, Instagram" 
            className="w-[160px] lg:w-[220px] object-contain"
          />
        </div>
      </div>
      {/* Form Section - Dark Green */}
      <section id="formulario" className="py-16 lg:py-24 px-6 lg:px-16 xl:px-20 bg-[#051412]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl lg:text-3xl xl:text-4xl font-extrabold text-[#D4F53A] leading-tight mb-4">
            Preencha o formulário e ganhe<br />
            uma consultoria gratuita
          </h2>
          
          <p className="text-white/70 text-sm lg:text-base mb-10 max-w-xl mx-auto">
            Vou analisar seu site e campanhas por dentro, sem cobrar nada, e mostrar exatamente o que pode ser ajustado para melhorar seus resultados. Não deixe essa chance passar!
          </p>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              id="field-name"
              data-testid="input-name"
              placeholder="Nome"
              value={formData.name}
              onChange={(e) => handleNameChange(e.target.value)}
              onKeyDown={(e) => handleKeyDown(e, "field-email")}
              required
              className="w-full px-5 py-4 bg-transparent border border-[#D4F53A]/40 text-white placeholder-white/50 focus:outline-none focus:border-[#D4F53A] transition-colors text-sm"
            />
            
            <input
              type="email"
              id="field-email"
              data-testid="input-email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => handleEmailChange(e.target.value)}
              onKeyDown={(e) => handleKeyDown(e, "field-phone")}
              required
              className="w-full px-5 py-4 bg-transparent border border-[#D4F53A]/40 text-white placeholder-white/50 focus:outline-none focus:border-[#D4F53A] transition-colors text-sm"
            />
            
            <input
              type="tel"
              id="field-phone"
              data-testid="input-phone"
              placeholder="Telefone"
              value={formData.phone}
              onChange={(e) => handlePhoneChange(e.target.value)}
              onKeyDown={(e) => handleKeyDown(e, "field-business")}
              maxLength={16}
              required
              className="w-full px-5 py-4 bg-transparent border border-[#D4F53A]/40 text-white placeholder-white/50 focus:outline-none focus:border-[#D4F53A] transition-colors text-sm"
            />
            
            <input
              type="text"
              id="field-business"
              data-testid="input-business"
              placeholder="Qual é sua área de atuação?"
              value={formData.business}
              onChange={(e) => setFormData({...formData, business: e.target.value})}
              onKeyDown={(e) => handleKeyDown(e, "field-traffic")}
              required
              className="w-full px-5 py-4 bg-transparent border border-[#D4F53A]/40 text-white placeholder-white/50 focus:outline-none focus:border-[#D4F53A] transition-colors text-sm"
            />
            
            <input
              type="text"
              id="field-traffic"
              data-testid="input-traffic"
              placeholder="Já investe em tráfego pago?"
              value={formData.traffic}
              onChange={(e) => setFormData({...formData, traffic: e.target.value})}
              onKeyDown={(e) => handleKeyDown(e, null)}
              required
              className="w-full px-5 py-4 bg-transparent border border-[#D4F53A]/40 text-white placeholder-white/50 focus:outline-none focus:border-[#D4F53A] transition-colors text-sm"
            />
            
            {submitMessage && (
              <div
                className={`w-full px-5 py-4 rounded text-sm ${
                  submitMessage.includes("sucesso")
                    ? "bg-green-500/20 border border-green-500/50 text-green-400"
                    : "bg-red-500/20 border border-red-500/50 text-red-400"
                }`}
              >
                {submitMessage}
              </div>
            )}

            <button
              type="submit"
              data-testid="button-submit-form"
              disabled={isSubmitting}
              className="w-full bg-[#D4F53A] text-[#051412] py-4 font-bold text-base tracking-wide hover:bg-[#C4E52A] transition-all duration-300 mt-4 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {isSubmitting ? "ENVIANDO..." : "QUERO MINHA CONSULTORIA GRATUITA"}
            </button>
          </form>
        </div>
      </section>
      {/* Footer */}
      <footer className="py-6 px-6 bg-[#051412] border-t border-[#D4F53A]/20">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-white/60 text-sm">
            Todos os direitos reservados
            <br className="lg:hidden" />
            <span className="lg:inline"> - </span>Instagram{" "}
            <a 
              href="https://instagram.com/dansledo" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#D4F53A] hover:underline"
            >
              @dansledo
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
