import type { ProvedorContent } from '../provedor/i18n'

export const BURGER_CONFIG = {
  artesCount: 24,
  ptFeedbackCount: 6,
  esFeedbackCount: 5,
  ogImages: {
    pt: '/sales-pages/burger/cover.png',
    es: '/sales-pages/burger-es/cover.png',
  },
} as const

export const BURGER_I18N: Record<'pt' | 'es', ProvedorContent> = {
  pt: {
    metadata: {
      title: 'Pack de Artes para Hamburgueria | Artes Editáveis',
      description:
        'Pack de Artes Editáveis para Hamburgueria. Um pacote completo pronto para você abrir no celular ou computador, colocar a sua logo, seus lanches e preços e baixar para postar em menos de 5 minutos.',
    },
    hero: {
      badge: 'Pack Hamburgueria',
      titleBefore: 'Pack de Artes',
      titleMid: 'editáveis para',
      titleHighlight: 'Hamburgueria',
      titleHighlight2: '',
      subtitle:
        'Um pacote completo pronto para você abrir no celular ou computador, colocar a sua logo, seus lanches e preços e baixar para postar em menos de 5 minutos.',
      desc: 'A parte mais pesada do design já foi resolvida para você. Toda a direção visual, equilíbrio de cores e organização de informações já estão prontos: basta aplicar suas informações, baixar e postar.',
    },
    edite: {
      badge: 'Edite onde quiser',
      titleBefore: 'Arquivos prontos',
      titleFor: 'para',
      highlight1: 'Canva e',
      highlight2: 'Photoshop.',
      desc: 'Não precisa ser designer nem instalar programas pesados: pelo Canva, você altera combos, preços, cardápio, logo e demais informações em poucos cliques, direto no celular ou computador. E caso você ou sua equipe queiram fazer edições mais complexas, os arquivos originais para Photoshop também vão inclusos.',
    },
    faixaEdicao: 'FÁCIL EDIÇÃO • FÁCIL EDIÇÃO • FÁCIL EDIÇÃO • FÁCIL EDIÇÃO • FÁCIL EDIÇÃO',
    faixaFeedbacks: 'FEEDBACKS • FEEDBACKS • FEEDBACKS • FEEDBACKS • FEEDBACKS',
    faixaAutoral: 'CRIAÇÃO 100% AUTORAL • CRIAÇÃO 100% AUTORAL • CRIAÇÃO 100% AUTORAL',
    facilEdicao: {
      badge: 'Fácil edição',
      titleBefore: 'Tudo organizado',
      highlight1: 'e pronto para',
      highlight2: 'você alterar.',
      desc: 'Você não precisa perder tempo procurando onde clicar. Como todas as camadas já estão organizadas, basta selecionar o que você quer editar, substituir pelas informações da sua hamburgueria e salvar a arte.',
    },
    suporte: {
      badge: 'Precisa de ajuda?',
      title: 'Suporte direto pelo WhatsApp',
      desc: 'Nada de robôs ou e-mails sem resposta. Se surgir qualquer dúvida para acessar as artes, inserir a sua logo ou editar suas informações, você fala diretamente com a gente no WhatsApp para resolver na hora.',
    },
    feedbacks: {
      badge: 'Quem comprou, aprovou',
      title: 'O que dizem as hamburguerias que já usam o pack',
      desc: 'Quem já usa nossos pacotes no dia a dia sabe que na prática não tem segredo nem perda de tempo: você recebe o acesso na hora, coloca os dados da sua hamburgueria em poucos cliques e já bota as artes para rodar.',
    },
    oferta: {
      badge: 'Oferta especial',
      titleBefore: 'Garanta o pack',
      titleMid: 'com desconto',
      highlight: 'por tempo limitado',
      benefits: [
        '24 artes prontas para editar',
        '24 legendas prontas inclusas',
        'Use no Canva ou Photoshop',
        'Suporte direto no WhatsApp',
        'Acesso imediato e vitalício',
        '7 dias de garantia total',
      ],
      priceOld: 'de <s>R$ 67,90</s> por',
      priceCurrent: 'R$ 37,90',
      priceUnique: 'pagamento único',
      ctaText: 'Quero meu pack agora',
      checkoutUrl: 'https://pay.hotmart.com/S106732020D?checkoutMode=10',
      selos: {
        segura: 'Compra\nSegura',
        privacidade: 'Privacidade\nProtegida',
        garantia: 'Garantia\n7 Dias',
      },
    },
    autoral: {
      badge: 'Criação 100% autoral',
      titleBefore: 'Feito do zero',
      titleBy: 'por um designer',
      highlight: 'especialista em hamburguerias.',
      intro: 'Prazer, meu nome é ',
      name: 'Pablo ',
      desc: 'e sou o designer por trás de todas as artes desta página. Aqui você não está comprando um pacote genérico de revenda com artes catadas da internet: cada peça deste pack foi desenhada do zero por mim, pensando especificamente no que faz uma hamburgueria dar água na boca, chamar atenção no feed e vender mais combos na sua cidade, desde a iluminação e o destaque das ofertas até a organização limpa das camadas para facilitar a sua edição.',
    },
    faq: {
      badge: 'Tire suas dúvidas',
      title: 'Perguntas Frequentes',
      items: [
        {
          question: 'Preciso pagar o Canva Pro para conseguir editar as artes?',
          answer:
            'Não. Você consegue abrir as imagens, alterar textos, lanches, combos, preços, inserir a sua logo e etc usando a conta gratuita do Canva, tanto pelo computador quanto pelo celular.',
        },
        {
          question: 'Quais informações eu consigo alterar nas artes?',
          answer:
            'Você consegue alterar qualquer informação nas artes: headlines, nomes e preços dos lanches, combos, textos de apoio, fotos, logomarca, número de WhatsApp, horário de funcionamento, etc.',
        },
        {
          question: 'Como funcionam as legendas prontas?',
          answer:
            'Cada arte do pacote já acompanha uma legenda estruturada para o tema daquele post. Basta copiar o texto, preencher com os dados da sua hamburgueria e colar na hora de publicar.',
        },
        {
          question: 'Em quanto tempo recebo o material após o pagamento?',
          answer:
            'Pagando via PIX ou Cartão de Crédito, a liberação é imediata. Assim que o pagamento é confirmado, você recebe no seu e-mail o acesso à área de membros onde contém todo o material (Canva, Photoshop e legendas).',
        },
        {
          question: 'O pagamento é único ou tem alguma mensalidade?',
          answer:
            'O pagamento é único. Não há mensalidades nem taxas extras, e o seu acesso aos arquivos é vitalício para usar e atualizar suas promoções sempre que precisar.',
        },
      ],
    },
  },
  es: {
    metadata: {
      title: 'Pack de Plantillas para Hamburgueserías | Diseños Editables',
      description:
        'Pack de plantillas editables para hamburgueserías. Un paquete completo listo para abrir desde tu celular o computadora, agregar tu logo, tus combos y precios, y descargar para publicar en pocos clics.',
    },
    hero: {
      badge: 'Pack Hamburguesería',
      titleBefore: 'Pack de Plantillas',
      titleMid: 'editables para',
      titleHighlight: 'Hamburgueserías',
      titleHighlight2: '',
      subtitle:
        'Un paquete completo listo para abrir desde tu celular o computadora, agregar tu logo, tus combos y precios, y descargar para publicar en pocos clics.',
      desc: 'El trabajo pesado del diseño ya está resuelto. La dirección visual, la armonía de colores y la organización de la información ya están listas: solo tienes que ingresar tus datos, descargar y publicar.',
    },
    edite: {
      badge: 'Edita donde prefieras',
      titleBefore: 'Edita desde tu ',
      titleFor: 'celular o PC,',
      highlight1: 'directamente',
      highlight2: ' en Canva.',
      desc: 'No necesitas una computadora potente ni programas complicados. Solo abre los archivos desde la aplicación en tu celular o desde el navegador de tu computadora, agrega los datos de tu hamburguesería y descarga los diseños listos para publicar.',
    },
    faixaEdicao: 'FÁCIL EDICIÓN • FÁCIL EDICIÓN • FÁCIL EDICIÓN • FÁCIL EDICIÓN • FÁCIL EDICIÓN',
    faixaFeedbacks: 'TESTIMONIOS • TESTIMONIOS • TESTIMONIOS • TESTIMONIOS • TESTIMONIOS',
    faixaAutoral: 'DISEÑO 100% ORIGINAL • DISEÑO 100% ORIGINAL • DISEÑO 100% ORIGINAL',
    facilEdicao: {
      badge: 'Fácil edición',
      titleBefore: 'Todo organizado',
      highlight1: 'y listo para',
      highlight2: 'que lo edites.',
      desc: 'No pierdas tiempo buscando qué elemento modificar. Como todas las capas están perfectamente ordenadas, solo tienes que seleccionar lo que deseas cambiar, colocar los datos de tu hamburguesería y guardar tu diseño.',
    },
    suporte: {
      badge: 'Necesitas ayuda?',
      title: 'Soporte directo por WhatsApp',
      desc: 'Sin bots ni correos que nadie responde. Si tienes alguna duda para acceder a las plantillas, subir tu logo o editar la información, nos escribes directamente por WhatsApp y lo resolvemos al instante.',
    },
    feedbacks: {
      badge: 'Aprobado por quienes ya lo usan',
      title: 'Lo que opinan las hamburgueserías que ya usan el pack',
      desc: 'Quienes ya utilizan nuestros packs en su día a día saben que no hay complicaciones ni pérdida de tiempo: recibes acceso inmediato, colocas los datos de tu negocio en pocos clics y ya tienes todo listo para publicar.',
    },
    oferta: {
      badge: 'Oferta especial',
      titleBefore: 'Llévate el pack',
      titleMid: 'con descuento',
      highlight: 'por tiempo limitado',
      benefits: [
        '24 plantillas listas para editar',
        '24 textos listos para publicar',
        'Compatible con Canva y Photoshop',
        'Soporte directo por WhatsApp',
        'Acceso inmediato y de por vida',
        'Garantía total de 7 días',
      ],
      priceOld: 'de <s>US$ 19.98</s> a',
      priceCurrent: 'US$ 9.99',
      priceUnique: 'pago único',
      ctaText: 'Quiero mi pack ahora',
      checkoutUrl: 'https://pay.hotmart.com/D106815726I?checkoutMode=10&offDiscount=FELIZNAVIDAD',
      selos: {
        segura: 'Compra\nSegura',
        privacidade: 'Privacidad\nProtegida',
        garantia: 'Garantía\n7 Días',
      },
    },
    autoral: {
      badge: 'Diseño 100% original',
      titleBefore: 'Creado desde cero',
      titleBy: 'por un diseñador',
      highlight: 'especialista en hamburgueserías.',
      intro: 'Mucho gusto, mi nombre es ',
      name: 'Pablo ',
      desc: 'y soy el diseñador detrás de cada pieza de esta página. Aquí no estás comprando un paquete genérico de reventa con plantillas sacadas de internet: cada diseño de este pack fue creado desde cero por mí, pensando específicamente en lo que hace que una hamburguesería abra el apetito, llame la atención y venda más combos en su ciudad, desde la iluminación y el protagonismo de las promociones hasta la organización limpia de las capas para facilitar tu edición.',
    },
    faq: {
      badge: 'Resuelve tus dudas',
      title: 'Preguntas Frecuentes',
      items: [
        {
          question: '¿Necesito pagar Canva Pro para poder editar las plantillas?',
          answer:
            'No. Puedes abrir las plantillas, cambiar textos, hamburguesas, combos, precios, agregar tu logo y mucho más utilizando la cuenta gratuita de Canva, tanto desde tu computadora como desde tu celular.',
        },
        {
          question: '¿Qué información puedo modificar en las plantillas?',
          answer:
            'Puedes editar toda la información clave: titulares, nombres y precios de tus hamburguesas, combos, textos complementarios, fotos, logotipo, número de WhatsApp y cualquier otro dato de tu negocio.',
        },
        {
          question: '¿Cómo funcionan los textos listos para publicar?',
          answer:
            'Cada plantilla del paquete incluye un texto redactado específicamente para el tema de esa publicación. Solo tienes que copiarlo, completar los datos de tu hamburguesería y pegarlo al momento de publicar.',
        },
        {
          question: '¿En cuánto tiempo recibo el material después del pago?',
          answer:
            'Al pagar con tarjeta de crédito u otro método de confirmación inmediata, la entrega es al instante. Apenas se confirma el pago, recibes por correo electrónico el acceso al área de miembros donde encontrarás todo el material.',
        },
        {
          question: '¿Es un pago único o tiene alguna suscripción mensual?',
          answer:
            'Es un pago único. No existen mensualidades ni cargos adicionales, y tu acceso a los archivos es de por vida para que los uses y actualices tus promociones siempre que lo necesites.',
        },
      ],
    },
  },
}

export function getBurgerContent(lang?: string): ProvedorContent {
  if (lang === 'es') return BURGER_I18N.es
  return BURGER_I18N.pt
}
