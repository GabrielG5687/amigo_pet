import { useEffect, useState } from 'react';
import api from '../../services/api';

interface Doacao {
  id: number;
  tipo: string;
  valor: number;
  nome_doador?: string;
  email_doador?: string;
  created_at: string;
}

export default function Doacoes() {
  const [doacoes, setDoacoes] = useState<Doacao[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    count: 0,
    thisMonth: 0,
  });

  useEffect(() => {
    loadDoacoes();
  }, []);

  const loadDoacoes = async () => {
    console.log('💰 [Doacoes] Iniciando carregamento...');
    try {
      console.log('💰 [Doacoes] Fazendo requisição GET /doacoes');
      const response = await api.get('/doacoes');
      console.log('💰 [Doacoes] Resposta recebida:', response.data);
      // Garantir que sempre seja um array
      const data = Array.isArray(response.data) ? response.data : [];
      console.log('💰 [Doacoes] Dados processados:', data.length, 'doações');
      setDoacoes(data);
      calculateStats(data);
    } catch (error: any) {
      console.error('💰 [Doacoes] Erro ao carregar:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status
      });
      setDoacoes([]);
      setStats({ total: 0, count: 0, thisMonth: 0 });
    } finally {
      setLoading(false);
      console.log('💰 [Doacoes] Carregamento finalizado');
    }
  };

  const calculateStats = (doacoes: Doacao[]) => {
    if (!Array.isArray(doacoes) || doacoes.length === 0) {
      setStats({ total: 0, count: 0, thisMonth: 0 });
      return;
    }

    const total = doacoes.reduce((sum, d) => sum + parseFloat(d.valor.toString()), 0);
    const count = doacoes.length;
    
    const now = new Date();
    const thisMonth = doacoes
      .filter(d => {
        const date = new Date(d.created_at);
        return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
      })
      .reduce((sum, d) => sum + parseFloat(d.valor.toString()), 0);

    setStats({ total, count, thisMonth });
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        <p className="mt-4 text-text-light">Carregando doações...</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Gerenciar Doações</h1>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="text-white rounded-lg shadow-md p-6" style={{ background: 'linear-gradient(to right, #F4A261, #E8904D)' }}>
          <h3 className="text-lg font-semibold mb-2">Total Arrecadado</h3>
          <p className="text-3xl font-bold">R$ {stats.total.toFixed(2)}</p>
        </div>

        <div className="text-white rounded-lg shadow-md p-6" style={{ background: 'linear-gradient(to right, #F4A261, #E8904D)' }}>
          <h3 className="text-lg font-semibold mb-2">Total de Doações</h3>
          <p className="text-3xl font-bold">{stats.count}</p>
        </div>

        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-2">Este Mês</h3>
          <p className="text-3xl font-bold">R$ {stats.thisMonth.toFixed(2)}</p>
        </div>
      </div>

      {/* Tabela de Doações */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Data</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tipo</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Valor</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Doador</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {doacoes.length > 0 ? (
              doacoes.map((doacao) => (
              <tr key={doacao.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  {new Date(doacao.created_at).toLocaleDateString('pt-BR')}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">
                    {doacao.tipo}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap font-semibold text-green-600">
                  R$ {parseFloat(doacao.valor.toString()).toFixed(2)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {doacao.nome_doador || 'Anônimo'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {doacao.email_doador || '-'}
                </td>
              </tr>
            ))
            ) : (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                  Nenhuma doação registrada ainda.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
