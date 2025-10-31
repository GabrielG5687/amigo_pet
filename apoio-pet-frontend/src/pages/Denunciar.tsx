import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import api from '../services/api';

interface DenunciaForm {
  tipo: string;
  descricao: string;
  localizacao: string;
  nome_denunciante?: string;
  contato_denunciante?: string;
}

interface Denuncia {
  id: string;
  tipo: string;
  descricao: string;
  localizacao: string;
  status: string;
  created_at: string;
}

export default function Denunciar() {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [denuncias, setDenuncias] = useState<Denuncia[]>([]);
  const [loadingList, setLoadingList] = useState(true);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<DenunciaForm>();

  useEffect(() => {
    loadDenuncias();
  }, []);

  const loadDenuncias = async () => {
    console.log('📋 [Denunciar] Carregando lista de denúncias...');
    try {
      const response = await api.get('/denuncias');
      console.log('📋 [Denunciar] Denúncias carregadas:', response.data);
      const data = Array.isArray(response.data) ? response.data : [];
      setDenuncias(data);
    } catch (err) {
      console.error('📋 [Denunciar] Erro ao carregar denúncias:', err);
      setDenuncias([]);
    } finally {
      setLoadingList(false);
    }
  };

  const onSubmit = async (data: DenunciaForm) => {
    console.log('📢 [Denunciar] Iniciando envio de denúncia:', data);
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      console.log('📢 [Denunciar] Fazendo POST /denuncias');
      const response = await api.post('/denuncias', data);
      console.log('📢 [Denunciar] Denúncia enviada com sucesso:', response.data);
      setSuccess(true);
      reset();
      loadDenuncias(); // Recarrega a lista
      setTimeout(() => setSuccess(false), 5000);
    } catch (err: any) {
      console.error('📢 [Denunciar] Erro ao enviar:', {
        message: err.message,
        response: err.response?.data,
        status: err.response?.status
      });
      setError(err.response?.data?.message || 'Erro ao enviar denúncia. Tente novamente.');
    } finally {
      setLoading(false);
      console.log('📢 [Denunciar] Envio finalizado');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pendente':
        return 'bg-yellow-100 text-yellow-800';
      case 'em_analise':
        return 'bg-blue-100 text-blue-800';
      case 'resolvida':
        return 'bg-green-100 text-green-800';
      case 'arquivada':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pendente':
        return 'Pendente';
      case 'em_analise':
        return 'Em Análise';
      case 'resolvida':
        return 'Resolvida';
      case 'arquivada':
        return 'Arquivada';
      default:
        return status;
    }
  };

  return (
    <div className="min-h-screen py-12" style={{ backgroundColor: '#FFF8F0' }}>
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4" style={{ color: '#333333' }}>Denunciar Maus-Tratos</h1>
          <p className="text-xl" style={{ color: '#666666' }}>
            Ajude-nos a proteger os animais. Sua denúncia é importante!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Formulário de Denúncia */}
          <div className="bg-white rounded-lg shadow-md p-8 border border-details/20">
            {success && (
              <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
                Denúncia enviada com sucesso! Obrigado por ajudar os animais.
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
                  Tipo de Denúncia *
                </label>
                <select
                  {...register('tipo', { required: 'Tipo é obrigatório' })}
                  className="input-field"
                >
                  <option value="">Selecione...</option>
                  <option value="maus-tratos">Maus-tratos</option>
                  <option value="abandono">Abandono</option>
                  <option value="animal-ferido">Animal Ferido</option>
                  <option value="outros">Outros</option>
                </select>
                {errors.tipo && (
                  <p className="mt-1 text-sm text-red-600">{errors.tipo.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Localização *
                </label>
                <input
                  {...register('localizacao', { required: 'Localização é obrigatória' })}
                  type="text"
                  className="input-field"
                  placeholder="Endereço ou ponto de referência"
                />
                {errors.localizacao && (
                  <p className="mt-1 text-sm text-red-600">{errors.localizacao.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descrição *
                </label>
                <textarea
                  {...register('descricao', {
                    required: 'Descrição é obrigatória',
                    minLength: {
                      value: 20,
                      message: 'Descrição deve ter no mínimo 20 caracteres'
                    }
                  })}
                  rows={5}
                  className="input-field"
                  placeholder="Descreva detalhadamente a situação..."
                />
                {errors.descricao && (
                  <p className="mt-1 text-sm text-red-600">{errors.descricao.message}</p>
                )}
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4">Informações do Denunciante (Opcional)</h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nome
                    </label>
                    <input
                      {...register('nome_denunciante')}
                      type="text"
                      className="input-field"
                      placeholder="Seu nome (opcional)"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Contato
                    </label>
                    <input
                      {...register('contato_denunciante')}
                      type="text"
                      className="input-field"
                      placeholder="Telefone ou email (opcional)"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-sm text-yellow-800">
                  <strong>Importante:</strong> Todas as denúncias são tratadas com seriedade e confidencialidade.
                  Você pode fazer uma denúncia anônima.
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Enviando...' : 'Enviar Denúncia'}
              </button>
            </form>
          </div>

          {/* Lista de Denúncias */}
          <div className="bg-white rounded-lg shadow-md p-8 border border-details/20">
            <h2 className="text-2xl font-bold mb-6" style={{ color: '#333333' }}>
              Denúncias Recentes
            </h2>

            {loadingList ? (
              <div className="text-center py-8">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2" style={{ borderColor: '#F4A261' }}></div>
                <p className="mt-4" style={{ color: '#666666' }}>Carregando...</p>
              </div>
            ) : denuncias.length > 0 ? (
              <div className="space-y-4 max-h-[600px] overflow-y-auto">
                {denuncias.map((denuncia) => (
                  <div key={denuncia.id} className="border rounded-lg p-4" style={{ borderColor: 'rgba(141, 110, 99, 0.2)' }}>
                    <div className="flex justify-between items-start mb-2">
                      <span className={`px-3 py-1 text-xs rounded-full font-medium ${getStatusColor(denuncia.status)}`}>
                        {getStatusLabel(denuncia.status)}
                      </span>
                      <span className="text-sm" style={{ color: '#666666' }}>
                        {new Date(denuncia.created_at).toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                    <h3 className="font-semibold mb-1" style={{ color: '#333333' }}>
                      {denuncia.tipo.charAt(0).toUpperCase() + denuncia.tipo.slice(1).replace('-', ' ')}
                    </h3>
                    <p className="text-sm mb-2" style={{ color: '#666666' }}>
                      📍 {denuncia.localizacao}
                    </p>
                    <p className="text-sm line-clamp-2" style={{ color: '#666666' }}>
                      {denuncia.descricao}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8" style={{ color: '#666666' }}>
                <p>Nenhuma denúncia registrada ainda.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
