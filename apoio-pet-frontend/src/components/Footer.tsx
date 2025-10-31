export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <span className="text-2xl mr-2">🐾</span>
              Apoio Pet
            </h3>
            <p className="text-gray-300">
              Dedicados a resgatar, cuidar e encontrar lares amorosos para animais abandonados.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li><a href="/adocao" className="text-gray-300 hover:text-primary-400 transition">Adoção</a></li>
              <li><a href="/denunciar" className="text-gray-300 hover:text-primary-400 transition">Denunciar</a></li>
              <li><a href="/doar" className="text-gray-300 hover:text-primary-400 transition">Doar</a></li>
              <li><a href="/sobre" className="text-gray-300 hover:text-primary-400 transition">Sobre</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <ul className="space-y-2 text-gray-300">
              <li>📧 contato@apoiopet.org</li>
              <li>📱 (11) 98765-4321</li>
              <li>📍 São Paulo, SP</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Apoio Pet. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
