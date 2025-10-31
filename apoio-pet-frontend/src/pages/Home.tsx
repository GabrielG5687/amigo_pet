import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import CardAnimal from '../components/CardAnimal';
import petImage from '../assets/pet.jpg';

export default function Home() {
  const [animais, setAnimais] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnimais();
  }, []);

  const loadAnimais = async () => {
    try {
      const response = await api.get('/animals?status=disponivel&limit=6');
      setAnimais(response.data);
    } catch (error) {
      console.error('Erro ao carregar animais:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative text-white py-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${petImage})` }}
      >
        {/* Overlay com gradiente laranja */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary-dark/80"></div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl font-bold mb-6 drop-shadow-lg">Bem-vindo ao PataSolidária 🐾</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto drop-shadow-md">
            Resgatamos, cuidamos e encontramos lares amorosos para animais abandonados.
            Juntos, podemos fazer a diferença!
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/adocao" className="bg-secondary text-white px-8 py-3 rounded-lg font-semibold hover:bg-secondary-dark transition shadow-lg">
              Ver Animais
            </Link>
            <Link to="/doar" className="bg-success text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition shadow-lg">
              Fazer Doação
            </Link>
          </div>
        </div>
      </section>

      {/* Missão */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Nossa Missão</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">🏥</div>
              <h3 className="text-xl font-semibold mb-2">Resgatar</h3>
              <p className="text-gray-600">
                Resgatamos animais em situação de risco e abandono
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">❤️</div>
              <h3 className="text-xl font-semibold mb-2">Cuidar</h3>
              <p className="text-gray-600">
                Oferecemos tratamento veterinário e cuidados necessários
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🏠</div>
              <h3 className="text-xl font-semibold mb-2">Adotar</h3>
              <p className="text-gray-600">
                Encontramos lares responsáveis e amorosos
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Animais Disponíveis */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Animais Disponíveis para Adoção</h2>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          ) : animais.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {animais.map((animal: any) => (
                  <CardAnimal key={animal.id} animal={animal} />
                ))}
              </div>
              <div className="text-center mt-8">
                <Link to="/adocao" className="btn-primary">
                  Ver Todos os Animais
                </Link>
              </div>
            </>
          ) : (
            <p className="text-center text-gray-600">Nenhum animal disponível no momento.</p>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16" style={{ background: 'linear-gradient(135deg, #2A9D8F 0%, #1F7A6F 50%, #F4A261 100%)' }}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6 text-white drop-shadow-lg" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
            Como Você Pode Ajudar? 🐾
          </h2>
          <p className="text-xl mb-12 max-w-2xl mx-auto text-white drop-shadow-md" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}>
            Existem várias formas de contribuir com nossa causa
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Link 
              to="/adocao" 
              className="bg-white rounded-xl p-8 hover:shadow-2xl transition-all transform hover:-translate-y-2 group"
              style={{ color: '#F4A261' }}
            >
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">🐕</div>
              <h3 className="font-bold text-2xl mb-2">Adote</h3>
              <p className="text-sm" style={{ color: '#666666' }}>Dê um lar para um amigo</p>
            </Link>
            <Link 
              to="/doar" 
              className="bg-white rounded-xl p-8 hover:shadow-2xl transition-all transform hover:-translate-y-2 group"
              style={{ color: '#2A9D8F' }}
            >
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">💰</div>
              <h3 className="font-bold text-2xl mb-2">Doe</h3>
              <p className="text-sm" style={{ color: '#666666' }}>Ajude com recursos</p>
            </Link>
            <Link 
              to="/denunciar" 
              className="bg-white rounded-xl p-8 hover:shadow-2xl transition-all transform hover:-translate-y-2 group"
              style={{ color: '#E76F51' }}
            >
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">📢</div>
              <h3 className="font-bold text-2xl mb-2">Denuncie</h3>
              <p className="text-sm" style={{ color: '#666666' }}>Proteja os animais</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
