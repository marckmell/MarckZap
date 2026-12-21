'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '../../lib/supabase-client';

export default function CadastroPage() {
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data, error: signUpError } = await supabase.auth.signUp({ email, password });
      if (signUpError) throw signUpError;
      if (!data.user) throw new Error('Cadastro criado. Confirme o e-mail e faça login.');

      // Se a confirmação de e-mail estiver ativa, a sessão pode vir vazia.
      if (!data.session) {
        setError('Conta criada! Confirme o e-mail que enviamos e depois faça login para concluir a empresa.');
        return;
      }

      const { data: company, error: companyError } = await supabase
        .from('companies')
        .insert({ name: companyName })
        .select('id')
        .single();
      if (companyError) throw companyError;

      const { error: profileError } = await supabase.from('profiles').insert({
        id: data.user.id,
        company_id: company.id,
        role: 'admin',
      });
      if (profileError) throw profileError;

      router.push('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao cadastrar');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex h-screen items-center justify-center bg-gray-950">
      <form onSubmit={handleSignup} className="p-8 bg-gray-800 rounded-lg shadow-xl w-96 space-y-4">
        <h2 className="text-2xl font-bold text-white mb-4">Criar conta MARCKZAP</h2>
        <input
          placeholder="Nome da empresa"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          required
          className="w-full p-2 bg-gray-700 rounded text-white"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full p-2 bg-gray-700 rounded text-white"
        />
        <input
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
          className="w-full p-2 bg-gray-700 rounded text-white"
        />
        {error && <p className="text-sm text-amber-400">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 bg-green-600 rounded text-white disabled:opacity-50"
        >
          {loading ? 'Criando...' : 'Criar conta'}
        </button>
        <p className="text-sm text-gray-400 text-center">
          Já tem conta?{' '}
          <Link href="/login" className="text-green-400 hover:underline">
            Entrar
          </Link>
        </p>
      </form>
    </div>
  );
}
