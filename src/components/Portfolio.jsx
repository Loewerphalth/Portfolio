import React, { useState, useEffect } from 'react';

const projectsData = [
  {
    id: 1,
    title: 'Flyers Comemorativos',
    subtitle: 'Design de cartões para datas especiais',
    images: [
      '/imagens/id1/Cartão dia das Mães.png',
      '/imagens/id1/Dia da Mulher.png',
      '/imagens/id1/Dia do Amigo.jpg',
      '/imagens/id1/Dia do Autor.png',
      '/imagens/id1/Dia dos Pais.png',
      '/imagens/id1/Feliz natal galois.jpg',
      '/imagens/id1/RETRO WAVE.jpg',
      '/imagens/id1/AMAZON Coordenadas.png'
    ],
    tags: ['Design Gráfico', 'Cartões', 'Datas Comemorativas', 'Redes Sociais'],
    description:
      'Coleção de cartões comemorativos criados para diferentes datas especiais, incluindo Dia das Mães, Dia da Mulher, Dia do Amigo, Dia do Autor, Dia dos Pais e Natal, RETRO WAVE e AMAZON Coordenadas. Artes institucionais para redes sociais.'
  },
  {
    id: 2,
    title: 'Web Design',
    subtitle: 'Landing page para produto',
    images: [
      '/imagens/id2/DashBoard Gerenciamento.jpg',
      '/imagens/id2/Gradiente UX.jpg',
      '/imagens/id2/Tamplete UX.UI.jpg',
      '/imagens/id2/YourCompany UX.UI.jpg'
    ],
    tags: ['Web', 'Landing Page', 'UX', 'UI', 'Figma', 'HTML', 'CSS', 'JavaScript'],
    description:
      'Design de landing page focada em conversão com protótipo em Figma e desenvolvimento front-end, incluindo DashBoards Gerenciamento, Tampletes UX e UI, para empresas blogs pessoais e empresas de tecnologia.'
  },
  {
    id: 3,
    title: 'Editorial',
    subtitle: 'Diagramação de revistas e livros',
    images: [
      '/imagens/id3/A5_Flyer.png',
      '/imagens/id3/A5_Flyer2.png',
      '/imagens/id3/A5_Flyer_virus.png',
      '/imagens/id3/Pet Shop.png',
      '/imagens/id3/SpiralBook1.png',
      '/imagens/id3/leitura1.jpg',
      '/imagens/id3/leitura2.jpg'
    ],
    tags: ['Design', 'Edição', 'Diagramação'],
    description: 'Edição e tratamento de imagens para campanha editorial, incluindo Flyers, Revistas e Livros. Campanhas para pet shop, leitura e eventos.'
  }
];

