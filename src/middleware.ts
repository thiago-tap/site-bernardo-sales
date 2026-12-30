import { defineMiddleware } from 'astro:middleware'
import { destinoRedirectBarraFinal } from './lib/canonical'

export const onRequest = defineMiddleware((context, next) => {
  const destino = destinoRedirectBarraFinal(
    context.request.method,
    context.url.pathname,
    context.url.search,
  )
  if (destino) return context.redirect(destino, 301)
  return next()
})
