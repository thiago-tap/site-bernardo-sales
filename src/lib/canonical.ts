import { origemPublica } from './sitemap'

const METODOS_COM_REDIRECT = new Set(['GET', 'HEAD'])

/** Caminho da página com barra inicial e final, sem query nem hash. */
export function caminhoCanonico(caminho: string): string {
  const semQuery = caminho.split(/[?#]/, 1)[0] || '/'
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

function ultimoSegmento(caminho: string): string {
  const partes = caminho.split('/').filter(Boolean)
  return partes[partes.length - 1] || ''
}

function pareceArquivo(caminho: string): boolean {
  return ultimoSegmento(caminho).includes('.')
}

/**
 * 301 da página interna sem barra final para a versão com barra.
 * Arquivos, endpoints com extensão e métodos que não são GET/HEAD ficam de fora.
 */
export function destinoRedirectBarraFinal(
  metodo: string,
  caminho: string,
  busca = '',
): string | undefined {
  if (!METODOS_COM_REDIRECT.has(metodo.toUpperCase())) return undefined
  if (!caminho.startsWith('/') || caminho === '/' || caminho.endsWith('/')) return undefined
  if (pareceArquivo(caminho)) return undefined
  const query = busca && !busca.startsWith('?') ? `?${busca}` : busca
  return `${caminho}/${query}`
}