export default function Portfolio() {
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState('');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [projectImageIndices, setProjectImageIndices] = useState({});

  const filtered = projectsData.filter((p) =>
    (p.title + ' ' + p.subtitle + ' ' + p.tags.join(' '))
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  const nextImage = () => {
    if (selected) {
      setCurrentImageIndex((prev) => 
        prev === selected.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (selected) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? selected.images.length - 1 : prev - 1
      );
    }
  };

  const openProject = (project) => {
    setSelected(project);
    setCurrentImageIndex(0);
  };

  // Inicializar índices das imagens para cada projeto
  useEffect(() => {
    const initialIndices = {};
    projectsData.forEach(project => {
      initialIndices[project.id] = 0;
    });
    setProjectImageIndices(initialIndices);
  }, []);

  // Carrossel automático para todos os projetos na página principal
  useEffect(() => {
    if (!isAutoPlaying) return;

    const intervals = projectsData.map(project => {
      if (project.images.length <= 1) return null;
      
      return setInterval(() => {
        setProjectImageIndices(prev => ({
          ...prev,
          [project.id]: (prev[project.id] + 1) % project.images.length
        }));
      }, 3000 + (project.id * 500)); // Intervalos ligeiramente diferentes para cada projeto
    });

    return () => {
      intervals.forEach(interval => {
        if (interval) clearInterval(interval);
      });
    };
  }, [isAutoPlaying]);

  // Carrossel automático para modal
  useEffect(() => {
    if (!selected || !isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => 
        prev === selected.images.length - 1 ? 0 : prev + 1
      );
    }, 4000); // Muda a cada 4 segundos no modal

    return () => clearInterval(interval);
  }, [selected, isAutoPlaying]);

  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      <header className="sticky top-0 z-30 bg-white/75 backdrop-blur-sm border-b">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="rounded-md font-semibold text-lg">Portfólio</div>
            <nav className="hidden md:flex gap-4 text-sm text-slate-600">
              <a href="#projetos">Projetos</a>
              <a href="#sobre">Sobre</a>
              <a href="#contato">Contato</a>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/5561999651841?text=Ol%C3%A1%20Matheus!%20Vim%20pelo%20seu%20portif%C3%B3lio.%20Gostaria%20de%20saber%20sobre%20seus%20servi%C3%A7os."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md text-sm font-medium transition-colors duration-200"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
              </svg>
              Contrate
            </a>
            <a
              href="/cv/Currículo Matheus Filipe Silva dos Santos Designer Gráfico.pdf"
              download="Currículo Matheus Filipe Silva dos Santos Designer Gráfico.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium hover:text-indigo-600 transition-colors duration-200"
              title="Baixar Currículo em PDF"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M12 3v12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M7 10l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              CV
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Hero */}
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Olá! me chamo <span className="text-indigo-600">Matheus Filipe</span>.
            </h1>
            <p className="mt-4 text-slate-600 max-w-xl">
              Designer gráfico e web — criador de identidades visuais, sites e experiências digitais
              que conectam marcas às pessoas. Aqui estão alguns dos meus trabalhos mais recentes.
            </p>

            <div className="mt-6 flex gap-3">
              <a
                href="#projetos"
                className="px-4 py-2 rounded-md border font-medium"
              >
                Ver Projetos
              </a>
              <a 
                href="https://wa.me/5561999651841?text=Ol%C3%A1%20Matheus!%20Vim%20pelo%20seu%20portif%C3%B3lio.%20Gostaria%20de%20saber%20sobre%20seus%20servi%C3%A7os."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-green-600 hover:bg-green-700 text-white font-medium transition-colors duration-200"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
                Fale Comigo
              </a>
            </div>

            <div className="mt-8 flex gap-4 text-slate-500">
              {/*<a href="#" aria-label="Behance" className="text-sm">Behance</a>*/}
              <a href="https://www.instagram.com/loewerphalth/" target="_blank" aria-label="Dribbble" className="text-sm">Instagram</a>
              <a href="https://www.linkedin.com/in/matheus-santos-8615a91a4/" target="_blank" aria-label="LinkedIn" className="text-sm">LinkedIn</a>
            </div>
          </div>

          <div className="order-first md:order-last">
            <div className="rounded-xl overflow-hidden border">
              <img
                src="/imagens/Ilustração Viajando pelo espaço.png"
                alt="Ilustração/Mockup"
                className="w-full h-64 md:h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projetos" className="mt-16">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Projetos</h2>
              <p className="text-slate-600 text-sm">Trabalhos selecionados — branding, web e fotografia.</p>
            </div>
            <div className="flex items-center gap-3">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Pesquisar projetos..."
                className="px-3 py-2 border rounded-md text-sm"
              />
              <button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className="px-3 py-2 border rounded-md text-sm hover:bg-slate-50 transition"
                title={isAutoPlaying ? "Pausar carrossel automático" : "Retomar carrossel automático"}
              >
                {isAutoPlaying ? "⏸️" : "▶️"}
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <article
                key={p.id}
                className="group cursor-pointer rounded-lg overflow-hidden border bg-white shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                onClick={() => openProject(p)}
              >
                <div className="w-full h-44 bg-slate-100 overflow-hidden relative">
                  {/* Carrossel automático para cada projeto */}
                  <div className="relative w-full h-full">
                    {p.images.map((image, index) => (
                      <img
                        key={index}
                        src={image}
                        alt={p.title}
                        className={`absolute inset-0 w-full h-full object-cover transform transition-all duration-500 ${
                          index === (projectImageIndices[p.id] || 0)
                            ? 'opacity-100 scale-100'
                            : 'opacity-0 scale-105'
                        } group-hover:scale-110`}
                      />
                    ))}
                  </div>
                  
                  {p.images.length > 1 && (
                    <div className="absolute top-3 right-3 bg-black/70 text-white text-xs px-3 py-1.5 rounded-full font-medium shadow-lg backdrop-blur-sm">
                      +{p.images.length - 1}
                    </div>
                  )}
                  
                  {/* Indicador de carrossel automático */}
                  {p.images.length > 1 && (
                    <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex gap-2">
                      {p.images.map((_, index) => (
                        <div
                          key={index}
                          className={`w-2 h-2 rounded-full transition-all duration-300 shadow-sm ${
                            index === (projectImageIndices[p.id] || 0) 
                              ? 'bg-white scale-110 shadow-lg' 
                              : 'bg-white/60 hover:bg-white/80'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
                <div className="p-4 bg-gradient-to-b from-white to-slate-50">
                  <h3 className="font-semibold text-slate-800">{p.title}</h3>
                  <p className="text-sm text-slate-600 mt-1">{p.subtitle}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="text-xs px-3 py-1 bg-slate-100 text-slate-700 rounded-full font-medium shadow-sm hover:bg-slate-200 transition-colors duration-200">{t}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="sobre" className="mt-16 bg-slate-50 p-6 rounded-lg">
          <div className="md:flex md:gap-8">
            <div className="md:w-1/3">
              <img
                src="/imagens/Perfil Portfólio.jpg"
                alt="Foto"
                className="w-full rounded-lg object-cover"
              />
            </div>
            <div className="md:flex-1 mt-4 md:mt-0">
              <h3 className="text-xl font-bold">Sobre mim</h3>
              <p className="mt-3 text-slate-600">
                <p><b>Designer com 6 anos de experiência em projetos para pequenas e médias empresas. </b>
                Oportunidade ideal para quem quer começar seu negócio e movimentar suas redes sociais com segurança.</p>
                <p>Trabalho com desde identidade visual até front-end para landing pages e e-commerces.</p>
                <p>Diagramação de revistas, flyers, cartões de visita, entre outros.</p>    
                <p>Movimentação de arte para redes sociais.</p>
                <p>Edição de vídeos para redes sociais.</p>
                <p>Trabalho com design gráfico, web e fotografia.</p>
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-slate-700">
                <li>• Illustrator</li>
                <li>• Figma</li>
                <li>• Photoshop</li>
                <li>• HTML/CSS</li>
                <li>• InDesign</li>
                <li>• Lightroom</li>
                <li>• Premiere Pro</li>
                <li>• After Effects</li>
                <li>• Audition</li>
                <li>• Sigil</li>
                <li>• Corel Draw</li>
                <li>• Corel VideoStudio</li>
                <li>• Corel PaintShop Pro</li>
                <li>• Corel PaintShop Pro</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contato" className="mt-16">
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div>
              <h3 className="text-xl font-bold">Vamos conversar?</h3>
              <p className="mt-2 text-slate-600">Envie uma mensagem ou agende uma conversa rapidamente.</p>

              <div className="mt-6 space-y-3 text-sm">
                <div>📧 Loewerphalth@gmail.com</div>
                <div>📍 Brasília/DF, Brasil</div>
                <div>📱 +55 61 9 9965-1841</div>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-16 border-t pt-6 text-sm text-slate-500">
          © {new Date().getFullYear()} Matheus Filipe • Designer Gráfico — Portfólio
        </footer>
      </main>

      {/* Projeto Modal */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-7xl w-full bg-white rounded-lg overflow-hidden"
          >
            <div className="flex flex-col">
              {/* Área da imagem em tamanho completo */}
              <div className="w-full h-96 md:h-[500px] lg:h-[600px] relative">
                {/* Carrossel de Imagens */}
                <div className="relative w-full h-full">
                  {selected.images.map((image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt={selected.title}
                      className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                        index === currentImageIndex
                          ? 'opacity-100 scale-100'
                          : 'opacity-0 scale-105'
                      }`}
                    />
                  ))}
                  
                  {/* Controles de navegação */}
                  {selected.images.length > 1 && (
                    <>
                      {/* Setas de navegação */}
                      <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-3 rounded-full transition-all duration-200 shadow-lg"
                        aria-label="Imagem anterior"
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                          <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </button>
                      
                      <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-3 rounded-full transition-all duration-200 shadow-lg"
                        aria-label="Próxima imagem"
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                          <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </button>
                      
                      {/* Indicadores de página */}
                      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-3">
                        {selected.images.map((_, index) => (
                          <button
                            key={index}
                            onClick={() => setCurrentImageIndex(index)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${
                              index === currentImageIndex 
                                ? 'bg-white scale-110' 
                                : 'bg-white/50 hover:bg-white/70'
                            }`}
                            aria-label={`Ir para imagem ${index + 1}`}
                          />
                        ))}
                      </div>
                      
                      {/* Contador de imagens */}
                      <div className="absolute top-6 right-6 bg-black/60 text-white text-sm px-3 py-2 rounded-full font-medium">
                        {currentImageIndex + 1} / {selected.images.length}
                      </div>
                      
                      {/* Botão de pausa/play */}
                      <button
                        onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                        className="absolute top-6 left-6 bg-black/60 hover:bg-black/80 text-white p-3 rounded-full transition-all duration-200 shadow-lg"
                        title={isAutoPlaying ? "Pausar carrossel" : "Retomar carrossel"}
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                          {isAutoPlaying ? (
                            <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
                          ) : (
                            <path d="M8 5v14l11-7z"/>
                          )}
                        </svg>
                      </button>
                    </>
                  )}
                </div>
              </div>
              
              {/* Área de informações do projeto */}
              <div className="p-6 bg-white">
                <div className="max-w-4xl mx-auto">
                  <h3 className="text-3xl font-bold mb-2">{selected.title}</h3>
                  <p className="text-lg text-slate-600 mb-4">{selected.subtitle}</p>
                  <p className="text-slate-700 mb-6 leading-relaxed">{selected.description}</p>
                  
                  {/* Tags do projeto */}
                  <div className="mb-6 flex flex-wrap gap-2">
                    {selected.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 justify-between items-start sm:items-center">
                    <div className="flex gap-3">
                      <a className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition">
                        Ver Caso Completo
                      </a>
                      <a 
                        href="https://wa.me/5561999651841?text=Ol%C3%A1%20Matheus!%20Vim%20pelo%20seu%20portif%C3%B3lio.%20Gostaria%20de%20saber%20sobre%20seus%20servi%C3%A7os."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md transition-colors duration-200"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                        </svg>
                        Contratar
                      </a>
                    </div>
                    <button 
                      onClick={() => setSelected(null)} 
                      className="px-6 py-2 border border-slate-300 text-slate-700 rounded-md hover:bg-slate-50 transition"
                    >
                      Fechar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

