interface Animal {
  id: number;
  nome: string;
  especie: string;
  raca?: string;
  idade?: number;
  status: string;
  foto_url?: string;
  descricao?: string;
}

interface CardAnimalProps {
  animal: Animal;
}

export default function CardAnimal({ animal }: CardAnimalProps) {
  const statusColors = {
    disponivel: 'bg-green-100 text-green-800',
    adotado: 'bg-blue-100 text-blue-800',
    tratamento: 'bg-yellow-100 text-yellow-800',
  };

  const statusLabels = {
    disponivel: 'Disponível',
    adotado: 'Adotado',
    tratamento: 'Em Tratamento',
  };

  return (
    <div className="card">
      <div className="relative">
        <img
          src={animal.foto_url || 'https://via.placeholder.com/400x300?text=Sem+Foto'}
          alt={animal.nome}
          className="w-full h-48 object-cover rounded-lg mb-4"
        />
        <span className={`absolute top-2 right-2 px-3 py-1 rounded-full text-xs font-semibold ${statusColors[animal.status as keyof typeof statusColors]}`}>
          {statusLabels[animal.status as keyof typeof statusLabels]}
        </span>
      </div>

      <h3 className="text-xl font-bold text-gray-800 mb-2">{animal.nome}</h3>
      
      <div className="space-y-1 text-sm text-gray-600 mb-4">
        <p><span className="font-semibold">Espécie:</span> {animal.especie}</p>
        {animal.raca && <p><span className="font-semibold">Raça:</span> {animal.raca}</p>}
        {animal.idade && <p><span className="font-semibold">Idade:</span> {animal.idade} anos</p>}
      </div>

      {animal.descricao && (
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{animal.descricao}</p>
      )}

      {animal.status === 'disponivel' && (
        <button className="btn-primary w-full">
          Quero Adotar
        </button>
      )}
    </div>
  );
}
