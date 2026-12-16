import { pedirCurso, ErroCurso } from './curso-conta';
type Identity = {
  initialize(config: {
    client_id: string;
    nonce: string;
    auto_select: boolean;
    callback: (response: { credential: string }) => void;
  }): void;
  renderButton(node: HTMLElement, opts: Record<string, string | number>): void;
};
type Setup =
  | { enabled: false }
  | { enabled: true; linked: true }
  | { enabled: true; clientId: string; nonce: string; username: string | null };
let sdk: Promise<Identity> | undefined;
function carregar() {
  if (!sdk)
    sdk = new Promise<Identity>((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client?hl=pt_BR';
      script.async = true;
      script.onload = () => {
        const id = (window as Window & { google?: { accounts: { id: Identity } } }).google?.accounts.id;
        if (id) resolve(id);
        else reject();
      };
      script.onerror = () => reject();
      document.head.append(script);
    });
  return sdk;
}

export function montarGoogle(
  root: HTMLElement,
  confirmar: (criada: boolean, vinculo: boolean) => Promise<void>,
) {
  const entrar = root.querySelector<HTMLElement>('[data-google-entrar]')!;
  const vincular = root.querySelector<HTMLElement>('[data-google-vincular]')!;
  const senha = vincular.querySelector<HTMLInputElement>('input')!;
  const conectado = root.querySelector<HTMLElement>('[data-google-ativo]')!;
  let atual: string | null | undefined;
  let rodada = 0;
  let enviando = false;
  async function mostrar(usuario: string | null, forcar = false) {
    if (!forcar && atual === usuario) return;
    atual = usuario;
    const ordem = ++rodada;
    entrar.hidden = vincular.hidden = conectado.hidden = true;
    senha.value = '';
    const bloco = usuario ? vincular : entrar;
    const botao = bloco.querySelector<HTMLElement>('[data-google-botao]')!;
    const status = bloco.querySelector<HTMLElement>('[role=status]')!;
    status.textContent = '';
    try {
      const config = await pedirCurso<Setup>('/google/start', 'POST', {});
      if (ordem !== rodada || !config.enabled) return;
      if ('linked' in config) {
        conectado.hidden = !usuario;
        return;
      }
      if (config.username !== usuario) return;
      const google = await carregar();
      if (ordem !== rodada) return;
      bloco.hidden = false;
      botao.replaceChildren();
      google.initialize({
        client_id: config.clientId,
        nonce: config.nonce,
        auto_select: false,
        async callback({ credential }) {
          if (ordem !== rodada || enviando) return;
          if (usuario && senha.value.length < 12) {
            status.textContent = 'Confirme a senha do curso antes de escolher o Google.';
            senha.focus();
            return;
          }
          enviando = true;
          status.textContent = 'Verificando a conta…';
          try {
            const { created } = await pedirCurso<{ created: boolean }>('/google', 'POST', {
              credential,
              ...(usuario ? { username: usuario, password: senha.value } : {}),
            });
            senha.value = '';
            atual = undefined;
            await confirmar(created, !!usuario);
          } catch (e) {
            const msg =
              e instanceof ErroCurso && e.status === 409
                ? 'Confira a conta ativa. Uma conta Google só pode estar vinculada a um usuário.'
                : e instanceof ErroCurso && e.status === 403
                  ? 'Confira a senha do curso e tente de novo.'
                  : e instanceof ErroCurso && e.status === 429
                    ? 'Muitas tentativas. Aguarde alguns minutos.'
                    : 'A verificação expirou ou falhou. Escolha a conta Google de novo.';
            await mostrar(usuario, true);
            status.textContent = msg;
          } finally {
            enviando = false;
          }
        },
      });
      google.renderButton(botao, {
        type: 'standard',
        text: 'continue_with',
        theme: 'outline',
        size: 'large',
        shape: 'rectangular',
        locale: 'pt_BR',
        width: Math.min(372, Math.max(200, root.clientWidth - 66)),
      });
    } catch {
      sdk = undefined;
      atual = undefined;
      bloco.hidden = true;
    }
  }
  return mostrar;
}
