/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  ArrowDown, 
  ChevronLeft, 
  ChevronRight, 
  Instagram, 
  Send, 
  ExternalLink 
} from 'lucide-react';

// --- Data ---

const ANTHOLOGY_WORDS = [
  {
    word: '"crotte préhistorique"',
    definition: 'Elle est aussi ancienne que Chauvet ou Lascaux, mais sent très mauvais',
    color: "bg-primary/20"
  },
  {
    word: '"fruigo"',
    definition: 'Le seul fruit qui ne roule pas les jours de grève',
    color: "bg-secondary/20"
  },
  {
    word: '"départemmental"',
    definition: 'Petite route suisse pleine de trous',
    color: "bg-tertiary/20"
  }
];

const PROJECTS = [
  {
    id: 'inktober2024',
    title: 'Inktober 2024',
    description: "L'illustratice Laura Daniel a relevé le défi d'illustrer un mot mêlé par jour durant le mois d'octobre 2024. Les illustrations sont disponibles sur son site",
    images: [
      'https://lh3.googleusercontent.com/aida/ADBb0ui5_dAUxIA95fVCq_KOU0d68darzmG22zRbxtWo9UGEj0iWgllbnZS9i1WFJ5sYRmFgoBsacqMAx0qmyutGSEGb-93oib2ybFGyad4D1LwZyzyaVqoAl8HYwtdP5gk8ul-e4VKuGLP-6rFROpsuMQVF2rBYCL777L4CL_qjDWlW8a7Eup7tfK9zZeLA3yXSq5I9VlOd1TA1nSbmkBOMwGLCjO0NsmnaACEWWdD4TpB6QmE5LL0jdbBnFxCp_JOV2WEYRPjOnFt2'
    ]
  },
  {
    id: 'glossaire',
    title: 'Le Glossaire des mômes',
    description: 'jeu de définitions et devinettes basés sur les mots inventés par les enfants. Mise en forme par Mila Paupelard.',
    images: [
      'https://lh3.googleusercontent.com/aida/ADBb0ui5_dAUxIA95fVCq_KOU0d68darzmG22zRbxtWo9UGEj0iWgllbnZS9i1WFJ5sYRmFgoBsacqMAx0qmyutGSEGb-93oib2ybFGyad4D1LwZyzyaVqoAl8HYwtdP5gk8ul-e4VKuGLP-6rFROpsuMQVF2rBYCL777L4CL_qjDWlW8a7Eup7tfK9zZeLA3yXSq5I9VlOd1TA1nSbmkBOMwGLCjO0NsmnaACEWWdD4TpB6QmE5LL0jdbBnFxCp_JOV2WEYRPjOnFt2',
      'https://lh3.googleusercontent.com/aida/ADBb0uia2eSF2X8d8jdKGr5tcir3Ms9E0aJ2f1NmeKmOPAjHm3MibFjmZOzlHCcAkJdNmYdJAlRU2cf48CD7yd-0ZyyN3msWc0HfzlEQQDrDhNcNFI8mvUZbT9mgBjWOSCIraIh08Stgzox3tqG2JhkuWYKNlROiNQYmw6XIwYuC8QWIJhzyZ5Sp3en6Q1Q29s5rPFtikVXB9mIVqxZWEd2ExDPIt4KZOq0lqPEYlevWAa1rOn1iTLPptRkr3hbVG-4wD4LBxaH_V4-X',
      'https://lh3.googleusercontent.com/aida/ADBb0uigkbWvC-o9HxSBMdCKGAggcbRf0--3ovfSry2UoWQl5j6lJ6Rmaj_1Qkw_TK-IL5OeZcrbQV3ekT8ZZKGiJHwOU7h-zJupDLbaCKftGMmN9e01q0a39Vuc8vn9bnY1oOMBskck32ZZ_4cUtM-yPyGwXbBYmu35ELQKl2pdJgRZtnKTH9nchdwzDaXCDjLtekiu4KfFf9AtyJEtTENEgm6QLuDnhQsaiuzSMjGsedSGZqxZ9Ai0X8LQQq_CQ4bcD7nhX8tAcrKNqQ',
      'https://lh3.googleusercontent.com/aida/ADBb0ugUXC4TD3leXL9Aagu8ZhbO7gikLNemZbdSV8SSMgvZznV1jEj_5G29xd7BGuoJWS44PgwT0uSWaUy89DAsz9o2r2sDc5myOOYgZaqRsK7sKHl1gHEDA6I1hUO4NjQijcLSMK4LKK-lFC0zJ3LqRnaDIhNLfQFzJszX6hnk0gfYhOYkv6BIhccgZDHGgtoX16lCkoituvi8Vs2KnrVxWM8GWU96HRgMMb_8cKrP-6xUXpxQ3-_gq8-eL_bnZaqxW9DRErgQmYslsw',
      'https://lh3.googleusercontent.com/aida/ADBb0uh0aCqFE54Dt6v-xVvzKmEJpS0Rjqu3NytB4mikFAVg3s8xROOGC2OHXkkE6d5oHN9WcdRu8n48wi7_PfpuzjVwloLBOT2yWK39K1yebiinTCrFR7rSQSuqZCG4MOt_C_B82neeKCHaOE7f56RrGqQU-1wiZqpa1xjByLCkuVS_lIW13ZiEVqGJotuzrur8GTifriUm0bSP3Uckw2hCO-dcUD0nCC8CZPQUfSQxYOMRdizlA16SrBVrLQ1rlvIRWG4Zauob2a9z'
    ],
    instagram: 'https://www.instagram.com/mewi.studio/'
  },
  {
    id: 'inktober2025',
    title: 'Inktober 2025',
    description: "l'illustrateur Dimitri Grangeon a relevé le défi d'illustrer un mot mêlé par jour durant le mois d'octobre 2025",
    images: [
      'https://lh3.googleusercontent.com/aida/ADBb0uiA0P35KxxUeJMAxva6mh3HEeaMj_cwMmsOB7LsUdUnYQOLtij-AGCNGGrmHoIi4XUYUcMZWHZH2MICFF6IRTaCNsH68MpashsTc7B8hR21E1pSRZpaXptH0E8yh3eUnRGYM09MvIreobO8UDMOA4Sv_mCbukOCvR3EZ9mSQiMgKzXdpmv6e-HQDsPoCK-ehnQbyUiIwY3FNyviJ-Y9HrSzLl7NrENh5duNE_rS8KmFOeKz8HH8Ilw0Jx1xmDzNKJBpkEgDFOF1mA',
      'https://lh3.googleusercontent.com/aida/ADBb0ugGknVwpGC7EUDe5LpwkCbGdUSr3fwqNkBoGPE8mpsMR2B8LiFbhwAIfw--IGphMiVUmwPPQQGtRv5o2dJRRMDAqTDEq_Ol5eTDeJpHRk9rNfJTFG80Pt37KXRekReW1bpyVeubEzHSG5fUJlZ-lGmUTWyqd0PfIwOFfjmyWtHEEYioJZYjEU998C21BtNqUSlMwSj6tYAQkTtteUGuGtHaSGkEi_k2vJdfMCkr069_cN',
      'https://lh3.googleusercontent.com/aida/ADBb0uhqNsq_tB8jiLB_Osn8A1FnjAHaCuxkvT2d6A1oIe3q1xCyx9C1AOgXMWJ5pHfR7j-2Gl3VUDEsZL9629ldZIm0DPUmMqPu4QydgX4DNHZ_15Ku0tEsYG5FVjaJoXPA90SrsCkIi29JlUrk_Rifbb8-we00yxcU1DS_Wuyf3Oduya2qb7VCLm4GZQxGQ2geWFIgCm-d-BMRqv_WbpcZwSWYf9MW9JsnUngoZy_DR--CFddlP38X6JojNFpDitOtz4otCyvHAgA99w',
      'https://lh3.googleusercontent.com/aida/ADBb0ui5fK9IqJbWmBLkIk1FysOBVw30bvT2KM0iVUwskH9Uvg_db3XtiClydI6kMVLdRZWjnKFdjNB2TLsNnPXfoipL7BUJDAzON_mOiKYoRyrevAIvi-3aY_stT07G0bVrSPmTwTAb0dH4GsvevGYm8FxBIu6gVehz_CmiCzKIbPnBieTz0-6Aubn_pfiQNf1grvbUiAcPdRE-Eh2OeIyRXLpvXhYLe1o8trph8a-aSK9BdvEwCEt7IbgHtp3CJfbMbMzFcVUvlzDMwA',
      'https://lh3.googleusercontent.com/aida/ADBb0uhyan0KfVj2F7C3t6diptVesNC15lxw4wL9KPKHrdPQIDPhYo0H1olVKTVudYkx2N1NgS-PNKWcWS8a7uJXWN5oksEDQCGcRIeiQgCF2T498NIHjXcZ5xVgJh_S3awIW3E7tqm5aD1kxtpoacAn4nRHzKlvn-7V8RrfY-jY8zxiVkJa0XexHLjen9TZspt__Wv9tBJXUlwlegeFpQVNO6KE4Hm8PsB5LBOXyMVxR2-gpXK2dfM7yEMqQ8RQlpfkLEtu0jX7iW63'
    ],
    instagram: 'https://www.instagram.com/mewi.studio/'
  },
  {
    id: 'recettes',
    title: 'Les Recettes Mêlées',
    description: 'projet culinaire créatif basé sur les mots mêlés. Avec Sonia Ezgulian (cheffe) et Sophie Della Corte (illustratrice)',
    image: 'https://lh3.googleusercontent.com/aida/ADBb0ujO6fk-OdnAGp8_4T8GQajkkL-o1kO2IOTpfnHU-R0VDm2sxgZUGbfPYfTR92AYlwnCFphBufLD-XpcqU-XWH5eKvxdDAWod59uO5IvELRDmxlIihKc7dQvb6xNMIA-oFSnMlDG2DG111sYtNGd0crkVbNGSwy-bwFSSlsfnzmDD363V4g3mLgtmwdmjBM8XhIyTEefOTIr5ggRsXYWW55hiBw44pLxY3ZV20OlDGtMRMwAZBqO2T-tjODknp1Ugn_zSf5xv_DE',
    tag: 'projet en cours'
  },
  {
    id: 'metro',
    title: 'Stations de métro',
    description: 'travail avec les étudiants de l\'école supérieure de design de Villefontaine sur le thème de la station de métro',
    image: 'https://media.licdn.com/dms/image/v2/D4D22AQHCSoqRKya9xQ/feedshare-shrink_2048_1536/B4DZV1cM6PGkAo-/0/1741432082910?e=2147483647&v=beta&t=Qc2C8TuEKJ6VRPEduCerXyp-Ad6thUxM1W65EDGiJCc',
    tag: 'projet en cours',
    quote: 'Exploration créative autour de l\'urbanité et du transport.'
  }
];

