import React, { useState, useEffect } from 'react';
import { Header, Footer } from '../components/layout';
import './AboutPage.css';

const AboutPage = () => {
  const [activeTimeline, setActiveTimeline] = useState(0);
  const [hoveredValue, setHoveredValue] = useState(null);

  const timelineEvents = [
    {
      year: '2018',
      title: 'O Sonho Nasce',
      description: 'Morada Lunar começou como um sonho de trazer magia e arte para o cotidiano das pessoas.',
      icon: '🌙'
    },
    {
      year: '2019',
      title: 'Primeira Oficina',
      description: 'Abrimos nossa primeira oficina artesanal, onde cada peça era criada com amor e intenção.',
      icon: '✨'
    },
    {
      year: '2020',
      title: 'Comunidade Crescente',
      description: 'Nossa comunidade de artistas e amantes do artesanato cresceu exponencialmente.',
      icon: '🌟'
    },
    {
      year: '2021',
      title: 'Expansão Digital',
      description: 'Levamos nossa magia para o mundo digital, alcançando corações em todo o Brasil.',
      icon: '💫'
    },
    {
      year: '2022',
      title: 'Sustentabilidade',
      description: 'Adotamos práticas sustentáveis e materiais conscientes em todos nossos produtos.',
      icon: '🌿'
    },
    {
      year: '2023',
      title: 'Reconhecimento',
      description: 'Fomos reconhecidos como uma das marcas mais autênticas de artesanato brasileiro.',
      icon: '🏆'
    }
  ];

  const values = [
    {
      title: 'Autenticidade',
      description: 'Cada peça é única, como cada alma que a cria.',
      icon: '💎',
      color: '#8b5cf6'
    },
    {
      title: 'Conexão',
      description: 'Conectamos arte, natureza e espírito em cada criação.',
      icon: '🔗',
      color: '#22c55e'
    },
    {
      title: 'Transformação',
      description: 'Transformamos materiais brutos em arte que transforma vidas.',
      icon: '🦋',
      color: '#06b6d4'
    },
    {
      title: 'Amor',
      description: 'Amor é a matéria-prima de tudo o que criamos.',
      icon: '❤️',
      color: '#ef4444'
    }
  ];

  const team = [
    {
      name: 'Luna Silva',
      role: 'Fundadora & Artista Principal',
      bio: 'Visionária por trás da Morada Lunar, acredita que arte é cura.',
      image: '/images/mandala.webp'
    },
    {
      name: 'Sol Costa',
      role: 'Mestre Artesão',
      bio: 'Especialista em cerâmica e técnicas ancestrais.',
      image: '/images/folha-ceramica.webp'
    },
    {
      name: 'Estrela Santos',
      role: 'Designer Criativo',
      bio: 'Traduz sonhos em formas e cores vibrantes.',
      image: '/images/quadro-cogumelo.webp'
    }
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="about-page">
      <Header />
      
      <main className="about-main">
        {/* Hero Section */}
        <section className="about-hero">
          <div className="about-hero__content">
            <h1 className="about-hero__title">
              <span className="about-hero__title-line">Nossa</span>
              <span className="about-hero__title-line">História</span>
              <span className="about-hero__title-line">Mágica</span>
            </h1>
            <p className="about-hero__subtitle">
              Onde cada peça conta uma história e cada história transforma uma vida
            </p>
            <div className="about-hero__floating-symbols">
              <div className="floating-symbol floating-symbol--1">🌙</div>
              <div className="floating-symbol floating-symbol--2">✨</div>
              <div className="floating-symbol floating-symbol--3">🌟</div>
              <div className="floating-symbol floating-symbol--4">💫</div>
              <div className="floating-symbol floating-symbol--5">🔮</div>
            </div>
          </div>
          <div className="about-hero__visual">
            <div className="hero-mandala">
              <div className="mandala-ring mandala-ring--1"></div>
              <div className="mandala-ring mandala-ring--2"></div>
              <div className="mandala-ring mandala-ring--3"></div>
              <div className="mandala-center">🌙</div>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="about-story">
          <div className="about-story__container">
            <h2 className="section-title">Nossa Jornada</h2>
            <div className="story-content">
              <div className="story-text">
                <p>
                  Morada Lunar nasceu do desejo de criar um espaço onde arte e espiritualidade 
                  se encontram. Somos mais que uma loja de artesanatos; somos uma comunidade de 
                  almas que acreditam no poder transformador da arte manual.
                </p>
                <p>
                  Cada peça que criamos carrega uma intenção, uma oração, um sonho. Nossos 
                  artesãos investem não apenas técnica, mas também coração e alma em cada 
                  detalhe.
                </p>
                <p>
                  Hoje, continuamos nossa missão de levar magia e beleza para lares em todo 
                  o Brasil, mantendo viva a chama do artesanato autêntico e consciente.
                </p>
              </div>
              <div className="story-visual">
                <div className="story-orbs">
                  <div className="story-orb story-orb--1"></div>
                  <div className="story-orb story-orb--2"></div>
                  <div className="story-orb story-orb--3"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="about-timeline">
          <div className="about-timeline__container">
            <h2 className="section-title">Linha do Tempo</h2>
            <div className="timeline">
              <div className="timeline-line"></div>
              {timelineEvents.map((event, index) => (
                <div
                  key={index}
                  className={`timeline-event ${activeTimeline === index ? 'timeline-event--active' : ''}`}
                  onClick={() => setActiveTimeline(index)}
                  onMouseEnter={() => setActiveTimeline(index)}
                >
                  <div className="timeline-point">
                    <div className="timeline-icon">{event.icon}</div>
                    <div className="timeline-year">{event.year}</div>
                  </div>
                  <div className="timeline-content">
                    <h3 className="timeline-title">{event.title}</h3>
                    <p className="timeline-description">{event.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="about-values">
          <div className="about-values__container">
            <h2 className="section-title">Nossos Valores</h2>
            <div className="values-grid">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="value-card"
                  style={{ '--value-color': value.color }}
                  onMouseEnter={() => setHoveredValue(index)}
                  onMouseLeave={() => setHoveredValue(null)}
                >
                  <div className="value-icon" style={{ background: `linear-gradient(135deg, ${value.color}, ${value.color}88)` }}>
                    {value.icon}
                  </div>
                  <h3 className="value-title">{value.title}</h3>
                  <p className="value-description">{value.description}</p>
                  <div className="value-glow" style={{ background: value.color }}></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="about-team">
          <div className="about-team__container">
            <h2 className="section-title">Nossa Família Criativa</h2>
            <div className="team-grid">
              {team.map((member, index) => (
                <div key={index} className="team-member">
                  <div className="team-member__image">
                    <img src={member.image} alt={member.name} />
                    <div className="team-member__overlay"></div>
                  </div>
                  <div className="team-member__content">
                    <h3 className="team-member__name">{member.name}</h3>
                    <p className="team-member__role">{member.role}</p>
                    <p className="team-member__bio">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="about-cta">
          <div className="about-cta__content">
            <h2 className="about-cta__title">Faça Parte da Nossa História</h2>
            <p className="about-cta__subtitle">
              Cada peça que você leva para casa se torna parte da sua jornada
            </p>
            <div className="about-cta__buttons">
              <button 
                className="about-cta__button about-cta__button--primary"
                onClick={() => {
                  if (window.navigateTo) {
                    window.navigateTo('colecoes');
                  } else {
                    window.location.href = '/colecoes';
                  }
                }}
              >
                Explorar Coleções
              </button>
              <button 
                className="about-cta__button about-cta__button--secondary"
                onClick={() => {
                  if (window.navigateTo) {
                    window.navigateTo('contato');
                  } else {
                    window.location.href = '/contato';
                  }
                }}
              >
                Fale Conosco
              </button>
            </div>
          </div>
          <div className="about-cta__visual">
            <div className="cta-sparkles">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="cta-sparkle" style={{ '--sparkle-index': i }}></div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
