import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../services/api';

interface Animal {
  id: number;
  nome: string;
  especie: string;
  raca?: string;
  idade?: number;
  status: string;
  descricao?: string;
  foto_url?: string;
}

export default function Animais() {
  const [animais, setAnimais] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const { register, handleSubmit, reset, setValue } = useForm<Animal>();

  useEffect(() => {
    loadAnimais();
  }, []);

  const loadAnimais = async () => {
    console.log('🐾 [Animais] Iniciando carregamento...');
    try {
      console.log('🐾 [Animais] Fazendo requisição GET /animals');
      const response = await api.get('/animals');
      console.log('🐾 [Animais] Resposta recebida:', response.data);
      // Garantir que sempre seja um array
      const data = Array.isArray(response.data) ? response.data : [];
      console.log('🐾 [Animais] Dados processados:', data.length, 'animais');
      setAnimais(data);
    } catch (error: any) {
      console.error('🐾 [Animais] Erro ao carregar:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status
      });
      setAnimais([]);
    } finally {
      setLoading(false);
      console.log('🐾 [Animais] Carregamento finalizado');
    }
  };

  const onSubmit = async (data: Animal) => {
    try {
      if (editingId) {
        await api.patch(`/animals/${editingId}`, data);
      } else {
        await api.post('/animals', data);
      }
      loadAnimais();
      handleCancel();
    } catch (error) {
      console.error('Erro ao salvar animal:', error);
      alert('Erro ao salvar animal');
    }
  };

  const handleEdit = (animal: Animal) => {
    setEditingId(animal.id);
    Object.keys(animal).forEach((key) => {
      setValue(key as keyof Animal, animal[key as keyof Animal]);
    });
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Tem certeza que deseja excluir este animal?')) return;
    
    try {
      await api.delete(`/animals/${id}`);
      loadAnimais();
    } catch (error) {
      console.error('Erro ao excluir animal:', error);
      alert('Erro ao excluir animal');
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    reset();
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        <p className="mt-4 text-text-light">Carregando animais...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Gerenciar Animais</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-primary"
        >
          {showForm ? 'Cancelar' : '+ Novo Animal'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">
            {editingId ? 'Editar Animal' : 'Novo Animal'}
          </h2>
          <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Nome *</label>
              <input {...register('nome', { required: true })} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Espécie *</label>
              <select {...register('especie', { required: true })} className="input-field">
                <option value="">Selecione...</option>
                <option value="cachorro">Cachorro</option>
                <option value="gato">Gato</option>
                <option value="outros">Outros</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Raça</label>
              <input {...register('raca')} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Idade</label>
              <input {...register('idade')} type="number" className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Status *</label>
              <select {...register('status', { required: true })} className="input-field">
                <option value="disponivel">Disponível</option>
                <option value="adotado">Adotado</option>
                <option value="tratamento">Em Tratamento</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">URL da Foto</label>
              <input {...register('foto_url')} className="input-field" />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-2">Descrição</label>
              <textarea {...register('descricao')} rows={3} className="input-field" />
            </div>
            <div className="col-span-2 flex gap-2">
              <button type="submit" className="btn-primary">Salvar</button>
              <button type="button" onClick={handleCancel} className="btn-outline">
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nome</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Espécie</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Raça</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Idade</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {animais.length > 0 ? (
              animais.map((animal) => (
                <tr key={animal.id}>
                  <td className="px-6 py-4 whitespace-nowrap">{animal.nome}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{animal.especie}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{animal.raca || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{animal.idade || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      animal.status === 'disponivel' ? 'bg-green-100 text-green-800' :
                      animal.status === 'adotado' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {animal.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => handleEdit(animal)}
                      className="text-blue-600 hover:text-blue-800 mr-3"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(animal.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                  Nenhum animal cadastrado. Clique em "+ Novo Animal" para adicionar.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
