export default function Home() {
  return (
    <>
      {/* WhatsApp Floating Button */}
      <a href="https://wa.me/34602320382?text=Hola,%20me%20interesa%20un%20presupuesto%20para%20una%20mudanza." target="_blank" rel="noopener noreferrer" className="fixed bottom-24 md:bottom-8 right-6 z-50 bg-[#25D366] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg shadow-indigo-500/30 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 group">
        <iconify-icon icon="solar:chat-round-dots-bold" width="24"></iconify-icon>
        <span className="absolute right-16 bg-white text-neutral-900 text-xs font-semibold px-3 py-1.5 rounded shadow-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-neutral-100 pointer-events-none">Escríbenos al WhatsApp</span>
      </a>

      {/* Mobile Bottom Bar */}
      <div className="fixed bottom-0 left-0 w-full z-40 bg-white/95 backdrop-blur border-t border-neutral-200 p-4 md:hidden flex items-center justify-between safe-area-bottom">
        <a href="tel:602320382" className="flex-1 flex flex-col items-start">
          <span className="text-[10px] text-indigo-600 font-bold uppercase tracking-widest flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></span> Disponible
          </span>
          <span className="text-sm font-bold text-neutral-900">602 32 03 82</span>
        </a>
        <a href="tel:602320382" className="bg-neutral-900 text-white px-5 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 shadow-lg active:scale-95 transition-transform">
          <iconify-icon icon="solar:phone-calling-bold" width="16"></iconify-icon>
          Llamar
        </a>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 group select-none">
            <div className="w-9 h-9 bg-neutral-900 text-white rounded flex items-center justify-center shadow-lg shadow-neutral-900/20 group-hover:scale-105 transition-transform duration-300">
              <iconify-icon icon="solar:box-minimalistic-bold" width="20"></iconify-icon>
            </div>
            <div className="flex flex-col -space-y-0.5">
              <span className="text-base font-bold tracking-tight text-neutral-900">
                FR<span className="font-normal text-neutral-500">EXPRESS</span>
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-neutral-400 font-medium">Logística</span>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-500">
            <a href="#servicios" className="hover:text-neutral-900 transition-colors py-2">Servicios</a>
            <a href="#proceso" className="hover:text-neutral-900 transition-colors py-2">Método</a>
            <a href="#contacto" className="hover:text-neutral-900 transition-colors py-2">Contacto</a>
          </div>

          <div className="hidden md:flex items-center gap-5">
            <a href="tel:602320382" className="text-right group cursor-pointer">
              <span className="block text-[10px] uppercase tracking-widest font-bold text-indigo-600 mb-0.5 group-hover:text-indigo-500 transition-colors">Urgencias 24h</span>
              <span className="block text-sm font-bold text-neutral-900 tracking-tight group-hover:text-neutral-600 transition-colors">602 32 03 82</span>
            </a>
            <div className="h-8 w-px bg-neutral-200"></div>
            <a href="#contacto" className="bg-neutral-900 hover:bg-neutral-800 text-white px-6 py-2.5 rounded text-xs uppercase tracking-widest font-bold transition-all shadow-md hover:shadow-xl hover:-translate-y-0.5 flex items-center gap-2">
              Presupuesto
              <iconify-icon icon="solar:arrow-right-linear" width="14"></iconify-icon>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="lg:pt-48 lg:pb-32 overflow-hidden pt-32 pb-20 relative">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-gradient-to-br from-neutral-100 to-transparent rounded-full blur-3xl opacity-60 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[500px] h-[500px] bg-gradient-to-tr from-neutral-200/50 to-transparent rounded-full blur-3xl opacity-40 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <div className="max-w-2xl">
            <div className="animate-fade-up inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-neutral-200/60 shadow-sm mb-8 hover:border-neutral-300 transition-colors cursor-default">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">Servicio Disponible Ahora</span>
            </div>
            
            <h1 className="animate-fade-up delay-100 lg:text-7xl leading-[1.05] text-5xl font-semibold text-neutral-900 tracking-tighter mb-8">
              Movemos tu mundo <br />
              <span className="text-neutral-400 font-light italic">con delicadeza.</span>
            </h1>
            
            <p className="animate-fade-up delay-200 text-lg text-neutral-500 font-light leading-relaxed max-w-lg mb-10 border-l border-neutral-300 pl-6">
              Especialistas en mudanzas residenciales y corporativas en Alicante. Seguridad, puntualidad y un trato exquisito para sus pertenencias.
            </p>

            <div className="animate-fade-up delay-300 flex flex-wrap items-center gap-4">
              <a href="tel:602320382" className="bg-neutral-900 text-white px-8 py-4 rounded text-sm uppercase tracking-widest font-bold hover:bg-black hover:scale-105 transition-all flex items-center gap-3 shadow-xl shadow-neutral-900/10">
                <iconify-icon icon="solar:phone-calling-bold" width="18"></iconify-icon>
                Llamar Ahora
              </a>
              <a href="https://wa.me/34602320382" target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded text-sm uppercase tracking-widest font-bold text-neutral-600 hover:text-neutral-900 bg-white border border-neutral-200 hover:border-neutral-300 transition-all flex items-center gap-2">
                <iconify-icon icon="solar:chat-round-line-linear" width="18"></iconify-icon>
                WhatsApp
              </a>
            </div>

            <div className="animate-fade-up delay-300 mt-12 pt-8 border-t border-neutral-200 flex items-center gap-8 text-neutral-400">
              <div className="flex items-center gap-2" title="Garantía de servicio">
                <iconify-icon icon="solar:shield-check-linear" width="20"></iconify-icon>
                <span className="text-xs font-medium uppercase tracking-wider">Asegurado</span>
              </div>
              <div className="flex items-center gap-2" title="Disponibilidad total">
                <iconify-icon icon="solar:clock-circle-linear" width="20"></iconify-icon>
                <span className="text-xs font-medium uppercase tracking-wider">24/7 Express</span>
              </div>
              <div className="flex items-center gap-2" title="Cobertura">
                <iconify-icon icon="solar:map-point-linear" width="20"></iconify-icon>
                <span className="text-xs font-medium uppercase tracking-wider">Nacional</span>
              </div>
            </div>
          </div>

          {/* Enhanced Quote Form */}
          <div className="relative animate-fade-up delay-200 lg:pl-10">
            <div className="absolute -inset-1 bg-gradient-to-b from-neutral-200 to-transparent rounded-2xl opacity-50 blur-sm"></div>
            <div className="relative bg-white rounded-xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-neutral-100 p-8">
              <div className="flex items-start justify-between mb-8">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-neutral-900">Solicitud Rápida</h3>
                  <p className="text-xs text-neutral-400 mt-1 font-medium">Reciba una estimación en minutos</p>
                </div>
                <div className="bg-neutral-50 p-2 rounded-lg text-neutral-900 border border-neutral-100">
                  <iconify-icon icon="solar:clipboard-list-linear" width="24"></iconify-icon>
                </div>
              </div>
              
              <form action="tel:602320382" className="space-y-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest ml-1">¿Qué necesita?</label>
                  <div className="relative">
                    <iconify-icon icon="solar:box-linear" className="absolute left-4 top-3.5 text-neutral-400 pointer-events-none"></iconify-icon>
                    <select className="w-full pl-11 pr-4 py-3 bg-neutral-50 border border-neutral-200 rounded text-sm text-neutral-800 font-medium focus:outline-none focus:ring-2 focus:ring-neutral-900/10 focus:border-neutral-900 transition-all appearance-none cursor-pointer hover:bg-neutral-100">
                      <option>Mudanza de Vivienda</option>
                      <option>Traslado de Oficina</option>
                      <option>Porte Pequeño</option>
                      <option>Guardamuebles</option>
                    </select>
                    <iconify-icon icon="solar:alt-arrow-down-linear" className="absolute right-4 top-3.5 text-neutral-400 pointer-events-none"></iconify-icon>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest ml-1">Origen</label>
                    <input type="text" placeholder="CP / Ciudad" className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded text-sm font-medium focus:outline-none focus:border-neutral-900 focus:bg-white transition-all placeholder:text-neutral-300" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest ml-1">Destino</label>
                    <input type="text" placeholder="CP / Ciudad" className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded text-sm font-medium focus:outline-none focus:border-neutral-900 focus:bg-white transition-all placeholder:text-neutral-300" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest ml-1">Teléfono de contacto</label>
                  <div className="relative">
                    <iconify-icon icon="solar:phone-linear" className="absolute left-4 top-3.5 text-neutral-400 pointer-events-none"></iconify-icon>
                    <input type="tel" placeholder="600 000 000" className="w-full pl-11 pr-4 py-3 bg-neutral-50 border border-neutral-200 rounded text-sm font-medium focus:outline-none focus:border-neutral-900 focus:bg-white transition-all placeholder:text-neutral-300" />
                  </div>
                </div>

                <button type="submit" className="w-full bg-neutral-900 text-white py-4 rounded text-xs uppercase tracking-widest font-bold hover:bg-black transition-all flex items-center justify-center gap-2 shadow-lg shadow-neutral-200 hover:shadow-neutral-400 hover:-translate-y-0.5 mt-2">
                  <span>Solicitar Presupuesto</span>
                  <iconify-icon icon="solar:arrow-right-linear" width="16"></iconify-icon>
                </button>
                
                <p className="text-center text-[10px] text-neutral-400">Respuesta inmediata sin compromiso.</p>
              </form>
            </div>
          </div>
        </div>
      </header>

      {/* Services Section */}
      <section id="servicios" className="py-24 bg-white relative border-t border-neutral-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <span className="text-neutral-400 font-bold tracking-widest text-[10px] uppercase mb-3 block">Nuestras Capacidades</span>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-neutral-900 mb-4">Soluciones logísticas integrales</h2>
              <p className="text-neutral-500 font-light leading-relaxed">
                Adaptamos nuestros recursos a sus necesidades. Desde objetos frágiles hasta grandes volúmenes corporativos.
              </p>
            </div>
            <a href="tel:602320382" className="hidden md:flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-900 hover:text-neutral-600 transition-colors border-b border-neutral-900 pb-0.5 hover:border-neutral-600">
              Consultar disponibilidad <iconify-icon icon="solar:arrow-right-up-linear"></iconify-icon>
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Service Card 1 */}
            <div className="group relative bg-[#FAFAFA] rounded-xl overflow-hidden border border-neutral-100 transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-1">
              <div className="h-60 overflow-hidden relative">
                <div className="group-hover:bg-transparent transition-colors duration-500 bg-neutral-900/10 z-10 absolute top-0 right-0 bottom-0 left-0"></div>
                <img src="https://i.imgur.com/nTLpEUN.jpeg" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale-[0.3]" alt="Mudanzas Hogar" />
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-white text-neutral-900 rounded-lg flex items-center justify-center shadow-md border border-neutral-100 mb-6 group-hover:bg-neutral-900 group-hover:text-white transition-colors duration-300">
                  <iconify-icon icon="solar:home-smile-linear" width="24"></iconify-icon>
                </div>
                <h3 className="text-lg font-bold text-neutral-900 mb-3 tracking-tight">Mudanzas de Hogar</h3>
                <p className="text-sm text-neutral-500 leading-relaxed mb-6 font-light">
                  Embalaje profesional, desmontaje y montaje de mobiliario. Tratamos su hogar con el máximo respeto.
                </p>
                <a href="tel:602320382" className="inline-flex items-center text-[10px] font-bold uppercase tracking-widest text-neutral-400 group-hover:text-neutral-900 transition-colors">
                  Pedir Precio <iconify-icon icon="solar:arrow-right-linear" className="ml-2"></iconify-icon>
                </a>
              </div>
            </div>

            {/* Service Card 2 */}
            <div className="group relative bg-[#FAFAFA] rounded-xl overflow-hidden border border-neutral-100 transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-1">
              <div className="h-60 overflow-hidden relative">
                <div className="absolute inset-0 bg-neutral-900/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                <img src="https://i.imgur.com/XqiznSH.jpeg" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale-[0.3]" alt="Oficinas" />
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-white text-neutral-900 rounded-lg flex items-center justify-center shadow-md border border-neutral-100 mb-6 group-hover:bg-neutral-900 group-hover:text-white transition-colors duration-300">
                  <iconify-icon icon="solar:buildings-linear" width="24"></iconify-icon>
                </div>
                <h3 className="text-lg font-bold text-neutral-900 mb-3 tracking-tight">Empresas y Oficinas</h3>
                <p className="text-sm text-neutral-500 leading-relaxed mb-6 font-light">
                  Logística corporativa eficiente para minimizar la interrupción de su actividad. Gestión de equipos TI.
                </p>
                <a href="tel:602320382" className="inline-flex items-center text-[10px] font-bold uppercase tracking-widest text-neutral-400 group-hover:text-neutral-900 transition-colors">
                  Pedir Precio <iconify-icon icon="solar:arrow-right-linear" className="ml-2"></iconify-icon>
                </a>
              </div>
            </div>

            {/* Service Card 3 */}
            <div className="group relative bg-[#FAFAFA] rounded-xl overflow-hidden border border-neutral-100 transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-1">
              <div className="h-60 overflow-hidden relative">
                <div className="absolute inset-0 bg-neutral-900/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                <img src="https://i.imgur.com/VyLCapc.jpeg" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale-[0.3]" alt="Almacenaje" />
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-white text-neutral-900 rounded-lg flex items-center justify-center shadow-md border border-neutral-100 mb-6 group-hover:bg-neutral-900 group-hover:text-white transition-colors duration-300">
                  <iconify-icon icon="solar:archive-linear" width="24"></iconify-icon>
                </div>
                <h3 className="text-lg font-bold text-neutral-900 mb-3 tracking-tight">Guardamuebles</h3>
                <p className="text-sm text-neutral-500 leading-relaxed mb-6 font-light">
                  Instalaciones vigiladas, secas y seguras para corto o largo plazo. Acceso controlado a sus bienes.
                </p>
                <a href="tel:602320382" className="inline-flex items-center text-[10px] font-bold uppercase tracking-widest text-neutral-400 group-hover:text-neutral-900 transition-colors">
                  Pedir Precio <iconify-icon icon="solar:arrow-right-linear" className="ml-2"></iconify-icon>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark CTA Section */}
      <section className="py-20 bg-neutral-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tighter mb-6">¿Tiene una urgencia?</h2>
          <p className="text-neutral-400 text-lg font-light mb-10 max-w-2xl mx-auto">
            Nuestro equipo de respuesta rápida está disponible las 24 horas del día, los 7 días de la semana.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="tel:602320382" className="w-full sm:w-auto bg-white text-neutral-900 px-8 py-4 rounded text-sm uppercase tracking-widest font-bold hover:bg-neutral-100 transition-all flex items-center justify-center gap-3">
              <iconify-icon icon="solar:phone-calling-bold" width="18"></iconify-icon>
              602 32 03 82
            </a>
            <a href="https://wa.me/34602320382" target="_blank" rel="noopener noreferrer" className="sm:w-auto uppercase hover:bg-neutral-800 transition-all flex items-center justify-center gap-3 text-sm font-bold text-white tracking-widest w-full border-neutral-700 border rounded pt-4 pr-8 pb-4 pl-8">
              <iconify-icon icon="solar:chat-line-linear" width="18"></iconify-icon>
              Enviar Mensaje
            </a>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="proceso" className="py-24 bg-[#FAFAFA] border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl font-semibold tracking-tight text-neutral-900 mb-4">Simplicidad operativa</h2>
            <div className="w-px h-12 bg-neutral-300 mx-auto mb-4"></div>
            <p className="text-neutral-500 font-light">Eliminamos el estrés del proceso de mudanza.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-8 left-0 w-full h-px bg-neutral-200 z-0"></div>
            
            {/* Step 1 */}
            <div className="relative bg-[#FAFAFA] z-10 flex flex-col items-center text-center group">
              <div className="w-16 h-16 bg-white border border-neutral-200 text-neutral-400 rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:border-neutral-900 group-hover:text-neutral-900 transition-colors duration-300">
                <span className="text-lg font-bold font-serif">1</span>
              </div>
              <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-2">Contacto</h3>
              <p className="text-sm text-neutral-500 font-light px-4">Evaluamos sus necesidades por teléfono o visita.</p>
            </div>

            {/* Step 2 */}
            <div className="relative bg-[#FAFAFA] z-10 flex flex-col items-center text-center group">
              <div className="w-16 h-16 bg-white border border-neutral-200 text-neutral-400 rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:border-neutral-900 group-hover:text-neutral-900 transition-colors duration-300">
                <span className="text-lg font-bold font-serif">2</span>
              </div>
              <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-2">Planificación</h3>
              <p className="text-sm text-neutral-500 font-light px-4">Fijamos fecha, hora y recursos necesarios.</p>
            </div>

            {/* Step 3 */}
            <div className="relative bg-[#FAFAFA] z-10 flex flex-col items-center text-center group">
              <div className="w-16 h-16 bg-white border border-neutral-200 text-neutral-400 rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:border-neutral-900 group-hover:text-neutral-900 transition-colors duration-300">
                <span className="text-lg font-bold font-serif">3</span>
              </div>
              <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-2">Ejecución</h3>
              <p className="text-sm text-neutral-500 font-light px-4">Desmontaje, protección, carga y transporte.</p>
            </div>

            {/* Step 4 */}
            <div className="relative bg-[#FAFAFA] z-10 flex flex-col items-center text-center group">
              <div className="w-16 h-16 bg-white border border-neutral-200 text-neutral-400 rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:border-neutral-900 group-hover:text-neutral-900 transition-colors duration-300">
                <iconify-icon icon="solar:check-read-linear" width="24"></iconify-icon>
              </div>
              <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-2">Entrega</h3>
              <p className="text-sm text-neutral-500 font-light px-4">Montaje en destino y verificación final.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section id="contacto" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-neutral-100 rounded-2xl overflow-hidden border border-neutral-200 grid lg:grid-cols-2">
            
            {/* Contact Info */}
            <div className="p-10 lg:p-16 flex flex-col justify-center">
              <div className="mb-12">
                <h2 className="text-3xl font-semibold tracking-tight text-neutral-900 mb-6">Visítenos o llame</h2>
                <p className="text-neutral-500 font-light">Estamos ubicados estratégicamente en Alicante para dar servicio a toda la provincia y rutas nacionales.</p>
              </div>

              <div className="space-y-8">
                <a href="https://maps.app.goo.gl/FGBfmRk2uSkJrfqKA" target="_blank" rel="noopener noreferrer" className="flex items-start gap-5 group hover:bg-white hover:shadow-lg p-4 rounded-lg -ml-4 transition-all duration-300">
                  <div className="w-10 h-10 bg-white border border-neutral-200 rounded-full flex items-center justify-center flex-shrink-0 text-neutral-900 shadow-sm group-hover:border-neutral-900 transition-colors">
                    <iconify-icon icon="solar:map-point-linear" width="20"></iconify-icon>
                  </div>
                  <div>
                    <h4 className="font-bold text-neutral-900 text-xs uppercase tracking-widest mb-1">Dirección</h4>
                    <p className="text-neutral-600 text-sm font-light">C. Pintor Pedro Camacho, 503009 Alicante</p>
                  </div>
                </a>

                <a href="tel:602320382" className="flex items-start gap-5 group hover:bg-white hover:shadow-lg p-4 rounded-lg -ml-4 transition-all duration-300">
                  <div className="w-10 h-10 bg-white border border-neutral-200 rounded-full flex items-center justify-center flex-shrink-0 text-neutral-900 shadow-sm group-hover:border-neutral-900 transition-colors">
                    <iconify-icon icon="solar:phone-linear" width="20"></iconify-icon>
                  </div>
                  <div>
                    <h4 className="font-bold text-neutral-900 text-xs uppercase tracking-widest mb-1">Teléfono Directo</h4>
                    <span className="text-neutral-600 text-lg font-medium group-hover:text-neutral-900">602 32 03 82</span>
                  </div>
                </a>
                
                <div className="flex items-start gap-5 p-4 -ml-4">
                  <div className="w-10 h-10 bg-white border border-neutral-200 rounded-full flex items-center justify-center flex-shrink-0 text-neutral-900 shadow-sm">
                    <iconify-icon icon="solar:clock-circle-linear" width="20"></iconify-icon>
                  </div>
                  <div>
                    <h4 className="font-bold text-neutral-900 text-xs uppercase tracking-widest mb-1">Horario</h4>
                    <p className="text-neutral-600 text-sm font-light">Lunes a Domingo <span className="text-indigo-600 font-medium">Abierto 24 Horas</span></p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Map */}
            <div className="relative h-[400px] lg:h-auto bg-neutral-200 grayscale contrast-[0.9]">
              <iframe src="https://maps.google.com/maps?q=C.+Pintor+Pedro+Camacho,+5,+Alicante&t=&z=15&ie=UTF8&iwloc=&output=embed" width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy"></iframe>
              <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_40px_rgba(0,0,0,0.1)]"></div>
              
              <a href="https://maps.app.goo.gl/FGBfmRk2uSkJrfqKA" target="_blank" rel="noopener noreferrer" className="absolute bottom-6 right-6 bg-white text-neutral-900 px-6 py-3 rounded shadow-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 hover:bg-neutral-900 hover:text-white transition-all transform hover:scale-105">
                Cómo llegar
                <iconify-icon icon="solar:arrow-right-up-linear"></iconify-icon>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-neutral-200 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
            <div className="max-w-xs">
              <a href="#" className="flex items-center gap-2.5 mb-6 group">
                <div className="w-8 h-8 bg-neutral-900 text-white rounded flex items-center justify-center">
                  <iconify-icon icon="solar:box-minimalistic-linear" width="18"></iconify-icon>
                </div>
                <span className="text-lg font-bold tracking-tight text-neutral-900">
                  FR<span className="font-normal text-neutral-500">EXPRESS</span>
                </span>
              </a>
              <p className="text-sm text-neutral-400 font-light leading-relaxed">
                Referente en servicios logísticos y mudanzas en la provincia de Alicante. Compromiso con la calidad y la satisfacción del cliente.
              </p>
            </div>

            <div className="flex gap-20">
              <div>
                <h4 className="text-[10px] font-bold text-neutral-900 uppercase tracking-widest mb-6">Navegación</h4>
                <ul className="space-y-3 text-sm text-neutral-500 font-light">
                  <li><a href="#servicios" className="hover:text-neutral-900 transition-colors hover:underline decoration-neutral-300 underline-offset-4">Servicios</a></li>
                  <li><a href="#proceso" className="hover:text-neutral-900 transition-colors hover:underline decoration-neutral-300 underline-offset-4">Cómo trabajamos</a></li>
                  <li><a href="#contacto" className="hover:text-neutral-900 transition-colors hover:underline decoration-neutral-300 underline-offset-4">Ubicación</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-[10px] font-bold text-neutral-900 uppercase tracking-widest mb-6">Legal</h4>
                <ul className="space-y-3 text-sm text-neutral-500 font-light">
                  <li><a href="#" className="hover:text-neutral-900 transition-colors">Privacidad</a></li>
                  <li><a href="#" className="hover:text-neutral-900 transition-colors">Cookies</a></li>
                  <li><a href="#" className="hover:text-neutral-900 transition-colors">Aviso Legal</a></li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-neutral-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[10px] text-neutral-400 font-medium">© 2024 FR Express Alicante. Todos los derechos reservados.</p>
            <div className="flex gap-4">
              <a href="#" className="text-neutral-400 hover:text-neutral-900 transition-colors"><iconify-icon icon="solar:facebook-linear" width="16"></iconify-icon></a>
              <a href="#" className="text-neutral-400 hover:text-neutral-900 transition-colors"><iconify-icon icon="solar:instagram-linear" width="16"></iconify-icon></a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
