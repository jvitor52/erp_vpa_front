import { create } from "zustand";

interface Usuario {
  id: string;
  nome: string;
  email: string;
  ativo: boolean;
}

interface Empresa {
  id: string;
  nome: string;
  documento: string;
}

interface AuthState {
  token: string | null;

  usuario: Usuario | null;

  empresa: Empresa | null;

  perfis: string[];

  permissoes: string[];

  isAuthenticated: boolean;

  login: (data: {
    token: string;

    usuario: Usuario;

    empresa: Empresa;

    perfis: string[];

    permissoes: string[];
  }) => void;

  logout: () => void;

  carregarSessao: () => void;
}

export const useAuthStore =
  create<AuthState>((set) => ({
    token: null,

    usuario: null,

    empresa: null,

    perfis: [],

    permissoes: [],

    isAuthenticated: false,

    login: (data) => {
      localStorage.setItem(
        "token",
        data.token
      );

      localStorage.setItem(
        "usuario",
        JSON.stringify(data.usuario)
      );

      localStorage.setItem(
        "empresa",
        JSON.stringify(data.empresa)
      );

      localStorage.setItem(
        "perfis",
        JSON.stringify(data.perfis)
      );

      localStorage.setItem(
        "permissoes",
        JSON.stringify(data.permissoes)
      );

      set({
        token: data.token,

        usuario: data.usuario,

        empresa: data.empresa,

        perfis: data.perfis,

        permissoes: data.permissoes,

        isAuthenticated: true,
      });
    },

    logout: () => {
      localStorage.clear();

      set({
        token: null,

        usuario: null,

        empresa: null,

        perfis: [],

        permissoes: [],

        isAuthenticated: false,
      });
    },

    carregarSessao: () => {
      const token =
        localStorage.getItem("token");

      const usuario =
        localStorage.getItem("usuario");

      const empresa =
        localStorage.getItem("empresa");

      const perfis =
        localStorage.getItem("perfis");

      const permissoes =
        localStorage.getItem("permissoes");

      if (!token) {
        return;
      }

      set({
        token,

        usuario: usuario
          ? JSON.parse(usuario)
          : null,

        empresa: empresa
          ? JSON.parse(empresa)
          : null,

        perfis: perfis
          ? JSON.parse(perfis)
          : [],

        permissoes: permissoes
          ? JSON.parse(permissoes)
          : [],

        isAuthenticated: true,
      });
    },
  }));