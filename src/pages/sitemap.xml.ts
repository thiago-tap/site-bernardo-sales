import type { APIRoute } from 'astro'
import { areas } from '../lib/areas'
import { cabecalhosDoXml, origemPublica, xmlDoSitemap } from '../lib/sitemap'
import { buscarVitrine } from '../lib/vitrine'

export const prerender = false

export const GET: APIRoute = async ({ url }) => {
  const dados = await buscarVitrine()
  const origem = origemPublica(dados.tenant?.url, url.origin)
  const itens = [{ caminho: '/' }, ...areas.map((area) => ({ caminho: area.rota })), { caminho: '/privacidade/' }]
  return new Response(xmlDoSitemap(origem, itens), { headers: cabecalhosDoXml })
}
