import { useEffect, useState } from 'react';
import api from '../services/api';
import CardAnimal from '../components/CardAnimal';

export default function Adocao() {
  const [animais, setAnimais] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtro, setFiltro] = useState('disponivel');

  useEffect(() => {
    loadAnimais();
  }, [filtro]);

  const loadAnimais = async () => {
    setLoading(true);
    try {
      const response = await api.get(`/animals?status=${filtro}`);
      setAnimais(response.data);
    } catch (error) {
      console.error('Erro ao carregar animais:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Animais para Adoção</h1>
          <p className="text-xl text-gray-600">
            Encontre seu novo melhor amigo
          </p>
        </div>

        {/* Filtros */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-lg border border-gray-300 bg-white p-1">
            <button
              onClick={() => setFiltro('disponivel')}
              className={`px-6 py-2 rounded-md transition ${
                filtro === 'disponivel'
                  ? 'bg-primary-500 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Disponíveis
            </button>
            <button
              onClick={() => setFiltro('adotado')}
              className={`px-6 py-2 rounded-md transition ${
                filtro === 'adotado'
                  ? 'bg-primary-500 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Adotados
            </button>
            <button
              onClick={() => setFiltro('tratamento')}
              className={`px-6 py-2 rounded-md transition ${
                filtro === 'tratamento'
                  ? 'bg-primary-500 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Em Tratamento
            </button>
          </div>
        </div>

        {/* Lista de Animais */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : animais.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {animais.map((animal: any) => (
              <CardAnimal key={animal.id} animal={animal} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">Nenhum animal encontrado com este status.</p>
          </div>
        )}
      </div>
    </div>
  );
}
