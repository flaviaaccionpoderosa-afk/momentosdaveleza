import React, { useState } from 'react';
import { 
  Menu, 
  X, 
  ShoppingBag, 
  Star, 
  Truck, 
  RotateCcw, 
  Shield, 
  Mail, 
  Instagram, 
  Facebook, 
  Twitter,
  Heart,
  Eye,
  Palette,
  Sparkles,
  Gift,
  TrendingUp
} from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [email, setEmail] = useState('');

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToOffers = () => {
    const offersSection = document.getElementById('ofertas-limitadas');
    if (offersSection) {
      offersSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      alert('Obrigada por se cadastrar! Você receberá ofertas exclusivas em breve.');
      setEmail('');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Palette className="h-8 w-8 text-pink-600 mr-2" />
              <h1 className="text-2xl font-bold text-gray-900">BeautyBrand</h1>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-pink-600 transition-colors">Maquiagem</a>
              <a href="#" className="text-gray-700 hover:text-pink-600 transition-colors">Skincare</a>
              <a href="#" className="text-gray-700 hover:text-pink-600 transition-colors">Acessórios</a>
              <a href="#" className="text-gray-700 hover:text-pink-600 transition-colors">Lançamentos</a>
              <a href="#" className="text-gray-700 hover:text-pink-600 transition-colors">Ofertas</a>
            </nav>

            <div className="flex items-center space-x-4">
              <ShoppingBag className="h-6 w-6 text-gray-700 hover:text-pink-600 cursor-pointer transition-colors" />
              <button
                onClick={toggleMenu}
                className="md:hidden p-2"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t">
              <nav className="flex flex-col space-y-4">
                <a href="#" className="text-gray-700 hover:text-pink-600 transition-colors">Maquiagem</a>
                <a href="#" className="text-gray-700 hover:text-pink-600 transition-colors">Skincare</a>
                <a href="#" className="text-gray-700 hover:text-pink-600 transition-colors">Acessórios</a>
                <a href="#" className="text-gray-700 hover:text-pink-600 transition-colors">Lançamentos</a>
                <a href="#" className="text-gray-700 hover:text-pink-600 transition-colors">Ofertas</a>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Promotional Banner */}
      <div className="bg-pink-100 text-center py-3">
        <p className="text-pink-800 font-medium">
          <strong>Frete Grátis</strong>
        </p>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-pink-50 to-rose-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Make Prática
          </h2>
          <p className="text-xl md:text-2xl text-gray-700 mb-8">
            3 Produtos por apenas <span className="text-pink-600 font-bold">R$ 99</span>
          </p>
          <button 
            onClick={scrollToOffers}
            className="bg-pink-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-pink-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            Garantir meu Kit Agora
          </button>
        </div>
      </section>

      {/* Category Icons */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
            {[
              { icon: Eye, label: "Olhos" },
              { icon: Heart, label: "Lábios" },
              { icon: Sparkles, label: "Pele" },
              { icon: Palette, label: "Acessórios" },
              { icon: Gift, label: "Lançamentos" },
              { icon: TrendingUp, label: "Ofertas" }
            ].map((item, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className="w-16 h-16 mx-auto mb-4 bg-pink-100 rounded-full flex items-center justify-center group-hover:bg-pink-200 transition-colors">
                  <item.icon className="h-8 w-8 text-pink-600" />
                </div>
                <p className="text-gray-700 font-medium group-hover:text-pink-600 transition-colors">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Mais Vendidos</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                image: "https://images.pexels.com/photos/2113855/pexels-photo-2113855.jpeg",
                name: "Base Líquida HD",
                price: "R$ 89,90"
              },
              {
                image: "https://images.pexels.com/photos/2113994/pexels-photo-2113994.jpeg",
                name: "Paleta de Sombras",
                price: "R$ 129,90"
              },
              {
                image: "https://images.pexels.com/photos/2113896/pexels-photo-2113896.jpeg",
                name: "Batom Matte",
                price: "R$ 49,90"
              }
            ].map((product, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden group hover:shadow-lg transition-shadow">
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-pink-600 font-bold text-lg">{product.price}</span>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Limited Offers */}
      <section id="ofertas-limitadas" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Ofertas Limitadas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                name: "Kit Completo Maquiagem",
                originalPrice: "R$ 299,90",
                salePrice: "R$ 199,90",
                discount: "33% OFF"
              },
              {
                name: "Combo Skincare Premium",
                originalPrice: "R$ 399,90",
                salePrice: "R$ 249,90",
                discount: "37% OFF"
              }
            ].map((offer, index) => (
              <div key={index} className="bg-gradient-to-r from-pink-500 to-rose-500 rounded-lg p-8 text-white text-center">
                <div className="inline-block bg-white text-pink-600 px-4 py-2 rounded-full font-bold text-sm mb-4">
                  {offer.discount}
                </div>
                <h3 className="text-xl font-bold mb-4">{offer.name}</h3>
                <div className="mb-6">
                  <span className="text-lg line-through opacity-75">{offer.originalPrice}</span>
                  <span className="text-3xl font-bold ml-2">{offer.salePrice}</span>
                </div>
                <a 
                  href="https://pay.kiwify.com.br/jX1IGYZ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-white text-pink-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  Comprar Agora
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-pink-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Mail className="h-16 w-16 text-pink-600 mx-auto mb-6" />
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Ganhe desconto na primeira compra!
          </h3>
          <p className="text-gray-600 mb-8">
            Cadastre-se e receba ofertas exclusivas, dicas de beleza e novidades em primeira mão
          </p>
          <form onSubmit={handleEmailSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Digite seu e-mail"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500"
              required
            />
            <button
              type="submit"
              className="bg-pink-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-pink-700 transition-colors"
            >
              Quero Receber
            </button>
          </form>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">O que nossos clientes dizem</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Maria Silva",
                review: "Produtos incríveis! A qualidade é excelente e o atendimento é maravilhoso.",
                rating: 5,
                image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg"
              },
              {
                name: "Ana Costa",
                review: "Minha marca favorita! Sempre compro aqui e nunca me decepciono.",
                rating: 5,
                image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg"
              },
              {
                name: "Julia Santos",
                review: "Entrega rápida e produtos de primeira qualidade. Super recomendo!",
                rating: 5,
                image: "https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg"
              }
            ].map((review, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <img 
                    src={review.image} 
                    alt={review.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{review.name}</h4>
                    <div className="flex text-yellow-400">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{review.review}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Truck,
                title: "Frete grátis acima de R$249",
                description: "Entrega gratuita em todo o Brasil"
              },
              {
                icon: RotateCcw,
                title: "Troca garantida",
                description: "30 dias para trocas e devoluções"
              },
              {
                icon: Shield,
                title: "Compra segura",
                description: "Pagamento 100% protegido"
              }
            ].map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-pink-100 rounded-full flex items-center justify-center">
                  <benefit.icon className="h-8 w-8 text-pink-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Palette className="h-8 w-8 text-pink-400 mr-2" />
                <h3 className="text-xl font-bold">BeautyBrand</h3>
              </div>
              <p className="text-gray-400 mb-4">
                Sua beleza, nossa paixão. Produtos de qualidade para realçar sua beleza natural.
              </p>
              <div className="flex space-x-4">
                <Instagram className="h-6 w-6 text-gray-400 hover:text-pink-400 cursor-pointer transition-colors" />
                <Facebook className="h-6 w-6 text-gray-400 hover:text-pink-400 cursor-pointer transition-colors" />
                <Twitter className="h-6 w-6 text-gray-400 hover:text-pink-400 cursor-pointer transition-colors" />
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Produtos</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Maquiagem</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Skincare</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Acessórios</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Kits</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Atendimento</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Central de Ajuda</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Política de Trocas</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Política de Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contato</h4>
              <ul className="space-y-2 text-gray-400">
                <li>WhatsApp: (11) 99999-9999</li>
                <li>Email: contato@beautybrand.com.br</li>
                <li>Seg à Sex: 8h às 18h</li>
                <li>Sáb: 8h às 14h</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 BeautyBrand. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;