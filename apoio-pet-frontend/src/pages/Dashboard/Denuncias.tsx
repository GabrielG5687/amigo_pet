import { useEffect, useState } from 'react';
import api from '../../services/api';

interface Denuncia {
  id: number;
  tipo: string;
  descricao: string;
  localizacao: string;
  status: string;
  nome_denunciante?: string;
  contato_denunciante?: string;
  created_at: string;
}

export default function Denuncias() {
  const [denuncias, setDenuncias] = useState<Denuncia[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDenuncia, setSelectedDenuncia] = useState<Denuncia | null>(null);

  useEffect(() => {
    loadDenuncias();
  }, []);

  const loadDenuncias = async () => {
    console.log('📋 [Denuncias] Iniciando carregamento...');
    try {
      console.log('📋 [Denuncias] Fazendo requisição GET /denuncias');
      const response = await api.get('/denuncias');
      console.log('📋 [Denuncias] Resposta recebida:', response.data);
      // Garantir que sempre seja um array
      const data = Array.isArray(response.data) ? response.data : [];
      console.log('📋 [Denuncias] Dados processados:', data.length, 'denúncias');
      setDenuncias(data);
    } catch (error: any) {
      console.error('📋 [Denuncias] Erro ao carregar:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status
      });
      setDenuncias([]);
    } finally {
      setLoading(false);
      console.log('📋 [Denuncias] Carregamento finalizado');
    }
  };

  const updateStatus = async (id: number, status: string) => {
    try {
      await api.patch(`/denuncias/${id}`, { status });
      loadDenuncias();
      setSelectedDenuncia(null);
    } catch (error) {
      console.error('Erro ao atualizar status:', error);
      alert('Erro ao atualizar status');
    }
  };

  if (loading) {
    return <div className="text-center py-12">Carregando...</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Gerenciar Denúncias</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lista de Denúncias */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tipo</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Localização</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Data</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {denuncias.map((denuncia) => (
                  <tr key={denuncia.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">{denuncia.tipo}</td>
                    <td className="px-6 py-4">{denuncia.localizacao}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        denuncia.status === 'pendente' ? 'bg-yellow-100 text-yellow-800' :
                        denuncia.status === 'em_analise' ? 'bg-blue-100 text-blue-800' :
                        denuncia.status === 'resolvida' ? 'bg-green-100 text-green-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {denuncia.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      {new Date(denuncia.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => setSelectedDenuncia(denuncia)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        Ver Detalhes
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detalhes da Denúncia */}
        <div className="lg:col-span-1">
          {selectedDenuncia ? (
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-6">
              <h2 className="text-xl font-bold mb-4">Detalhes da Denúncia</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-semibold text-gray-600">Tipo</label>
                  <p className="text-gray-900">{selectedDenuncia.tipo}</p>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-600">Localização</label>
                  <p className="text-gray-900">{selectedDenuncia.localizacao}</p>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-600">Descrição</label>
                  <p className="text-gray-900">{selectedDenuncia.descricao}</p>
                </div>

                {selectedDenuncia.nome_denunciante && (
                  <div>
                    <label className="text-sm font-semibold text-gray-600">Denunciante</label>
                    <p className="text-gray-900">{selectedDenuncia.nome_denunciante}</p>
                  </div>
                )}

                {selectedDenuncia.contato_denunciante && (
                  <div>
                    <label className="text-sm font-semibold text-gray-600">Contato</label>
                    <p className="text-gray-900">{selectedDenuncia.contato_denunciante}</p>
                  </div>
                )}

                <div>
                  <label className="text-sm font-semibold text-gray-600">Status Atual</label>
                  <p className="text-gray-900 capitalize">{selectedDenuncia.status}</p>
                </div>

                <div className="pt-4 border-t">
                  <label className="text-sm font-semibold text-gray-600 block mb-2">
                    Atualizar Status
                  </label>
                  <div className="space-y-2">
                    <button
                      onClick={() => updateStatus(selectedDenuncia.id, 'em_analise')}
                      className="w-full btn-outline text-sm"
                    >
                      Em Análise
                    </button>
                    <button
                      onClick={() => updateStatus(selectedDenuncia.id, 'resolvida')}
                      className="w-full btn-secondary text-sm"
                    >
                      Resolvida
                    </button>
                    <button
                      onClick={() => updateStatus(selectedDenuncia.id, 'arquivada')}
                      className="w-full bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-lg text-sm"
                    >
                      Arquivar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-md p-6 text-center text-gray-500">
              Selecione uma denúncia para ver os detalhes
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
