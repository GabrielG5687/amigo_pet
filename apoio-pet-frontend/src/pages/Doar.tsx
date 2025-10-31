import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import api from '../services/api';

interface DoacaoForm {
  valor: number;
  tipo: string;
  nome_doador?: string;
  email_doador?: string;
}

export default function Doar() {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [doacoes, setDoacoes] = useState([]);
  const [totalArrecadado, setTotalArrecadado] = useState(0);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<DoacaoForm>();

  useEffect(() => {
    loadDoacoes();
  }, []);

  const loadDoacoes = async () => {
    try {
      const response = await api.get('/doacoes');
      setDoacoes(response.data);
      
      const total = response.data.reduce((sum: number, doacao: any) => sum + parseFloat(doacao.valor), 0);
      setTotalArrecadado(total);
    } catch (error) {
      console.error('Erro ao carregar doações:', error);
    }
  };

  const onSubmit = async (data: DoacaoForm) => {
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      await api.post('/doacoes', data);
      setSuccess(true);
      reset();
      loadDoacoes();
      setTimeout(() => setSuccess(false), 5000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erro ao processar doação. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Faça uma Doação</h1>
          <p className="text-xl text-gray-600">
            Sua contribuição salva vidas!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Formulário de Doação */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6">Fazer Doação</h2>

            {success && (
              <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
                Doação registrada com sucesso! Muito obrigado! ❤️
              </div>
            )}

            {error && (
              <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tipo de Doação *
                </label>
                <select
                  {...register('tipo', { required: 'Tipo é obrigatório' })}
                  className="input-field"
                >
                  <option value="">Selecione...</option>
                  <option value="dinheiro">Dinheiro</option>
                  <option value="racao">Ração</option>
                  <option value="medicamentos">Medicamentos</option>
                  <option value="outros">Outros</option>
                </select>
                {errors.tipo && (
                  <p className="mt-1 text-sm text-red-600">{errors.tipo.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Valor (R$) *
                </label>
                <input
                  {...register('valor', { 
                    required: 'Valor é obrigatório',
                    min: { value: 1, message: 'Valor mínimo é R$ 1,00' }
                  })}
                  type="number"
                  step="0.01"
                  className="input-field"
                  placeholder="0.00"
                />
                {errors.valor && (
                  <p className="mt-1 text-sm text-red-600">{errors.valor.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome (Opcional)
                </label>
                <input
                  {...register('nome_doador')}
                  type="text"
                  className="input-field"
                  placeholder="Seu nome"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email (Opcional)
                </label>
                <input
                  {...register('email_doador')}
                  type="email"
                  className="input-field"
                  placeholder="seu@email.com"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Processando...' : 'Doar Agora'}
              </button>
            </form>
          </div>

          {/* Informações e Estatísticas */}
          <div className="space-y-6">
            {/* Total Arrecadado */}
            <div className="text-white rounded-lg shadow-md p-8 text-center" style={{ background: 'linear-gradient(to right, #F4A261, #E8904D)' }}>
              <h3 className="text-lg font-semibold mb-2">Total Arrecadado</h3>
              <p className="text-4xl font-bold">
                R$ {totalArrecadado.toFixed(2)}
              </p>
              <p className="mt-2 text-sm opacity-90">
                {doacoes.length} doações recebidas
              </p>
            </div>

            {/* Como Ajudamos */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-xl font-bold mb-4">Como Usamos as Doações</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-2xl mr-3">🏥</span>
                  <div>
                    <strong>Tratamento Veterinário</strong>
                    <p className="text-sm text-gray-600">Consultas, cirurgias e medicamentos</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">🍖</span>
                  <div>
                    <strong>Alimentação</strong>
                    <p className="text-sm text-gray-600">Ração de qualidade para todos os animais</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">🏠</span>
                  <div>
                    <strong>Abrigo</strong>
                    <p className="text-sm text-gray-600">Manutenção e melhorias nas instalações</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">💉</span>
                  <div>
                    <strong>Vacinação</strong>
                    <p className="text-sm text-gray-600">Imunização e prevenção de doenças</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Outras Formas de Ajudar */}
            <div className="bg-secondary-50 border border-secondary-200 rounded-lg p-6">
              <h3 className="text-lg font-bold mb-3">Outras Formas de Ajudar</h3>
              <ul className="space-y-2 text-sm">
                <li>✓ Seja um voluntário</li>
                <li>✓ Adote um animal</li>
                <li>✓ Divulgue nosso trabalho</li>
                <li>✓ Doe ração e medicamentos</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
