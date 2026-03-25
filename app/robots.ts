import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: 'Yandex',
        disallow: ['/sign',
          '/cart',
          '/?*',
          '/%',
          '/*.aspx',
          '/*.cfm',
          '/*.html',
          '/*?context=',
          '/amp/'],
        allow: '/catalog/*/?page='
      },
      {
        userAgent: 'Googlebot',
        disallow: ['/sign',
          '/cart',
          '/?*',
          '/%',
          '/*.aspx',
          '/*.cfm',
          '/*.html',
          '/*?context=',
          '/amp/'],
        allow: '/catalog/*/?page='
      },
      {
        userAgent: 'WebZIP',
        disallow: '/'
      },
      {
        userAgent: 'Teleport Pro',
        disallow: '/'
      },
      {
        userAgent: 'WebSnake',
        disallow: '/'
      },
      {
        userAgent: 'psbot',
        disallow: '/'
      },
      {
        userAgent: 'ia_archiver',
        disallow: '/'
      },
      {
        userAgent: '*',
        disallow: ['/sign',
          '/cart',
          '/?*',
          '/%',
          '/*.aspx',
          '/*.cfm',
          '/*.html',
          '/*?context=',
          '/amp/'],
        allow: '/catalog/*/?page='
      },
    ],
    sitemap: ["https://qlixmed.kz/sitemap.xml", "https://qlixmed.kz/product/sitemap.xml", "https://qlixmed.kz/catalog/sitemap.xml"],
  }
}
