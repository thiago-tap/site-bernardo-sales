import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { caminhoCanonico, destinoRedirectBarraFinal, urlCanonica } from './canonical'
import { xmlDoSitemap } from './sitemap'

const paginas = [
  '/',
  '/familia/',
  '/inventario-e-sucessoes/',
  '/imoveis/',
  '/nacionalidade-e-vistos/',
  '/privacidade/',
] as const

describe('canonical', () => {
  it('monta URL absoluta com barra final e sem query', () => {
    assert.equal(
      urlCanonica(
        'https://bernardo-sales.estudiosites.com.br/',
        'https://outro.exemplo/',
        '/familia?utm=1',
      ),
      'https://bernardo-sales.estudiosites.com.br/familia/',
    )
    assert.equal(
      urlCanonica(undefined, 'https://bernardo-sales.estudiosites.com.br', '/'),
      'https://bernardo-sales.estudiosites.com.br/',
    )
    assert.equal(
      urlCanonica('https://dominio-proprio.example', 'https://bernardo-sales.estudiosites.com.br', '/privacidade'),
      'https://dominio-proprio.example/privacidade/',
    )
  })

  it('usa o mesmo caminho do sitemap em todas as páginas', () => {
    const xml = xmlDoSitemap(
      'https://bernardo-sales.estudiosites.com.br',
      paginas.map((caminho) => ({ caminho })),
    )
    for (const caminho of paginas) {
      const canonica = urlCanonica(
        'https://bernardo-sales.estudiosites.com.br',
        'https://pedido.exemplo',
        caminho,
      )
      assert.equal(caminhoCanonico(caminho), caminho)
      assert.match(xml, new RegExp(`<loc>${canonica.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</loc>`))
    }
  })
})

describe('redirect de barra final', () => {
  it('redireciona páginas internas sem barra e preserva a query', () => {
    assert.equal(destinoRedirectBarraFinal('GET', '/familia', '?utm=1'), '/familia/?utm=1')
    assert.equal(destinoRedirectBarraFinal('HEAD', '/privacidade', ''), '/privacidade/')
    assert.equal(
      destinoRedirectBarraFinal('GET', '/inventario-e-sucessoes', 'ref=nav'),
      '/inventario-e-sucessoes/?ref=nav',
    )
  })

  it('não mexe na home, em arquivos, endpoints nem em POST', () => {
    assert.equal(destinoRedirectBarraFinal('GET', '/', ''), undefined)
    assert.equal(destinoRedirectBarraFinal('GET', '/familia/', ''), undefined)
    assert.equal(destinoRedirectBarraFinal('GET', '/sitemap.xml', ''), undefined)
    assert.equal(destinoRedirectBarraFinal('GET', '/robots.txt', ''), undefined)
    assert.equal(destinoRedirectBarraFinal('GET', '/favicon.png', ''), undefined)
    assert.equal(destinoRedirectBarraFinal('GET', '/marca/icone-192.png', ''), undefined)
    assert.equal(destinoRedirectBarraFinal('POST', '/familia', '?x=1'), undefined)
    assert.equal(destinoRedirectBarraFinal('GET', '/nao-existe', ''), undefined)
    assert.equal(destinoRedirectBarraFinal('GET', '//evil.example', ''), undefined)
  })
})