// --- Components ---

const Navbar = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > window.innerHeight - 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: isVisible ? 0 : -100, opacity: isVisible ? 1 : 0 }}
      className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl shadow-sm border-b border-outline-variant/10"
    >
      <div className="flex justify-start items-center px-6 py-3 max-w-7xl mx-auto">
        <div className="font-bold text-2xl tracking-tighter text-on-surface">MEWI</div>
      </div>
    </motion.nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-primary-container flex flex-col items-center justify-center overflow-hidden px-6">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <img 
          alt="MEWI logo" 
          className="w-64 md:w-[450px] mb-8 drop-shadow-2xl mx-auto" 
          src="https://lh3.googleusercontent.com/aida/ADBb0uj-5MDAE-amAc_m9n3IUuHqkmj85-h1wX-iAbirXSijcqrFmCL1e12lkTMCVr4-ABEPkrKxIoN6FJy6dswX7dhrdRjPVHjIeQRhG4UO3IPrS3WqVsEh3a1_Xfm67EKy1LA_rhXyUsjtB1YxuKZeF_gjtqF5JgnjZQ7c2v5WXopPy2EQyBKIGAryUjR0Jw0agoOTpHLqfxoS_i6yB8-H-da-AXtD-mPKLz7X6htpHNlnUXPHekiHe6UZskewSBYWe5NQAvi0pvsVDA"
          referrerPolicy="no-referrer"
        />
        <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-on-primary-container tracking-tighter mb-4">
          Les mots des mômes
        </h1>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="mt-12"
        >
          <ArrowDown className="text-on-primary-container w-10 h-10" />
        </motion.div>
      </motion.div>
    </section>
  );
};

