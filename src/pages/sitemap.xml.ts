import type { APIRoute } from 'astro'
import { areas } from '../lib/areas'
import { caminhoCanonico } from '../lib/canonical'
import { cabecalhosDoXml, origemPublica, xmlDoSitemap } from '../lib/sitemap'
import { buscarVitrine } from '../lib/vitrine'

export const prerender = false

export const GET: APIRoute = async ({ url }) => {
  const dados = await buscarVitrine()
  const origem = origemPublica(dados.tenant?.url, url.origin)
  const itens = [
    { caminho: caminhoCanonico('/') },
    ...areas.map((area) => ({ caminho: caminhoCanonico(area.rota) })),
    { caminho: caminhoCanonico('/privacidade/') },
  ]
  return new Response(xmlDoSitemap(origem, itens), { headers: cabecalhosDoXml })
}
