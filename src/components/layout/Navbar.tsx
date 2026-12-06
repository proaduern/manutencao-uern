'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut, User as UserIcon, Shield, ChevronDown, LayoutGrid } from 'lucide-react';
import BarraImpersonacaoAdmin from './BarraImpersonacaoAdmin';

interface NavbarProps {
  user?: {
    id?: string;
    nome?: string;
    email?: string;
    role?: any;
    matricula?: string | null;
    unidadeNome?: string | null;
  } | null;
}

export default function Navbar({ user }: NavbarProps) {
  const router = useRouter();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [authData, setAuthData] = useState<{ user?: any; realUser?: any } | null>(null);

  useEffect(() => {
    async function loadAuth() {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const data = await res.json();
          setAuthData(data);
        }
      } catch (e) {
        // Ignora erro silencioso
      }
    }
    loadAuth();
  }, []);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/login');
      router.refresh();
    } catch (e) {
      console.error(e);
      setLoggingOut(false);
    }
  };

  const formatRole = (role?: string) => {
    if (!role) return '';
    const rolesMap: Record<string, string> = {
      ADMIN: 'Administração PROAD',
      GESTOR_CONTRATO: 'Gestão do Contrato',
      FISCAL_ADM: 'Fiscalização Administrativa',
      FISCAL_TECNICO: 'Fiscalização Técnica',
      FISCAL_SETORIAL: 'Fiscalização Setorial',
      DEMANDANTE: 'Unidade Demandante',
      EMPRESA: 'Empresa Contratada',
      TECNICO_SOBE: 'Técnico SOBE',
    };
    return rolesMap[role] || role;
  };

  const currentUser = user || authData?.user;
  const realUser = authData?.realUser;
  const nomeExibicao = currentUser?.nome || 'Usuário';
  const emailExibicao = currentUser?.email || '';
  const roleExibicao = currentUser?.role || '';
  const inicial = nomeExibicao.charAt(0).toUpperCase() || 'U';

  return (
    <>
      {realUser && (
        <BarraImpersonacaoAdmin sessaoReal={realUser} sessaoAtual={currentUser} />
      )}
      <header className="sticky top-0 z-30 h-[54px] bg-[#353C7C] border-b-[2.5px] border-[#009FDF] px-4 md:px-6 flex items-center justify-between gap-4 text-white shadow-md">
        <div className="flex items-center gap-3.5 shrink-0">
          <a href="/" className="flex flex-col items-start leading-none group">
            <img
              src="/logo-uern-branca.png"
              alt="UERN"
              className="h-[19px] w-auto object-contain transition-opacity group-hover:opacity-90"
            />
            <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.13em] text-[#C7E8FA] whitespace-nowrap">
              Manutenção Predial
            </span>
          </a>
          <div className="hidden h-7 w-px bg-white/20 md:block" />
          <span className="hidden md:inline-block text-xs font-semibold text-white/90 whitespace-nowrap">
            Pró-Reitoria de Administração (PROAD)
          </span>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="https://portal-proad.vercel.app/hub"
            className="hidden sm:inline-flex h-8 items-center gap-1.5 px-2.5 rounded-lg text-[11.5px] font-bold text-white bg-white/10 hover:bg-white/20 border border-white/25 transition whitespace-nowrap"
            title="Ir para o Hub Central de Sistemas PROAD"
          >
            <LayoutGrid className="w-3.5 h-3.5 text-[#7DD3FC]" />
            <span>Portal PROAD</span>
          </a>

          {currentUser?.unidadeNome && (
            <span className="hidden lg:inline-flex h-8 items-center px-2.5 rounded-lg text-[11px] font-semibold bg-[#1F294D]/70 text-[#C7E8FA] border border-white/20 max-w-[200px] truncate">
              {currentUser.unidadeNome}
            </span>
          )}

          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex h-[34px] items-center gap-2 pl-1.5 pr-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 transition-colors text-left cursor-pointer"
            >
              <div className="w-6 h-6 rounded-md bg-[#009FDF] text-white flex items-center justify-center font-bold text-[10px]">
                {inicial}
              </div>
              <div className="hidden sm:block leading-tight">
                <span className="max-w-[140px] truncate text-[11.5px] font-bold text-white block">
                  {nomeExibicao}
                </span>
                <span className="max-w-[140px] truncate text-[9.5px] text-[#C7E8FA] block">
                  {formatRole(roleExibicao)}
                </span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-white/75" />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-slate-200 py-1.5 z-50 text-slate-800">
                <div className="px-4 py-2 border-b border-slate-100">
                  <p className="text-xs font-semibold text-slate-800 truncate">{nomeExibicao}</p>
                  <p className="text-[11px] text-slate-500 truncate">{emailExibicao}</p>
                  <p className="text-[10px] text-[#353C7C] font-medium mt-1">{formatRole(roleExibicao)}</p>
                </div>

                <a
                  href="https://portal-proad.vercel.app/hub"
                  className="w-full flex items-center space-x-2 px-4 py-2 text-xs text-blue-700 hover:bg-blue-50 transition-colors"
                >
                  <LayoutGrid className="w-4 h-4" />
                  <span>Voltar ao Portal PROAD</span>
                </a>

                <button
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="w-full flex items-center space-x-2 px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>{loggingOut ? 'Saindo...' : 'Sair da conta'}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
