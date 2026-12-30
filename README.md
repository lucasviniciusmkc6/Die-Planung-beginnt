# Metas 2027 — Rumo a 2028

Painel pessoal de metas (finanças, vocabulário & oratória, treinos, água e peso) hospedado estaticamente no GitHub Pages, com os dados salvos em uma planilha privada no Google Drive de cada usuário.

## Arquivos do projeto

- `index.html` — aplicativo principal
- `config.js` — contém o `CLIENT_ID` do Google Cloud (é público por natureza, pode ir para o repositório)
- `manifest.webmanifest` — manifesto PWA
- `sw.js` — service worker para cache da casca do app
- `icon-192.png` e `icon-512.png` — ícones do PWA
- `vendor/` — Tailwind CSS e ícones Lucide guardados no projeto, em versões fixas
- `privacidade.html` — política de privacidade exigida pelo Google para publicar o app
- `gerar-icones.html` — utilitário local que gerou os dois ícones (opcional)
- `.gitignore` — impede o envio de backups `.json` e outros arquivos pessoais

## 1. Ícones PWA

Já estão incluídos. Para gerar de novo, abra `gerar-icones.html` no navegador, baixe os dois arquivos e salve na raiz do repositório.

## 2. Configurar o Google Cloud (uma vez)

1. Acesse [Google Cloud Console](https://console.cloud.google.com) e crie um projeto.
2. Em **APIs e serviços > Biblioteca**, ative **Google Sheets API** e **Google Drive API**.
3. Em **Google Auth Platform**, preencha o nome do app e os e-mails de contato. Escolha o público **Externo**.
4. Em **Acesso a dados**, adicione somente o escopo `https://www.googleapis.com/auth/drive.file`.
5. Em **Clientes**, crie um cliente OAuth do tipo **Aplicativo da Web**.
6. Em **Origens JavaScript autorizadas**, adicione:
   - `https://SEU-USUARIO.github.io` (sem barra no final e sem o nome do repositório)
   - `http://localhost`
   - `http://localhost:8000`
7. Deixe **URIs de redirecionamento autorizados** vazio (o modelo de token em popup não usa).
8. Copie o **ID do cliente** e cole em `config.js` no lugar de `COLE_AQUI.apps.googleusercontent.com`. **Nunca use nem envie `client_secret`.**
9. Em **Público-alvo**, clique em **Publicar app** (em modo de teste, apenas contas cadastradas conseguem entrar).

## 3. Testar localmente

Abrir `index.html` com dois cliques (`file://`) não funciona com o login do Google. Suba um servidor local na pasta do projeto:

```bash
python -m http.server 8000
```

Depois acesse <http://localhost:8000> (use `localhost`, não `127.0.0.1`).

## 4. Publicar no GitHub Pages

1. Crie um repositório **público** e vazio no GitHub (no plano gratuito, o Pages só funciona em repositório público).
2. Envie os arquivos do projeto para a branch `main`. **Nunca envie backups `.json` com dados reais.**
3. No repositório, vá em **Settings > Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**, branch `main` e pasta `/ (root)`.
5. Acesse `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## 5. Migrar dados do app antigo

1. No app antigo, clique em **Exportar Backup (JSON)**.
2. No app novo, entre com sua conta Google e clique em **Importar Backup**.

## Limitações conhecidas

- O login do Google vale cerca de 1 hora. Depois disso, o app pede para tocar em **Reconectar**; as alterações pendentes continuam na fila enquanto a página estiver aberta.
- Alterações pendentes ficam só na memória: fechar a página antes de sincronizar descarta o que não foi salvo.
- Se dois aparelhos mudarem o mesmo valor (por exemplo, a água do dia) quase ao mesmo tempo, vale a última gravação.
