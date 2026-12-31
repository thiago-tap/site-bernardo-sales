import { areas } from './areas'
import { origemPublica } from './sitemap'

const METODOS_COM_REDIRECT = new Set(['GET', 'HEAD'])
const PAGINAS_INTERNAS_SEM_BARRA = new Set([
  ...areas.map((area) => area.rota.replace(/\/$/, '')),
  '/privacidade',
])

/** Caminho da página com barra inicial e final, sem query nem hash. */
export function caminhoCanonico(caminho: string): string {
  const semQuery = caminho.split(/[?#]/, 1)[0] || '/'
  if (semQuery.startsWith('//')) return '/'
  const comBarraInicial = semQuery.startsWith('/') ? semQuery : `/${semQuery}`
  if (comBarraInicial === '/') return '/'
  return comBarraInicial.endsWith('/') ? comBarraInicial : `${comBarraInicial}/`
}

/** URL absoluta e autorreferente, no mesmo domínio oficial do sitemap. */
export function urlCanonica(
  urlDoTenant: string | undefined,
  origemDoPedido: string,
  caminho: string,
): string {
  const origem = origemPublica(urlDoTenant, origemDoPedido).replace(/\/+$/, '')
  return `${origem}${caminhoCanonico(caminho)}`
}

/**
 * 301 da página interna sem barra final para a versão com barra.
 * Só as rotas conhecidas entram; arquivos, endpoints, POST e caminhos `//` ficam de fora.
 */
export function destinoRedirectBarraFinal(
  metodo: string,
  caminho: string,
  busca = '',
): string | undefined {
  if (!METODOS_COM_REDIRECT.has(metodo.toUpperCase())) return undefined
  if (!PAGINAS_INTERNAS_SEM_BARRA.has(caminho)) return undefined
  const query = busca && !busca.startsWith('?') ? `?${busca}` : busca
  return `${caminho}/${query}`
}
