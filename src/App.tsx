import { motion } from 'motion/react';
import { Star, Clock, MapPin, ChefHat, Heart, Leaf, MessageCircle, Instagram, Facebook } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-light font-sans">
      <Navbar />
      <Hero />

      {/* Seção de Problema / Agitação */}
      <section id="problema" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-dark">
              Você se sente cansado de restaurantes barulhentos e comida sem alma?
            </h2>
            <p className="text-lg text-brand-gray">
              A correria do dia a dia muitas vezes nos rouba o prazer de uma refeição tranquila. Encontrar um lugar que ofereça comida de verdade, feita com cuidado, e um ambiente acolhedor para a família parece cada vez mais difícil.
            </p>
            <p className="text-lg text-brand-gray font-medium">
              Sua família merece mais do que apenas "comer fora". Vocês merecem uma experiência.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-brand-green/10 rounded-3xl transform translate-x-4 translate-y-4"></div>
            <img 
              src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80" 
              alt="Ingredientes frescos e preparo artesanal"
              className="relative rounded-3xl shadow-xl object-cover h-[400px] w-full"
            />
          </motion.div>
        </div>
      </section>

      {/* Seção Sobre / Solução (Arquétipo A: Soft & Organic) */}
      <section id="sobre" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-dark mb-6">
              O Alívio para o Seu Paladar
            </h2>
            <p className="text-lg text-brand-gray">
              No Picles Restaurante, resgatamos a essência da boa gastronomia. Cada prato é uma obra de arte feita à mão, unindo frescor, sabor e um ambiente projetado para criar memórias inesquecíveis.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[ 
              { icon: Leaf, title: "Ingredientes Frescos", desc: "Selecionamos rigorosamente nossos insumos para garantir o máximo de sabor e saúde em cada garfada." },
              { icon: ChefHat, title: "Preparo Artesanal", desc: "Nossa cozinha é o coração da casa. Aqui, não usamos atalhos. Tudo é feito com paciência e paixão." },
              { icon: Heart, title: "Ambiente Acolhedor", desc: "Um refúgio elegante e minimalista em Cotia, perfeito para desconectar e focar no que importa: boa comida e boa companhia." }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-brand-light p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className="w-14 h-14 bg-brand-green/10 rounded-full flex items-center justify-center mb-6">
                  <feature.icon className="text-brand-green" size={28} />
                </div>
                <h3 className="text-xl font-bold text-brand-dark mb-3">{feature.title}</h3>
                <p className="text-brand-gray leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção Autoridade / Depoimentos */}
      <section id="depoimentos" className="py-24 bg-brand-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1414235017009-15d0c68fea36?auto=format&fit=crop&w=1920&q=80" alt="Texture" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Não Acredite Apenas em Nós</h2>
            <p className="text-gray-300 text-lg">Anos transformando a experiência gastronômica de centenas de clientes satisfeitos.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20"
            >
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={20} />)}
              </div>
              <p className="text-gray-200 italic mb-6">"Comida maravilhosa, ambiente super agradável e atendimento impecável. Sem dúvida o melhor restaurante da região de Cotia. Vale cada centavo!"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-green rounded-full flex items-center justify-center font-bold">M</div>
                <div>
                  <p className="font-semibold">Maria S.</p>
                  <p className="text-sm text-gray-400">Avaliação no TripAdvisor</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20"
            >
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={20} />)}
              </div>
              <p className="text-gray-200 italic mb-6">"Surpreendente! O cuidado com os ingredientes é nítido. O cardápio é enxuto, mas tudo é feito com maestria. Voltarei com certeza."</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-green rounded-full flex items-center justify-center font-bold">R</div>
                <div>
                  <p className="font-semibold">Ricardo T.</p>
                  <p className="text-sm text-gray-400">Avaliação no Google</p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="mt-12 text-center">
            <a 
              href="https://share.google/OYUmZD1e2akHch27T"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-brand-dark transition-colors"
            >
              Ver mais avaliações no Google
            </a>
          </div>
        </div>
      </section>

      {/* Seção CTA Final / Contato */}
      <section id="cardapio" className="py-24 bg-brand-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mb-6">
            Pronto para Viver Essa Experiência?
          </h2>
          <p className="text-xl text-brand-gray mb-10">
            Nossas mesas são limitadas para garantir o atendimento exclusivo que você merece. Não deixe para a última hora.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="https://linktr.ee/Piclesrestaurante"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-dark text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-800 transition-colors"
            >
              Acessar Cardápio Digital
            </a>
            <a 
              href="https://wa.me/5511973645364?text=Olá,%20gostaria%20de%20fazer%20uma%20reserva!"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-green text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-emerald-900 transition-all transform hover:scale-105 shadow-xl flex items-center justify-center gap-2"
            >
              <MessageCircle size={24} />
              Reservar Minha Mesa Agora
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex flex-col mb-6">
                <span className="font-serif text-3xl font-bold text-brand-green leading-none">Picles</span>
                <span className="text-[0.65rem] tracking-[0.3em] font-sans uppercase mt-1 text-brand-gray">Restaurante</span>
              </div>
              <p className="text-brand-gray mb-6">
                Sofisticação, frescor e uma pegada artesanal. O seu novo refúgio gastronômico favorito.
              </p>
              <div className="flex gap-4">
                <a href="https://www.instagram.com/restaurantepicles/" target="_blank" rel="noopener noreferrer" className="text-brand-gray hover:text-brand-green transition-colors">
                  <Instagram size={24} />
                </a>
                <a href="https://www.facebook.com/restaurantepicles/?locale=pt_BR" target="_blank" rel="noopener noreferrer" className="text-brand-gray hover:text-brand-green transition-colors">
                  <Facebook size={24} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-brand-dark mb-4 text-lg">Horário de Funcionamento</h4>
              <ul className="space-y-3 text-brand-gray">
                <li className="flex items-start gap-3">
                  <Clock className="shrink-0 text-brand-green" size={20} />
                  <div>
                    <p className="font-medium text-brand-dark">Terça a Sexta</p>
                    <p>12h às 15h</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="shrink-0 text-brand-green" size={20} />
                  <div>
                    <p className="font-medium text-brand-dark">Sáb, Dom e Feriados</p>
                    <p>12h às 16h</p>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-brand-dark mb-4 text-lg">Localização & Contato</h4>
              <ul className="space-y-4 text-brand-gray">
                <li className="flex items-start gap-3">
                  <MapPin className="shrink-0 mt-1 text-brand-green" size={20} />
                  <p>R. Cinco, 606 - Caucaia do Alto<br />Cotia - SP, 06700-999</p>
                </li>
                <li className="flex items-center gap-3">
                  <MessageCircle className="shrink-0 text-brand-green" size={20} />
                  <p>(11) 97364-5364</p>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-brand-gray">
              © {new Date().getFullYear()} Picles Restaurante. Todos os direitos reservados.
            </p>
            <a href="https://restaurante-picles.webnode.page/" target="_blank" rel="noopener noreferrer" className="text-sm text-brand-green hover:underline">
              Visite nosso site institucional
            </a>
          </div>
        </div>
      </footer>

      {/* WhatsApp FAB */}
      <a
        href="https://wa.me/5511973645364?text=Olá,%20gostaria%20de%20fazer%20uma%20reserva!"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:shadow-2xl transition-all transform hover:scale-110 flex items-center justify-center animate-bounce"
        style={{ animationDuration: '2s' }}
      >
        <MessageCircle size={32} />
      </a>
    </div>
  );
}