const Concept = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    if (scrollRef.current) {
      const index = Math.round(scrollRef.current.scrollLeft / scrollRef.current.offsetWidth);
      setActiveIndex(index);
    }
  };

  return (
    <section className="py-24 bg-[#FAFAF7] px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="mb-20 md:w-2/3"
        >
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-on-surface mb-8 leading-tight">
            Et si les « erreurs » de langage recelaient des trésors ?
          </h2>
          <div className="text-lg md:text-xl text-on-surface-variant leading-relaxed space-y-6">
            <p>
              MEWI explore et met en valeur les mots singuliers que les enfants inventent lorsqu'ils apprennent à parler. 
              Ces « erreurs » de prononciation, loin d'être de simples maladresses, deviennent des passerelles vers un imaginaire foisonnant. 
              Elles sont l'expression d'une créativité pure, où chaque mot valise, chaque chimère, se mue en concept à part entière, riche de sens et de poésie.
            </p>
            <p>
              S'inspirant de l'esprit de l'Oulipo, MEWI transforme ces accidents heureux en récits, en jeux littéraires et en illustrations. 
              Une invitation à porter un regard neuf et émerveillé sur la richesse de nos premiers mots.
            </p>
          </div>
        </motion.div>

        <div className="mt-32 bg-[#FBBC46] -mx-6 lg:-mx-12 px-6 lg:px-12 py-24 rounded-[4rem] shadow-inner">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <span className="text-on-surface font-bold tracking-[0.2em] uppercase text-xs mb-3 block opacity-60">Spécimens</span>
              <h2 className="font-headline text-3xl md:text-5xl font-bold text-on-surface leading-tight">
                Petite anthologie des mots mêlés
              </h2>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {ANTHOLOGY_WORDS.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.6 }}
                className="flex h-full"
              >
                <div className="bg-white p-10 md:p-12 rounded-[2.5rem] w-full flex flex-col border border-black/5 relative overflow-hidden group shadow-2xl shadow-black/10 hover:shadow-black/20 transition-all duration-500 hover:-translate-y-2">
                  <div className="mb-8">
                    <h3 className="font-headline text-2xl md:text-3xl font-extrabold text-on-surface leading-[1.1] break-words hyphens-auto">
                      {item.word}
                    </h3>
                  </div>
                  <div className="mt-auto pt-6 border-t border-black/5">
                    <p className="text-base md:text-lg text-on-surface-variant font-medium italic leading-relaxed pl-0">
                      <span className="text-[#FBBC46] text-2xl font-serif leading-none mr-2">«</span>
                      {item.definition}
                      <span className="text-[#FBBC46] text-2xl font-serif leading-none ml-2">»</span>
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ProjectCarousel = ({ project }: { project: any }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    if (scrollRef.current) {
      const index = Math.round(scrollRef.current.scrollLeft / scrollRef.current.offsetWidth);
      setActiveIndex(index);
    }
  };

  return (
    <div className="mb-24">
      <div className="flex flex-col mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-bold text-white font-headline">{project.title}</h3>
          <div className="h-px flex-grow mx-8 bg-white/20 hidden md:block"></div>
          {project.instagram && (
            <a 
              href={project.instagram} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm font-bold text-white hover:text-primary transition-colors flex items-center gap-2 group"
            >
              Voir la suite sur Instagram 
              <Instagram className="w-4 h-4 group-hover:scale-110 transition-transform" />
            </a>
          )}
        </div>
        <p className="text-white/70 max-w-2xl">{project.description}</p>
      </div>
      
      <div className="relative">
        <div 
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4"
        >
          {project.images.map((img: string, idx: number) => (
            <div key={idx} className="min-w-[320px] md:min-w-[450px] aspect-[4/5] snap-center">
              <img 
                alt={`${project.title} ${idx + 1}`} 
                className="w-full h-full object-cover rounded-2xl shadow-2xl" 
                src={img}
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
        
        <div className="flex justify-center gap-2 mt-6">
          {project.images.map((_: any, i: number) => (
            <div 
              key={i} 
              className={`w-2 h-2 rounded-full transition-all duration-300 ${i === activeIndex ? 'bg-white w-4' : 'bg-white/30'}`} 
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const FeaturedProject = ({ project }: { project: any }) => {
  return (
    <div className="mb-24">
      <div className="flex flex-col mb-8">
        <h3 className="text-2xl font-bold text-white font-headline mb-4">{project.title}</h3>
        <p className="text-white/70 max-w-2xl">{project.description}</p>
      </div>
      <div className="relative group">
        <img 
          alt={project.title} 
          className="w-full h-[400px] md:h-[600px] object-cover rounded-3xl shadow-2xl brightness-90 group-hover:brightness-100 transition-all duration-500" 
          src={project.image}
          referrerPolicy="no-referrer"
        />
        {project.tag && (
          <div className="absolute top-8 right-8">
            <span className="bg-secondary text-on-secondary-fixed px-4 py-2 rounded-full text-sm font-bold poetry-chip shadow-lg">
              {project.tag}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent rounded-3xl flex flex-col justify-end p-8 md:p-12">
          <p className="text-white text-lg md:text-xl font-medium max-w-lg leading-relaxed">
            {project.quote}
          </p>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  return (
    <section className="py-24 bg-tertiary overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-headline text-4xl md:text-5xl font-bold text-white mb-20"
        >
          Ce qui a déjà pris vie
        </motion.h2>

        {PROJECTS.map((project) => (
          <div key={project.id}>
            {project.images ? (
              <ProjectCarousel project={project} />
            ) : (
              <FeaturedProject project={project} />
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section className="py-24 bg-primary-container px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl p-8 md:p-16 shadow-2xl relative border-4 border-tertiary/10"
        >
          <h2 className="text-3xl font-bold text-on-surface mb-4">CONTACT</h2>
          <p className="text-on-surface-variant mb-10 text-lg">
            Une idée, une collaboration ou juste un mot à partager ? Écrivez-nous !
          </p>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-tertiary">Nom</label>
                <input 
                  className="w-full bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/40 py-4 px-6 text-on-surface placeholder:text-zinc-400 transition-all" 
                  placeholder="Prénom Nom" 
                  type="text" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-tertiary">Email</label>
                <input 
                  className="w-full bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/40 py-4 px-6 text-on-surface placeholder:text-zinc-400 transition-all" 
                  placeholder="votre@email.com" 
                  type="email" 
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-tertiary">Message</label>
              <textarea 
                className="w-full bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/40 py-4 px-6 text-on-surface placeholder:text-zinc-400 transition-all" 
                placeholder="Dites-nous tout..." 
                rows={5}
              />
            </div>
            <button 
              className="w-full md:w-auto px-12 py-5 bg-tertiary text-white font-bold rounded-full hover:bg-opacity-90 transition-all flex items-center justify-center gap-2 group shadow-lg shadow-tertiary/20" 
              type="submit"
            >
              Envoyer
              <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-surface py-16 px-6 border-t border-outline-variant/10">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-4">
          <div className="font-bold text-on-surface text-4xl tracking-tighter">MEWI</div>
          <p className="text-on-surface-variant text-sm tracking-wide text-center">
            © {new Date().getFullYear()} MEWI. Tous droits réservés.
          </p>
        </div>
        <div className="flex gap-6">
          <a 
            href="https://www.instagram.com/mewi.studio/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface hover:bg-primary-container hover:text-white transition-all shadow-sm"
          >
            <Instagram className="w-6 h-6" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-primary/30">
      <Navbar />
      <Hero />
      <Concept />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}
