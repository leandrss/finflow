'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, User, Mail, Lock, LogOut, Trash2, Edit2, Save, X } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/custom/navbar';

export default function PerfilPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState({
    name: '',
    email: ''
  });
  const [editData, setEditData] = useState({
    name: '',
    email: ''
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
      router.push('/login');
      return;
    }

    // Carregar dados do usuário
    const name = localStorage.getItem('userName') || 'Usuário';
    const email = localStorage.getItem('userEmail') || 'usuario@email.com';
    
    setUserData({ name, email });
    setEditData({ name, email });
  }, [router, mounted]);

  const handleSave = () => {
    localStorage.setItem('userName', editData.name);
    localStorage.setItem('userEmail', editData.email);
    setUserData(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData(userData);
    setIsEditing(false);
  };

  const handleLogout = () => {
    if (confirm('Tem certeza que deseja sair?')) {
      localStorage.setItem('isLoggedIn', 'false');
      router.push('/login');
    }
  };

  const handleDeleteAccount = () => {
    if (confirm('ATENÇÃO: Esta ação irá excluir sua conta e todos os dados permanentemente. Deseja continuar?')) {
      if (confirm('Tem certeza absoluta? Esta ação não pode ser desfeita!')) {
        localStorage.clear();
        router.push('/cadastro');
      }
    }
  };

  const userInitials = userData.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20 md:pb-8">
      {/* Header */}
      <header className="bg-gradient-to-br from-cyan-500 to-purple-600 text-white p-6 shadow-lg">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <Link
              href="/"
              className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-2xl font-bold">Perfil</h1>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        {/* Avatar e Info */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800">
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-24 h-24 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
              <span className="text-3xl font-bold text-white">{userInitials}</span>
            </div>
            
            {!isEditing ? (
              <>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-1">
                  {userData.name}
                </h2>
                <p className="text-slate-500 dark:text-slate-400 mb-4">
                  {userData.email}
                </p>
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-2 px-4 py-2 text-cyan-600 dark:text-cyan-400 hover:bg-cyan-50 dark:hover:bg-cyan-900/20 rounded-lg transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                  Editar Perfil
                </button>
              </>
            ) : (
              <div className="w-full max-w-md space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 text-left">
                    Nome
                  </label>
                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 text-left">
                    Email
                  </label>
                  <input
                    type="email"
                    value={editData.email}
                    onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={handleCancel}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    <X className="w-4 h-4" />
                    Cancelar
                  </button>
                  <button
                    onClick={handleSave}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
                  >
                    <Save className="w-4 h-4" />
                    Salvar
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Estatísticas */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4">
            Estatísticas
          </h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                Transações
              </p>
              <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                {JSON.parse(localStorage.getItem('transactions') || '[]').length}
              </p>
            </div>
            
            <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                Categorias
              </p>
              <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                {JSON.parse(localStorage.getItem('categories') || '[]').length}
              </p>
            </div>
          </div>
        </div>

        {/* Configurações */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4">
            Configurações
          </h3>
          
          <div className="space-y-2">
            <button
              onClick={() => alert('Funcionalidade em desenvolvimento')}
              className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left"
            >
              <Lock className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              <div className="flex-1">
                <p className="font-medium text-slate-800 dark:text-slate-100">
                  Alterar Senha
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Atualize sua senha de acesso
                </p>
              </div>
            </button>

            <button
              onClick={() => alert('Funcionalidade em desenvolvimento')}
              className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left"
            >
              <Mail className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              <div className="flex-1">
                <p className="font-medium text-slate-800 dark:text-slate-100">
                  Notificações
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Configure alertas e lembretes
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Ações */}
        <div className="space-y-3">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold rounded-xl hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Sair da Conta
          </button>

          <button
            onClick={handleDeleteAccount}
            className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 font-semibold rounded-xl hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
          >
            <Trash2 className="w-5 h-5" />
            Excluir Conta
          </button>
        </div>
      </div>

      <Navbar />
    </div>
  );
}
