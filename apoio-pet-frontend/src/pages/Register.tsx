import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import api from '../services/api';

interface RegisterForm {
  email: string;
  nome: string;
  senha: string;
  confirmarSenha: string;
  role: 'voluntario' | 'admin';
  telefone: string;
}

export default function Register() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const { register, handleSubmit, watch, control, formState: { errors } } = useForm<RegisterForm>({
    defaultValues: {
      role: 'voluntario'
    }
  });

  const senha = watch('senha');

  const formatPhoneNumber = (value: string) => {
    // Remove tudo que não é número
    const numbers = value.replace(/\D/g, '');
    
    // Aplica a máscara
    if (numbers.length <= 2) {
      return numbers;
    } else if (numbers.length <= 6) {
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
    } else if (numbers.length <= 10) {
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 6)}-${numbers.slice(6)}`;
    } else {
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`;
    }
  };

  const onSubmit = async (data: RegisterForm) => {
    setLoading(true);
    setError('');
    setSuccess(false);
    
    try {
      const { confirmarSenha, ...registerData } = data;
      
      await api.post('/auth/register', registerData);
      
      setSuccess(true);
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erro ao criar conta. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-text">Criar Conta</h2>
          <p className="mt-2 text-text-light">Junte-se ao PataSolidária</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 border border-details/20">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {error && (
              <div className="alert-error">
                {error}
              </div>
            )}

            {success && (
              <div className="alert-success">
                Conta criada com sucesso! Redirecionando para login...
              </div>
            )}

            <div>
              <label htmlFor="nome" className="block text-sm font-medium text-text mb-2">
                Nome Completo
              </label>
              <input
                {...register('nome', { 
                  required: 'Nome é obrigatório',
                  minLength: {
                    value: 3,
                    message: 'Nome deve ter no mínimo 3 caracteres'
                  }
                })}
                type="text"
                className="input-field"
                placeholder="João Silva"
              />
              {errors.nome && (
                <p className="mt-1 text-sm text-error">{errors.nome.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-text mb-2">
                Email
              </label>
              <input
                {...register('email', { 
                  required: 'Email é obrigatório',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Email inválido'
                  }
                })}
                type="email"
                className="input-field"
                placeholder="seu@email.com"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-error">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="telefone" className="block text-sm font-medium text-text mb-2">
                Telefone
              </label>
              <Controller
                name="telefone"
                control={control}
                rules={{
                  required: 'Telefone é obrigatório',
                  validate: (value) => {
                    const numbers = value.replace(/\D/g, '');
                    return numbers.length === 10 || numbers.length === 11 || 'Telefone inválido';
                  }
                }}
                render={({ field: { onChange, value } }) => (
                  <input
                    type="tel"
                    className="input-field"
                    placeholder="(11) 98765-4321"
                    value={value || ''}
                    onChange={(e) => {
                      const formatted = formatPhoneNumber(e.target.value);
                      onChange(formatted);
                    }}
                    maxLength={15}
                  />
                )}
              />
              {errors.telefone && (
                <p className="mt-1 text-sm text-error">{errors.telefone.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="senha" className="block text-sm font-medium text-text mb-2">
                Senha
              </label>
              <input
                {...register('senha', { 
                  required: 'Senha é obrigatória',
                  minLength: {
                    value: 6,
                    message: 'Senha deve ter no mínimo 6 caracteres'
                  }
                })}
                type="password"
                className="input-field"
                placeholder="••••••••"
              />
              {errors.senha && (
                <p className="mt-1 text-sm text-error">{errors.senha.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="confirmarSenha" className="block text-sm font-medium text-text mb-2">
                Confirmar Senha
              </label>
              <input
                {...register('confirmarSenha', { 
                  required: 'Confirmação de senha é obrigatória',
                  validate: value => value === senha || 'As senhas não coincidem'
                })}
                type="password"
                className="input-field"
                placeholder="••••••••"
              />
              {errors.confirmarSenha && (
                <p className="mt-1 text-sm text-error">{errors.confirmarSenha.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="role" className="block text-sm font-medium text-text mb-2">
                Tipo de Conta
              </label>
              <select
                {...register('role')}
                className="input-field"
              >
                <option value="voluntario">Voluntário</option>
                <option value="admin">Administrador</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading || success}
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Criando conta...' : 'Criar Conta'}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-text-light">
            <p>
              Já tem uma conta?{' '}
              <Link to="/login" className="text-primary font-semibold hover:text-primary-dark">
                Fazer login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
