import { useState, useEffect, ReactNode } from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  Calendar, 
  Clock, 
  Users, 
  MessageSquare, 
  Target, 
  ShieldCheck, 
  ChevronDown, 
  Star,
  Award,
  BookOpen,
  Zap,
  TrendingUp,
  Lock,
  Instagram,
  Linkedin,
  Facebook,
  Globe,
  MessageCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const CTA_PHONE = "5526532113";
const CTA_LINK = `https://wa.me/${CTA_PHONE}?text=Hola,%20quiero%20inscribirme%20al%20desafío%20Escala%20tu%20Negocio%20en%207%20Días`;
const WEBSITE_URL = "https://www.itzel-romero.com/";
const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/holaitzelromero/",
  tiktok: "https://www.tiktok.com/@holaitzelromero",
  linkedin: "https://www.linkedin.com/in/holaitzelromero/",
  facebook: "https://www.facebook.com/Dra.ItzelRomero/"
};

const Section = ({ children, className = "", id = "" }: { children: ReactNode, className?: string, id?: string }) => (
  <section id={id} className={`section-padding ${className}`}>
    <div className="max-w-6xl mx-auto">
      {children}
    </div>
  </section>
);

const Button = ({ children, primary = true, className = "" }: { children: ReactNode, primary?: boolean, className?: string }) => (
  <a 
    href={CTA_LINK}
    target="_blank"
    rel="noopener noreferrer"
    className={`cta-button ${primary ? 'bg-brand-accent text-black hover:bg-yellow-400' : 'bg-white text-black hover:bg-gray-100'} ${className}`}
  >
    {children}
  </a>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200 py-4">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left font-bold text-lg md:text-xl hover:text-brand-accent transition-colors"
      >
        <span>{question}</span>
        <ChevronDown className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="py-4 text-gray-600 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date('2026-04-06T19:30:00').getTime();
    
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;
      
      if (distance < 0) {
        clearInterval(interval);
        return;
      }
      
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center bg-brand-dark text-white text-center px-6 py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-yellow-500/20 via-transparent to-transparent"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-5xl mx-auto"
        >
          <span className="inline-block px-4 py-1 mb-6 text-sm font-bold tracking-widest uppercase bg-brand-accent text-black rounded-full">
            Desafío de Ejecución Real
          </span>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-8 leading-[1.1]">
            "En 7 días vas a estructurar tu negocio y salir a vender con claridad... <span className="text-brand-accent">o seguirás en el mismo ciclo de intentar sin resultados"</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-3xl mx-auto font-medium">
            No más cursos que no aterrizas. No más improvisación. No más "intentar" sin generar dinero.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-12">
            <div className="flex items-center gap-2 text-lg">
              <Calendar className="text-brand-accent" />
              <span>Iniciamos: 6 de abril</span>
            </div>
            <div className="flex items-center gap-2 text-lg">
              <Clock className="text-brand-accent" />
              <span>7:30 pm - 8:30 pm</span>
            </div>
            <div className="flex items-center gap-2 text-lg">
              <Users className="text-brand-accent" />
              <span>Online</span>
            </div>
          </div>
          
          <Button className="mb-6">
            ¡SÍ, QUIERO ESCALAR MI NEGOCIO! <ArrowRight className="ml-2" />
          </Button>
          
          <p className="text-sm text-gray-500">
            Cupos limitados a 20 personas para atención personalizada.
          </p>
        </motion.div>
      </section>

      {/* Problem Section */}
      <Section className="bg-white text-black">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-black mb-8 leading-tight">
              ¿Te está pasando esto?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Trabajas, publicas, te mueves... pero los ingresos no llegan de forma constante. Ya invertiste en cursos. Ya lo intentaste más de una vez. Sabes que tienes potencial, pero algo no está funcionando.
            </p>
            <div className="space-y-4">
              {[
                "Publicas... y no vendes",
                "Dudas de tu valor cada vez que pones precio",
                "No sabes qué ofrecer ni cómo cerrarlo",
                "Sientes que estás \"jugando\" al negocio, no dirigiéndolo",
                "Procrastinas porque no tienes claridad de por dónde empezar"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <XCircle className="text-red-500 mt-1 flex-shrink-0" />
                  <span className="text-lg font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="text-2xl font-bold mb-4">La verdad que nadie te dice:</h3>
            <div className="space-y-4 text-xl text-gray-700 leading-relaxed italic">
              <p>"No es el mercado. No es la competencia. No es tu producto."</p>
              <p>
                El verdadero obstáculo es que estás operando bajo un <span className="text-brand-dark font-bold not-italic">sistema de creencias</span> que te hace creer que "trabajar más" es la única forma de crecer, cuando en realidad estás vendiendo sin estrategia, sin una oferta clara y sin un sistema que trabaje para ti.
              </p>
              <p>
                Estás atrapada en el caos operativo porque te falta la estructura que sostiene el crecimiento real. <span className="text-brand-dark font-bold not-italic">Y eso tiene solución:</span> cambiar el desorden por un sistema de ejecución estratégica.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Story Section */}
      <Section className="bg-brand-muted text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-black mb-10">Estructura. No motivación.</h2>
          <div className="space-y-6 text-lg text-gray-300 text-left">
            <p>He visto esto cientos de veces. Mujeres talentosas, preparadas, con años de experiencia... completamente estancadas. No por falta de conocimiento. Sino por desorden estratégico.</p>
            <p>Recuerdo a una cliente que vino a mí después de tomar 5 cursos de negocios. Sabía de marketing, sabía de redes, sabía de ventas... pero no estaba vendiendo.</p>
            <p className="text-white font-bold text-xl">¿El problema? Tenía 7 ofertas diferentes, ninguna clara.</p>
            <p>En 2 semanas de trabajo estructurado: definió UNA oferta clara, creó un mensaje directo y empezó a cerrar ventas con seguridad.</p>
            <p>Aquí no vienes a inspirarte. Vienes a trabajar tu negocio hasta que tenga claridad, dirección y capacidad de venta.</p>
          </div>
        </div>
      </Section>

      {/* Solution Section */}
      <Section className="bg-white">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-6">Bienvenida a "ESCALA TU NEGOCIO EN 7 DÍAS"</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Un desafío de ejecución diseñado para mujeres lideres, dueñas de negocio, coaches, mentoras que están listas para vender, ser enseñables, estructurar su negocio y generar ingresos con claridad.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-red-50 p-8 rounded-3xl border border-red-100">
            <h3 className="text-2xl font-bold mb-6 text-red-900">Esto NO es:</h3>
            <ul className="space-y-4">
              {["Un curso más de teoría", "Motivación vacía", "Promesas mágicas de \"resultados garantizados\""].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-red-800">
                  <XCircle size={20} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-green-50 p-8 rounded-3xl border border-green-100">
            <h3 className="text-2xl font-bold mb-6 text-green-900">Esto ES:</h3>
            <ul className="space-y-4">
              {["Estructura real para tu negocio", "Estrategia enfocada en ventas", "Ejecución diaria con acompañamiento", "Claridad total de qué vender y cómo cerrarlo"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-green-800">
                  <CheckCircle2 size={20} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Benefits Grid */}
      <Section className="bg-gray-50">
        <h2 className="text-3xl md:text-5xl font-black mb-16 text-center">¿Qué vas a lograr en estos 7 días?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Claridad total", desc: "Dejas de vender \"de todo\" y defines exactamente qué ofreces y por qué te eligen.", icon: <Target className="text-brand-accent" /> },
            { title: "Propuesta de Valor", desc: "Un mensaje claro que conecta con tu cliente ideal y te diferencia.", icon: <Award className="text-brand-accent" /> },
            { title: "Sistema de Ventas", desc: "Sabrás exactamente qué decir y cómo cerrar sin sentirte vendedora.", icon: <Zap className="text-brand-accent" /> },
            { title: "Oferta Estructurada", desc: "Tendrás una oferta clara, con precio justo y lista para vender.", icon: <TrendingUp className="text-brand-accent" /> },
            { title: "Seguridad al Cobrar", desc: "Adiós síndrome del impostor. Vas a entender tu valor y defenderlo.", icon: <ShieldCheck className="text-brand-accent" /> },
            { title: "Plan a 90 días", desc: "No solo 7 días. Tendrás el mapa completo de cómo seguir creciendo.", icon: <Calendar className="text-brand-accent" /> }
          ].map((benefit, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="mb-4 p-3 bg-brand-dark rounded-2xl inline-block">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Features List */}
      <Section className="bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black mb-16 text-center">¿Qué incluye el Desafío?</h2>
          <div className="space-y-6">
            {[
              { title: "7 días de trabajo estructurado", desc: "Sesiones en vivo diarias de 7:30 a 8:30 p.m", icon: <Clock /> },
              { title: "Plantillas de Modelo de negocio, finanzas, tecnicas de venta", desc: "Mensajes para WhatsApp, guiones de llamadas y respuestas a objeciones.", icon: <MessageSquare /> },
              { title: "Mapa de escalamiento a 90 días", desc: "Ruta clara de qué vender después (bajo, medio y alto ticket).", icon: <TrendingUp /> },
              { title: "Sesión 1:1 de 90 minutos conmigo", desc: "Diagnóstico directo + ajuste de oferta + estrategia personalizada. (VALOR INMENSO)", icon: <Users />, highlight: true },
              { title: "Acceso a comunidad privada", desc: "Seguimiento, networking y presión social positiva.", icon: <Users /> },
              { title: "Checklist de lanzamiento express", desc: "Qué hacer cada día, paso a paso, sin pensar.", icon: <CheckCircle2 /> }
            ].map((feature, i) => (
              <div key={i} className={`flex gap-6 p-6 rounded-3xl border ${feature.highlight ? 'bg-brand-dark text-white border-brand-accent' : 'bg-gray-50 border-gray-100'}`}>
                <div className={`p-3 rounded-2xl h-fit ${feature.highlight ? 'bg-brand-accent text-black' : 'bg-white text-brand-dark shadow-sm'}`}>
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className={feature.highlight ? 'text-gray-300' : 'text-gray-600'}>{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* How it Works / Timeline */}
      <Section className="bg-brand-dark text-white">
        <h2 className="text-3xl md:text-5xl font-black mb-16 text-center">Proceso simple, ejecución real</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { day: "DÍA 1", title: "Claridad", desc: "Defines tu modelo e identificas por qué no vendes." },
            { day: "DÍA 2", title: "Propuesta", desc: "Creas tu mensaje único que conecta con tu mercado." },
            { day: "DÍA 3", title: "Oferta", desc: "Estructuras QUÉ vendes, a QUIÉN y por CUÁNTO." },
            { day: "DÍA 4", title: "Sistema", desc: "Construyes tu proceso simple de cierre." },
            { day: "DÍA 5", title: "Mensajes", desc: "Trabajas tus scripts y comunicación directa." },
            { day: "DÍA 6", title: "Lanzamiento", desc: "Sales a ofrecer con claridad y confianza." },
            { day: "DÍA 7", title: "Escalamiento", desc: "Revisas resultados y defines plan a 90 días." },
            { day: "BONUS", title: "Sesión 1:1", desc: "Agendas tu sesión personalizada de 90 minutos." }
          ].map((step, i) => (
            <div key={i} className="relative p-8 rounded-3xl bg-white/5 border border-white/10">
              <span className="text-brand-accent font-black text-sm tracking-widest mb-2 block">{step.day}</span>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-gray-400 text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Transformation */}
      <Section className="bg-white">
        <h2 className="text-3xl md:text-5xl font-black mb-16 text-center">Transformación Operativa</h2>
        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-400">ANTES del desafío:</h3>
            {[
              "Vendes \"de todo\" sin claridad",
              "Dudas al poner precios",
              "No sabes cómo cerrar",
              "Procrastinas por miedo",
              "Ingresos inestables"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-gray-500">
                <XCircle size={18} />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-brand-dark">DESPUÉS del desafío:</h3>
            {[
              "UNA oferta clara y lista",
              "Cobras con seguridad",
              "Sabes qué decir para cerrar",
              "Ejecutas sin dudar",
              "Ingresos con intención"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-brand-dark font-bold">
                <CheckCircle2 size={18} className="text-green-500" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Testimonials */}
      <Section className="bg-gray-50">
        <h2 className="text-3xl md:text-5xl font-black mb-16 text-center">Lo que dicen quienes ya trabajaron conmigo</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { name: "Laura Mendoza", role: "Coach de Imagen", text: "Después de trabajar con Itzel entendí que mi problema no era mi servicio, era mi desorden. En semanas estructuré mi oferta y empecé a cerrar ventas sin sentirme vendedora." },
            { name: "Karla Ríos", role: "Consultora de Bienestar", text: "Lo que me faltaba no era conocimiento, era estructura. Itzel me ayudó a aterrizar TODO. En 30 días recuperé mi inversión y por fin me siento dueña de mi negocio." },
            { name: "Mónica Salazar", role: "Mentora de Liderazgo", text: "Siempre bajaba mis precios porque sentía que no merecía cobrar más. Después de trabajar mi estructura, empecé a vender sin descuentos y con confianza." },
            { name: "Ana Beltrán", role: "Emprendedora", text: "Pasé de publicar sin rumbo a tener un sistema claro. Mi negocio pasó de ser un hobby frustrante a una fuente de ingresos real y constante." },
            { name: "Daniela Torres", role: "Dueña de Negocio", text: "Estaba a punto de rendirme. Itzel me mostró que no era falta de talento, era falta de estructura. Hoy tengo claridad, sistema y resultados." }
          ].map((t, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-brand-accent text-brand-accent" />)}
              </div>
              <p className="text-gray-600 mb-6 italic">"{t.text}"</p>
              <div>
                <p className="font-bold">{t.name}</p>
                <p className="text-sm text-gray-400">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Bonos */}
      <Section className="bg-brand-dark text-white">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-6">Bonos Exclusivos Incluidos</h2>
          <p className="text-xl text-brand-accent font-bold">VALOR TOTAL DE BONOS: $5,550 USD</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {[
            { title: "Sesión 1:1 (90 min)", value: "$3,000 USD", desc: "Diagnóstico directo y estrategia personalizada." },
            { title: "Plantillas de Modelo de negocio, finanzas, tecnicas de venta", value: "$500 USD", desc: "WhatsApp, guiones y objeciones." },
            { title: "Mapa de Escalamiento", value: "$300 USD", desc: "Ruta clara a 90 días." },
            { title: "Comunidad Privada", value: "$200 USD", desc: "Seguimiento y networking." },
            { title: "Checklist Express", value: "$150 USD", desc: "Elimina la procrastinación." },
            { title: "Beca 30% Método Luna", value: "$1,200 USD", desc: "Continuidad exclusiva." }
          ].map((bono, i) => (
            <div key={i} className="p-6 rounded-3xl bg-white/5 border border-white/10 flex justify-between items-start">
              <div>
                <h3 className="font-bold text-lg mb-1">{bono.title}</h3>
                <p className="text-sm text-gray-400">{bono.desc}</p>
              </div>
              <span className="text-brand-accent font-black text-sm">{bono.value}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Guarantee */}
      <Section className="bg-white text-center">
        <div className="max-w-3xl mx-auto">
          <ShieldCheck size={64} className="mx-auto mb-8 text-brand-dark" />
          <h2 className="text-3xl md:text-5xl font-black mb-8">La garantía eres tú</h2>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed">
            Aquí no manejamos reembolsos porque esto no es un curso pasivo. Es un desafío de ejecución. Yo te doy la estructura, pero el resultado depende de tu nivel de acción.
          </p>
          <div className="p-8 bg-gray-50 rounded-3xl border border-gray-100 italic text-lg">
            "Si buscas que alguien lo haga por ti, este no es tu lugar. Si estás lista para hacerlo con estructura y acompañamiento, aquí sí es."
          </div>
        </div>
      </Section>

      {/* Pricing */}
      <Section className="bg-gray-50 text-center">
        <div className="max-w-2xl mx-auto bg-white p-12 rounded-[3rem] shadow-2xl border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-brand-accent text-black px-6 py-2 font-black text-sm uppercase tracking-widest rounded-bl-3xl">
            Oferta Limitada
          </div>
          
          <h2 className="text-2xl font-bold text-gray-400 mb-2">Inversión Total</h2>
          <div className="flex flex-col items-center mb-8">
            <span className="text-gray-400 line-through text-2xl">$6,550 USD</span>
            <div className="flex items-baseline gap-2">
              <span className="text-6xl md:text-8xl font-black text-brand-dark">$77</span>
              <span className="text-2xl font-bold text-gray-500">USD</span>
            </div>
            <p className="text-brand-accent font-black mt-2 uppercase tracking-widest">Precio Pronto Pago</p>
          </div>
          
          <div className="space-y-4 mb-10 text-left">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-green-500" />
              <span className="font-medium">7 días de ejecución real</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-green-500" />
              <span className="font-medium">Sesión 1:1 de 90 minutos</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-green-500" />
              <span className="font-medium">Todos los bonos incluidos</span>
            </div>
          </div>
          
          <Button className="w-full mb-6 py-6 text-2xl">
            ¡RESERVAR MI LUGAR AHORA!
          </Button>
          
          <div className="flex flex-col gap-2 text-sm text-gray-500">
            <p>Opciones de pago disponibles en MXN</p>
            <div className="flex items-center justify-center gap-2">
              <Lock size={14} />
              <span>Pago 100% Seguro</span>
            </div>
          </div>
        </div>
      </Section>

      {/* Scarcity */}
      <Section className="bg-brand-dark text-white text-center">
        <h2 className="text-3xl md:text-5xl font-black mb-16">¿Por qué inscribirte HOY?</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { title: "Cupo Limitado", desc: "Solo 20 personas para garantizar resultados." },
            { title: "Pronto Pago", desc: "Ahorra $20 USD inscribiéndote ahora." },
            { title: "Sesión 1:1", desc: "Agenda limitada, los primeros aseguran su lugar." }
          ].map((item, i) => (
            <div key={i} className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <Clock className="mx-auto mb-4 text-brand-accent" size={32} />
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section className="bg-white">
        <h2 className="text-3xl md:text-5xl font-black mb-16 text-center">Preguntas Frecuentes</h2>
        <div className="max-w-3xl mx-auto">
          {[
            { q: "¿Este desafío es para mí si apenas estoy empezando?", a: "Sí, siempre y cuando ya tengas claro QUÉ quieres vender (servicio, producto, mentoría). No es para quien aún no sabe si quiere emprender. Es para quien ya decidió... pero no sabe cómo estructurarlo." },
            { q: "¿Qué pasa si ya tomé cursos y no me funcionaron?", a: "Perfecto. Ese es exactamente el problema que resolvemos aquí. No es falta de conocimiento, es falta de estructura y ejecución. Aquí trabajas TU negocio, no solo ves teoría." },
            { q: "¿Las sesiones son en vivo?", a: "Sí. Todos los días de 7:30 pm a 8:30 pm. Si no puedes asistir a alguna, quedan grabadas. Pero la magia está en estar en vivo y ejecutar." },
            { q: "¿Cuándo puedo agendar mi sesión 1:1?", a: "Después del día 3 del desafío. Recibirás el link para agendar tu horario. Duración: 90 minutos enfocados en TU negocio." },
            { q: "¿Hay garantía de resultados?", a: "No. Porque el resultado depende de TU ejecución. Yo te doy estructura, estrategia y herramientas. Tú decides si las usas o no." }
          ].map((item, i) => (
            <div key={i}>
              <FAQItem question={item.q} answer={item.a} />
            </div>
          ))}
        </div>
      </Section>

      {/* About Creator */}
      <Section className="bg-gray-50">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-square bg-brand-dark rounded-[3rem] overflow-hidden">
               <img 
                src="https://res.cloudinary.com/dqfwts3z5/image/upload/q_auto/f_auto/v1775103473/itzelromero091124_npku9d.jpg" 
                alt="Dra. Eurídice Itzel Romero López" 
                className="w-full h-full object-cover transition-all duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-brand-accent p-8 rounded-3xl shadow-xl hidden md:block">
              <p className="font-black text-2xl">15+ Años</p>
              <p className="text-sm font-bold uppercase tracking-widest">Experiencia</p>
            </div>
          </div>
          <div>
            <h2 className="text-3xl md:text-5xl font-black mb-6">Dra. Eurídice Itzel Romero López</h2>
            <p className="text-xl font-bold text-gray-500 mb-8">Consultora en Estrategia Empresarial</p>
            <div className="space-y-4 text-gray-600 mb-8">
              <p>Ex CEO de Grupo Empresarial OLVDEN durante 18 años y autora del Best Seller El Poder del Liderazgo Sostenible. Hoy estructuro negocios para que dejen de improvisar y operen con dirección, rentabilidad y escalabilidad.</p>
              <ul className="grid grid-cols-1 gap-3">
                <li className="flex items-center gap-2"><Award size={18} className="text-brand-accent" /> Doctora en Innovación</li>
                <li className="flex items-center gap-2"><BookOpen size={18} className="text-brand-accent" /> Autora de "El Método Luna"</li>
                <li className="flex items-center gap-2"><Users size={18} className="text-brand-accent" /> Miembro de Maxwell Leadership</li>
              </ul>
            </div>
            <p className="italic text-lg border-l-4 border-brand-accent pl-6 py-2 mb-8">
              "No vendo motivación. Vendo estructura, estrategia y ejecución. El resultado depende de la acción del cliente."
            </p>
            <div className="flex gap-4">
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-2xl shadow-sm hover:text-brand-accent transition-colors">
                <Instagram size={20} />
              </a>
              <a href={SOCIAL_LINKS.tiktok} target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-2xl shadow-sm hover:text-brand-accent transition-colors">
                <MessageCircle size={20} />
              </a>
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-2xl shadow-sm hover:text-brand-accent transition-colors">
                <Linkedin size={20} />
              </a>
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-2xl shadow-sm hover:text-brand-accent transition-colors">
                <Facebook size={20} />
              </a>
              <a href={WEBSITE_URL} target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-2xl shadow-sm hover:text-brand-accent transition-colors">
                <Globe size={20} />
              </a>
            </div>
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <section className="bg-brand-dark text-white py-32 px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-7xl font-black mb-10 leading-tight">
            Es momento de decidir: <br/>
            <span className="text-brand-accent">¿Estructura o Caos?</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Cada día que pasa sin estructura es un día más sin generar ingresos. Puedes seguir "intentando"... o puedes decidir hacer que funcione.
          </p>
          <Button className="py-8 px-12 text-2xl">
            ¡QUIERO MI LUGAR EN EL DESAFÍO!
          </Button>
          <p className="mt-8 text-gray-500 font-medium">
            Iniciamos el 6 de abril. No te quedes fuera.
          </p>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-600 py-12 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <p className="font-black text-white text-xl mb-2">ESCALA TU NEGOCIO</p>
            <p className="text-sm mb-4">© 2026 Dra. Itzel Romero. Todos los derechos reservados.</p>
            <div className="flex justify-center md:justify-start gap-4">
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors"><Instagram size={18} /></a>
              <a href={SOCIAL_LINKS.tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors"><MessageCircle size={18} /></a>
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors"><Linkedin size={18} /></a>
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors"><Facebook size={18} /></a>
              <a href={WEBSITE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors"><Globe size={18} /></a>
            </div>
          </div>
          <div className="flex gap-8 text-sm font-bold uppercase tracking-widest">
            <a href={WEBSITE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Sitio Web</a>
            <a href={CTA_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Contacto</a>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-lg border-t border-gray-100 md:hidden z-50 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-gray-400 uppercase">Inversión Hoy</p>
          <p className="text-xl font-black text-brand-dark">$77 USD</p>
        </div>
        <a 
          href={CTA_LINK}
          className="bg-brand-accent text-black px-6 py-3 rounded-full font-black text-sm shadow-lg active:scale-95 transition-transform"
        >
          ¡INSCRIBIRME YA!
        </a>
      </div>
    </div>
  );
}
