import type { FormEvent } from "react";
import { useState } from "react";

import {
    Box,
    Button,
    Paper,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

export default function Login() {
  const [empresa, setEmpresa] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(
    e: FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    try {
      setLoading(true);

      console.log({
        empresa,
        email,
        senha,
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box
      component="main"
      sx={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        background:
          "linear-gradient(135deg,#1565C0,#0D47A1)",
      }}
    >
      {/* Painel esquerdo */}

      <Box
        component="section"
        sx={{
          flex: 1,
          display: {
            xs: "none",
            md: "flex",
          },
          flexDirection: "column",
          justifyContent: "center",
          p: 8,
          color: "#FFF",
        }}
      >
        <Typography
          component="h1"
          variant="h2"
          sx={{
            fontWeight: 700,
          }}
        >
          ERP VPA
        </Typography>

        <Typography
          component="h2"
          variant="h5"
          sx={{
            mt: 2,
            opacity: 0.9,
          }}
        >
          Sistema de Gestão Empresarial
        </Typography>

        <Typography
          component="p"
          sx={{
            mt: 5,
            fontSize: 20,
          }}
        >
          ✓ Financeiro
        </Typography>

        <Typography
          component="p"
          sx={{
            mt: 1,
            fontSize: 20,
          }}
        >
          ✓ Estoque
        </Typography>

        <Typography
          component="p"
          sx={{
            mt: 1,
            fontSize: 20,
          }}
        >
          ✓ Vendas
        </Typography>

        <Typography
          component="p"
          sx={{
            mt: 1,
            fontSize: 20,
          }}
        >
          ✓ Clientes
        </Typography>

        <Typography
          component="p"
          sx={{
            mt: 1,
            fontSize: 20,
          }}
        >
          ✓ Produtos
        </Typography>

        <Typography
          component="p"
          sx={{
            mt: 6,
            opacity: 0.8,
          }}
        >
          Plataforma completa para gestão
          empresarial.
        </Typography>
      </Box>

      {/* Formulário */}

      <Box
        component="section"
        sx={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: 3,
        }}
      >
        <Paper
          elevation={10}
          sx={{
            width: "100%",
            maxWidth: 450,
            borderRadius: 4,
            p: 5,
          }}
        >
          <Stack spacing={3}>
            <Box
              component="div"
              sx={{
                textAlign: "center",
              }}
            >
              <Box
                component="div"
                sx={{
                  width: 80,
                  height: 80,
                  borderRadius: "50%",
                  backgroundColor: "#1565C0",
                  color: "#FFF",
                  mx: "auto",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontWeight: 700,
                  fontSize: 24,
                }}
              >
                ERP
              </Box>

              <Typography
                component="h2"
                variant="h4"
                sx={{
                  fontWeight: 700,
                  mt: 2,
                }}
              >
                Bem-vindo
              </Typography>

              <Typography
                component="p"
                variant="body1"
                color="text.secondary"
              >
                Entre com suas credenciais
              </Typography>
            </Box>

            <Box
              component="form"
              onSubmit={handleLogin}
            >
              <Stack spacing={2}>
                <TextField
                  fullWidth
                  label="Empresa"
                  value={empresa}
                  onChange={(e) =>
                    setEmpresa(
                      e.target.value
                    )
                  }
                />

                <TextField
                  fullWidth
                  label="E-mail"
                  type="email"
                  value={email}
                  onChange={(e) =>
                    setEmail(
                      e.target.value
                    )
                  }
                />

                <TextField
                  fullWidth
                  label="Senha"
                  type="password"
                  value={senha}
                  onChange={(e) =>
                    setSenha(
                      e.target.value
                    )
                  }
                />

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={loading}
                  sx={{
                    height: 55,
                    mt: 1,
                    borderRadius: 2,
                    fontSize: 18,
                    textTransform: "none",
                  }}
                >
                  {loading
                    ? "Entrando..."
                    : "Entrar"}
                </Button>
              </Stack>
            </Box>

            <Typography
              component="p"
              variant="body2"
              sx={{
                textAlign: "center",
              }}
              color="text.secondary"
            >
              ERP VPA © 2026
            </Typography>
          </Stack>
        </Paper>
      </Box>
    </Box>
  );
}