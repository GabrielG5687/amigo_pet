export default function Sobre() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Sobre o Apoio Pet</h1>
          <p className="text-xl text-gray-600">
            Conheça nossa história e missão
          </p>
        </div>

        <div className="space-y-8">
          {/* Nossa História */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-4 text-primary-600">Nossa História</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              O Apoio Pet nasceu em 2020 com o objetivo de resgatar, cuidar e encontrar lares amorosos 
              para animais abandonados e em situação de risco. Começamos com um pequeno grupo de 
              voluntários apaixonados por animais e, hoje, somos uma organização reconhecida que já 
              ajudou centenas de animais.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Nossa equipe é formada por veterinários, voluntários dedicados e pessoas que acreditam 
              que todo animal merece uma segunda chance. Trabalhamos incansavelmente para garantir 
              que cada animal resgatado receba os cuidados necessários e encontre uma família responsável.
            </p>
          </div>

          {/* Missão, Visão e Valores */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-4xl mb-3">🎯</div>
              <h3 className="text-xl font-bold mb-3 text-primary-600">Missão</h3>
              <p className="text-gray-700 text-sm">
                Resgatar, reabilitar e encontrar lares amorosos para animais abandonados, 
                promovendo a adoção responsável e o bem-estar animal.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-4xl mb-3">👁️</div>
              <h3 className="text-xl font-bold mb-3 text-primary-600">Visão</h3>
              <p className="text-gray-700 text-sm">
                Ser referência em proteção animal, criando uma sociedade mais consciente 
                e responsável em relação aos animais.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-4xl mb-3">💎</div>
              <h3 className="text-xl font-bold mb-3 text-primary-600">Valores</h3>
              <p className="text-gray-700 text-sm">
                Compaixão, responsabilidade, transparência, respeito à vida e 
                comprometimento com o bem-estar animal.
              </p>
            </div>
          </div>

          {/* Números */}
          <div className="text-white rounded-lg shadow-md p-8" style={{ background: 'linear-gradient(to right, #F4A261, #E8904D)' }}>
            <h2 className="text-2xl font-bold mb-6 text-center">Nossos Números</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">500+</div>
                <div className="text-sm opacity-90">Animais Resgatados</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">350+</div>
                <div className="text-sm opacity-90">Adoções Realizadas</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">50+</div>
                <div className="text-sm opacity-90">Voluntários Ativos</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">4</div>
                <div className="text-sm opacity-90">Anos de Atuação</div>
              </div>
            </div>
          </div>

          {/* O Que Fazemos */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6 text-primary-600">O Que Fazemos</h2>
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-2xl mr-4">🚑</span>
                <div>
                  <h3 className="font-semibold mb-1">Resgate de Emergência</h3>
                  <p className="text-gray-700 text-sm">
                    Atendemos denúncias de maus-tratos e resgatamos animais em situação de risco.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-2xl mr-4">🏥</span>
                <div>
                  <h3 className="font-semibold mb-1">Tratamento Veterinário</h3>
                  <p className="text-gray-700 text-sm">
                    Oferecemos atendimento veterinário completo, incluindo cirurgias e tratamentos.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-2xl mr-4">🏠</span>
                <div>
                  <h3 className="font-semibold mb-1">Adoção Responsável</h3>
                  <p className="text-gray-700 text-sm">
                    Realizamos um processo criterioso de adoção para garantir o bem-estar dos animais.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-2xl mr-4">📚</span>
                <div>
                  <h3 className="font-semibold mb-1">Educação e Conscientização</h3>
                  <p className="text-gray-700 text-sm">
                    Promovemos campanhas educativas sobre posse responsável e bem-estar animal.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Como Ajudar */}
          <div className="bg-secondary-50 border border-secondary-200 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-6 text-center">Como Você Pode Ajudar</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl mb-3">🐕</div>
                <h3 className="font-semibold mb-2">Adote</h3>
                <p className="text-sm text-gray-700">
                  Dê um lar para um animal que precisa
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">💰</div>
                <h3 className="font-semibold mb-2">Doe</h3>
                <p className="text-sm text-gray-700">
                  Contribua financeiramente ou com materiais
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">🤝</div>
                <h3 className="font-semibold mb-2">Voluntarie-se</h3>
                <p className="text-sm text-gray-700">
                  Doe seu tempo e ajude diretamente
                </p>
              </div>
            </div>
          </div>

          {/* Contato */}
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Entre em Contato</h2>
            <div className="space-y-2 text-gray-700">
              <p>📧 contato@apoiopet.org</p>
              <p>📱 (11) 98765-4321</p>
              <p>📍 São Paulo, SP</p>
              <p className="mt-4">
                <strong>Horário de Atendimento:</strong><br />
                Segunda a Sexta: 9h às 18h<br />
                Sábado: 9h às 13h
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
