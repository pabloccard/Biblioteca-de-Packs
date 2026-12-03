import type { Metadata } from 'next'
import { Urbanist } from 'next/font/google'
import HeroSection from '../provedor/HeroSection'
import EditeSection from '../provedor/EditeSection'
import FaixaSection from '../provedor/FaixaSection'
import FacilEdicaoSection from '../provedor/FacilEdicaoSection'
import SuporteSection from '../provedor/SuporteSection'
import FeedbacksSection from '../provedor/FeedbacksSection'
import NovaOfertaSection from '../provedor/NovaOfertaSection'
import AutoralSection from '../provedor/AutoralSection'
import FaqSection from '../provedor/FaqSection'
import { PacksProvider } from '../provedor/PacksContext'
import { BURGER_CONFIG, getBurgerContent } from './i18n'
import '../provedor/vendas.css'

const urbanist = Urbanist({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-urbanist',
})

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  const isEs = lang === 'es'
  const content = getBurgerContent(lang)
  const ogImage = isEs ? BURGER_CONFIG.ogImages.es : BURGER_CONFIG.ogImages.pt

  return {
    title: content.metadata.title,
    description: content.metadata.description,
    openGraph: {
      title: content.metadata.title,
      description: content.metadata.description,
      siteName: 'Biblioteca de Packs',
      locale: isEs ? 'es_ES' : 'pt_BR',
      type: 'website',
      images: [
        {
          url: ogImage,
          width: 980,
          height: 745,
          alt: content.metadata.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: content.metadata.title,
      description: content.metadata.description,
      images: [ogImage],
    },
  }
}

export default async function BurgerSalesPage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const isEs = lang === 'es'
  const content = getBurgerContent(lang)

  const feedbackCount = isEs
    ? BURGER_CONFIG.esFeedbackCount
    : BURGER_CONFIG.ptFeedbackCount
  const baseFolder = isEs ? '/sales-pages/burger-es' : '/sales-pages/burger'

  const feedbackCards = Array.from(
    { length: feedbackCount },
    (_, i) => `${baseFolder}/feedbacks/feedback-${i + 1}.webp`
  )

  return (
    <PacksProvider
      lang={lang}
      theme="green"
      content={content}
      artesCount={BURGER_CONFIG.artesCount}
      artesFolder={`${baseFolder}/artes`}
      mockupSrc={`${baseFolder}/mockup.webp`}
      facilEdicaoScreenshot={`${baseFolder}/facil-edicao-screenshot.webp`}
      suporteBanner={
        isEs
          ? '/sales-pages/provedor-v2-es/suporte-banner.webp'
          : '/sales-pages/provedor-v2/suporte-banner.webp'
      }
      autoralBg="/sales-pages/provedor-v2/autoral-bg.webp"
      feedbackCards={feedbackCards}
      allowProvedorFallback={false}
    >
      <main
        className={`vendas-page ${isEs ? 'vendas-page--es' : ''} ${urbanist.className} ${urbanist.variable}`}
      >
        <div className="vendas-container">
          {/* 1. HERO (com carrossel de artes integrado) */}
          <HeroSection />

          {/* 2. EDITE ONDE QUISER (Canva e Photoshop) */}
          <EditeSection />

          {/* FAIXA: FÁCIL EDIÇÃO */}
          <FaixaSection text={content.faixaEdicao} variant="light" />

          {/* 3. FÁCIL EDIÇÃO */}
          <FacilEdicaoSection />

          {/* 4. SUPORTE WHATSAPP */}
          <SuporteSection />

          {/* FAIXA: FEEDBACKS */}
          <FaixaSection text={content.faixaFeedbacks} />

          {/* 5. FEEDBACKS */}
          <FeedbacksSection />

          {/* 6. NOVA OFERTA */}
          <NovaOfertaSection />

          {/* FAIXA: CRIAÇÃO 100% AUTORAL */}
          <FaixaSection text={content.faixaAutoral} variant="dark" />

          {/* 7. 100% AUTORAL */}
          <AutoralSection />

          {/* 8. FAQ (Perguntas Frequentes) */}
          <FaqSection />
        </div>
      </main>
    </PacksProvider>
  )
}
