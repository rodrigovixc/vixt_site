import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'pt-BR' | 'pt-PT' | 'es-ES' | 'en';

export interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const languageLabels: Record<Language, string> = {
  'pt-BR': '🇧🇷 PT-BR',
  'pt-PT': '🇵🇹 PT-PT',
  'es-ES': '🇪🇸 ES-ES',
  'en': '🇬🇧 EN'
};

const translations: Record<Language, Record<string, string>> = {
  'pt-BR': {
    // Nav
    'nav.solutions': 'Soluções',
    'nav.tech': 'Tecnologia',
    'nav.company': 'Empresa',
    'nav.contact': 'Contato',
    'nav.cta': 'Iniciar Projeto',
    
    // Hero
    'hero.title': 'Elimine Ineficiências. Maximize Resultados.',
    'hero.subtitle': 'Desenvolvemos software sob medida, automações e integrações de alta precisão com rigor estético e técnico para transformar gargalos operacionais em lucratividade.',
    'hero.cta': 'Iniciar Diagnóstico',

    // Dashboard
    'dash.title': 'VIXT INTEGRATION ENGINE v2.4',
    'dash.active': 'Console Ativo',
    'dash.tab.overview': 'Visão Geral',
    'dash.tab.latency': 'Métricas de Latência',
    'dash.tab.security': 'Integridade & Segurança',
    'dash.stats.success': 'Taxa de Sucesso',
    'dash.stats.latency': 'Latência Média',
    'dash.stats.volume': 'Volume Semanal',
    'dash.stats.uptime': 'Uptime Real',
    'dash.statusActive': 'Status: Ativo',
    'dash.chartTitle': 'Fluxo Computacional',

    // Pillars
    'pillars.tag': 'Princípios Operacionais',
    'pillars.title': 'Pilares da Vixt Technology',
    'pillars.desc': 'Nosso trabalho é pautado por fundamentos rigorosos que priorizam resultados concretos e parcerias transparentes.',
    'pillars.p1.title': 'Transparência',
    'pillars.p1.desc': 'Processos claros, comunicação honesta e alinhamento constante com o cliente. Eliminamos ruídos para evitar retrabalhos e construir relações de confiança absoluta.',
    'pillars.p2.title': 'Compromisso',
    'pillars.p2.desc': 'O tempo das pessoas é tratado como valioso. Palavra dada significa responsabilidade, respeito aos prazos e uma entrega consistente e resiliente.',
    'pillars.p3.title': 'Adaptabilidade',
    'pillars.p3.desc': 'Capacidade de aprender rápido, responder com inteligência às flutuações de mercado e evoluir as soluções tecnológicas conforme as demandas mudam.',
    'pillars.p4.title': 'Otimização do Invisível',
    'pillars.p4.desc': 'Foco obsessivo em mapear e sanar gargalos operacionais ocultos: processos manuais lentos, tarefas burocráticas repetitivas e pequenas ineficiências que, em escala, provocam grandes perdas financeiras.',
    'pillars.p5.title': 'Desenhado para o Coração do Negócio',
    'pillars.p5.desc': 'A tecnologia serve unicamente para fortalecer as competências centrais da sua empresa. Antes de construir uma única linha de código, analisamos detalhadamente sua operação e metas comerciais.',

    // Philosophy
    'philosophy.title': 'Engenharia Focada em Longevidade',
    'philosophy.desc': 'Cada detalhe de nosso desenvolvimento reflete um compromisso inabalável com a estabilidade, facilidade de manutenção e eficiência operacional.',
    'philosophy.tab.modular': 'Estrutura Modular',
    'philosophy.tab.efficiency': 'Eficiência Computacional',
    'philosophy.tab.clarity': 'Clareza Operacional',
    'philosophy.content.modular.title': 'Independência Tecnológica e Facilidade de Mudança',
    'philosophy.content.modular.desc': 'Estruturamos sistemas onde as regras do seu negócio ficam totalmente isoladas de provedores e ferramentas externas. Caso precise alterar o gateway de pagamento (como o Asaas) ou o sistema de comunicação no futuro, a transição é executada de forma rápida e segura, sem necessidade de reescrever o núcleo do software.',
    'philosophy.content.efficiency.title': 'Eficiência de Recursos e Infraestrutura Otimizada',
    'philosophy.content.efficiency.desc': 'Substituímos arquiteturas ociosas por microsserviços sob demanda otimizados para AWS e Google Cloud (GCP). Ao configurar auto-scaling preciso e instâncias serverless (como AWS Lambda e Cloud Run), evitamos que você pague por processamento não utilizado. O resultado é uma redução drástica de até 70% nos custos de nuvem, mantendo a performance impecável durante picos massivos de tráfego.',
    'philosophy.content.clarity.title': 'Redução de Erros Operacionais e Foco na Experiência',
    'philosophy.content.clarity.desc': 'Telas complexas geram lentidão e erros manuais de operação. Desenhamos interfaces limpas e de alta velocidade focadas nas ações cruciais da equipe e do cliente. Ao remover ruídos visuais e encurtar fluxos de trabalho, garantimos agilidade operacional e produtividade máxima.',

    // Cases
    'cases.tag': 'Casos de Sucesso',
    'cases.title': 'Tecnologia Aplicada à Resolução de Problemas Reais',
    'cases.desc': 'Ajudamos empresas a eliminar ineficiências operacionais, reduzir custos abusivos e ganhar escala por meio de engenharia de software sob medida.',
    'cases.factory.title': 'Otimização de Custos e Automação',
    'cases.factory.desc': 'O cliente enfrentava um custo de R$ 0,55 por mensagem de notificação enviada para seus 700 alunos (pelo menos 3 envios mensais). A Vixt redesenhou o sistema de comunicação, eliminando essa cobrança por completo e transformando o software em um canal de rentabilidade direta.',
    'cases.factory.metricCost': 'De R$ 1.200 de custo para R$ 130',
    'cases.factory.metricSavings': 'Economia de mais de 800%',
    'cases.crecies.title': 'Escala e Arquitetura em Laravel',
    'cases.crecies.desc': 'A área restrita do CRECIES roda com soluções de arquitetura limpa em Laravel desenhadas pelo fundador da Vixt. O sistema suporta mais de 16.000 usuários ativos com alta performance, garantindo integridade de dados e consultas ágeis de banco.',
    'cases.crecies.metricScale': 'Escala de Infraestrutura',
    'cases.crecies.metricUsers': '16k+ Usuários Ativos',
    'cases.melissa.title': 'Redução de Ruído e Fluxo de Contratos',
    'cases.melissa.desc': 'A Melissa Studio Photography possuía dificuldades na comunicação e execução de contratos com seus clientes. A Vixt estruturou um fluxo automatizado e limpo de fechamento de contratos, removendo ruídos de atendimento e reduzindo drasticamente o tempo de fechamento.',
    'cases.melissa.metricPerformance': 'Performance de Fechamento',
    'cases.melissa.metricStatus': 'Contratos Sem Ruídos',

    // Solutions
    'solutions.tag': 'Nossas Soluções',
    'solutions.title': 'Infraestrutura sob Medida para Escalar Operações',
    'solutions.desc': 'Infraestrutura tecnológica de ponta desenvolvida para otimizar processos críticos de negócios sob arquiteturas confiáveis.',
    'solutions.s1.title': 'Infraestrutura Digital',
    'solutions.s1.desc': 'Bancos de dados redundantes, microsserviços altamente resilientes e pipelines de dados estruturados para garantir alta carga de processamento sem interrupções.',
    'solutions.s2.title': 'Plataformas Customizadas',
    'solutions.s2.desc': 'Sistemas corporativos customizados que integram seus fluxos de trabalho operacionais com dashboards de alta fidelidade e experiência de uso otimizada.',
    'solutions.s3.title': 'Integrações de Precisão',
    'solutions.s3.desc': 'Conexões eficientes entre sistemas legados, ERPs e APIs de terceiros com latência extremamente reduzida e validação rígida de integridade de payloads.',

    // Contact
    'contact.title': 'Fale Conosco',
    'contact.subtitle': 'Entre em contato com nossos especialistas em otimização para agendar uma sessão de diagnóstico inicial.',
    'contact.nameLabel': 'Nome Completo',
    'contact.namePlaceholder': 'Ex: Carlos Silva',
    'contact.emailLabel': 'E-mail Corporativo',
    'contact.emailPlaceholder': 'Ex: carlos@empresa.com.br',
    'contact.serviceLabel': 'Serviço Solicitado',
    'contact.service.site': 'Sítio Web / E-commerce',
    'contact.service.system': 'Sistema / Plataforma sob Medida',
    'contact.service.consulting': 'Consultoria de TI e Processos',
    'contact.service.other': 'Outros Serviços de TI',
    'contact.terms': 'Li e aceito o tratamento dos meus dados pessoais de acordo com a',
    'contact.privacyPolicy': 'Política de Privacidade',
    'contact.basicGDPR': 'Informações básicas sobre proteção de dados (RGPD):',
    'contact.basicGDPR.resp': 'Responsável: Vixt Technology',
    'contact.basicGDPR.fin': 'Finalidade: Gestão e resposta a consultas comerciais e solicitações de diagnóstico técnico.',
    'contact.basicGDPR.leg': 'Legitimação: Consentimento expresso do interessado ao enviar este formulário.',
    'contact.basicGDPR.dest': 'Destinatários: Não haverá cessão de dados a terceiros, exceto por obrigação legal.',
    'contact.basicGDPR.rights': 'Direitos: Acesso, retificação, eliminação e outros direitos detalhados na nossa',
    'contact.submit': 'Enviar Mensagem',
    'contact.sending': 'Enviando...',
    'contact.success': 'Enviado',
    'contact.successMsg': 'Obrigado! Sua mensagem foi recebida com sucesso. Entraremos em contato em breve.',
    'contact.termsError': 'Você deve aceitar a Política de Privacidade para continuar.',
    'contact.genericError': 'Erro ao enviar a mensagem. Por favor, tente novamente.',
    'contact.netError': 'Erro de conexão. Por favor, verifique sua rede e tente novamente.',

    // Cookies
    'cookies.title': 'Uso de cookies',
    'cookies.desc': 'Utilizamos cookies próprias e de terceiros para analisar a navegação e otimizar o nosso site. Ao clicar em "Aceitar", você consente com a sua instalação conforme as diretrizes vigentes e a nossa',
    'cookies.policyLink': 'Política de Cookies',
    'cookies.accept': 'Aceitar',
    'cookies.decline': 'Recusar',

    // Footer
    'footer.rights': 'Vixt Technology. Todos os direitos reservados.',
    'footer.tagline': 'Desenvolvido com sofisticação e rigor técnico.',
    'footer.legal': 'Aviso Legal',

    // Policy Modal
    'policy.title': 'Conformidade Legal (UE / RGPD)',
    'policy.close': 'Aceitar e Fechar',
    'policy.tab.legal': 'Aviso Legal',
    'policy.tab.privacy': 'Política de Privacidade',
    'policy.tab.cookies': 'Política de Cookies',
    'policy.legal.title': 'Aviso Legal',
    'policy.legal.intro': 'Em conformidade com o artigo 10 da Lei 34/2002, de 11 de julho, de Serviços da Sociedade da Informação e Comércio Eletrônico (LSSI-CE), são expostos os seguintes dados de identificação do titular do site:',
    'policy.legal.companyLabel': 'Razão Social:',
    'policy.legal.companyVal': 'Vixt Technology S.L. (em constituição)',
    'policy.legal.nifLabel': 'NIF/CIF:',
    'policy.legal.nifVal': 'B-87654321',
    'policy.legal.addressLabel': 'Sede Social:',
    'policy.legal.addressVal': 'Paseo de la Castellana 95, Planta 15, 28046 Madrid, Espanha',
    'policy.legal.emailLabel': 'E-mail de Contato:',
    'policy.legal.emailVal': 'legal@vixt.es',
    'policy.legal.text1': 'O acesso e uso deste site atribui a condição de usuário, aceitando a partir de tal acesso as Condições Gerais de Uso aqui refletidas. Este site tem caráter puramente informativo sobre serviços de engenharia, desenvolvimento de software corporativo e consultoria operacional.',
    'policy.legal.text2': 'A Vixt Technology não assume qualquer responsabilidade pelo uso inadequado do conteúdo do site, reservando-se o direito de atualizar ou modificar o conteúdo a qualquer momento sem aviso prévio.',
    'policy.privacy.title': 'Política de Privacidade (RGPD)',
    'policy.privacy.intro': 'A Vixt Technology garante a proteção e a confidencialidade dos dados pessoais de qualquer tipo que nos sejam fornecidos pelas nossas empresas clientes e usuários interessados, de acordo com o Regulamento Geral de Proteção de Dados (RGPD) e com a legislação local aplicável.',
    'policy.privacy.controllerTitle': 'Responsável pelo Tratamento',
    'policy.privacy.controllerDesc': 'Vixt Technology S.L. (Paseo de la Castellana 95, Madrid, Espanha. E-mail: legal@vixt.es).',
    'policy.privacy.purposeTitle': 'Finalidade e Base Jurídica',
    'policy.privacy.purposeDesc': 'Tratamos as informações que nos fornece com a finalidade de esclarecer dúvidas relativas ao design de software e agendar sessões de diagnóstico operacional. A base jurídica do tratamento é o seu consentimento expresso concedido ao enviar os formulários de contato do site.',
    'policy.privacy.retentionTitle': 'Conservação dos Dados',
    'policy.privacy.retentionDesc': 'Os dados pessoais fornecidos serão conservados pelo tempo necessário para cumprir com a consulta comercial ou até que o interessado solicite a sua eliminação dos nossos arquivos.',
    'policy.privacy.rightsTitle': 'Direitos do Usuário (Direitos ARCO+)',
    'policy.privacy.rightsDesc': 'Qualquer interessado tem o direito de aceder aos seus dados pessoais, solicitar a retificação dos dados inexatos, solicitar a sua eliminação quando já não forem necessários, opor-se ao tratamento, solicitar a portabilidade e a limitação do tratamento. Pode exercer os seus direitos enviando um e-mail para legal@vixt.es acompanhado de uma cópia do seu documento de identidade.',
    'policy.cookies.title': 'Política de Cookies',
    'policy.cookies.intro': 'Este site utiliza cookies para melhorar a experiência de navegação do usuário e recolher métricas de utilização necessárias para a otimização dos conteúdos.',
    'policy.cookies.whatTitle': 'O que são Cookies?',
    'policy.cookies.whatDesc': 'Uma cookie é um pequeno arquivo de texto que um site armazena no navegador do seu computador ou dispositivo móvel, servindo para recordar preferências de navegação ou identificar sessões abertas.',
    'policy.cookies.typesTitle': 'Tipos de Cookies Utilizados',
    'policy.cookies.typesDesc1': 'Cookies Técnicas (Necessárias):',
    'policy.cookies.typesVal1': 'Obrigatórias para permitir o funcionamento de funções básicas do site e a persistência das suas preferências de cookies.',
    'policy.cookies.typesDesc2': 'Cookies Analíticas:',
    'policy.cookies.typesVal2': 'Opcionais, utilizadas para realizar análises estatísticas anônimas do número de visitas e desempenho dos fluxos de interface de usuário.',
    'policy.cookies.manageTitle': 'Gestão e Desativação',
    'policy.cookies.manageDesc': 'O usuário pode retirar ou modificar o seu consentimento de cookies a qualquer momento, eliminando o armazenamento local do navegador ou através do banner de consentimento que aparece na parte inferior do portal.'
  },
  'pt-PT': {
    // Nav
    'nav.solutions': 'Soluções',
    'nav.tech': 'Tecnologia',
    'nav.company': 'Empresa',
    'nav.contact': 'Contacto',
    'nav.cta': 'Iniciar Projeto',

    // Hero
    'hero.title': 'Elimine Ineficiências. Maximize Resultados.',
    'hero.subtitle': 'Desenvolvemos software à medida, automações e integrações de alta precisão com rigor estético e técnico para transformar estrangulamentos operacionais em rentabilidade.',
    'hero.cta': 'Iniciar Diagnóstico',

    // Dashboard
    'dash.title': 'VIXT INTEGRATION ENGINE v2.4',
    'dash.active': 'Consola Ativa',
    'dash.tab.overview': 'Visão Geral',
    'dash.tab.latency': 'Métricas de Latência',
    'dash.tab.security': 'Integridade e Segurança',
    'dash.stats.success': 'Taxa de Sucesso',
    'dash.stats.latency': 'Latência Média',
    'dash.stats.volume': 'Volume Semanal',
    'dash.stats.uptime': 'Uptime Real',
    'dash.statusActive': 'Estado: Ativo',
    'dash.chartTitle': 'Fluxo Computacional',

    // Pillars
    'pillars.tag': 'Princípios Operacionais',
    'pillars.title': 'Pilares da Vixt Technology',
    'pillars.desc': 'O nosso trabalho é pautado por fundamentos rigorosos que priorizam resultados concretos e parcerias transparentes.',
    'pillars.p1.title': 'Transparência',
    'pillars.p1.desc': 'Processos claros, comunicação honesta e alinhamento constante com o cliente. Eliminamos ruídos para evitar retrabalhos e construir relações de confiança absoluta.',
    'pillars.p2.title': 'Compromisso',
    'pillars.p2.desc': 'O tempo das pessoas é tratado como valioso. Palavra dada significa responsabilidade, respeito aos prazos e uma entrega consistente e resiliente.',
    'pillars.p3.title': 'Adaptabilidade',
    'pillars.p3.desc': 'Capacidade de aprender rápido, responder com inteligência às flutuações de mercado e evoluir as soluções tecnológicas conforme as demandas mudam.',
    'pillars.p4.title': 'Otimização do Invisível',
    'pillars.p4.desc': 'Foco obsessivo em mapear e sanar estrangulamentos operacionais ocultos: processos manuais lentos, tarefas burocráticas repetitivas e pequenas ineficiências que, em escala, provocam grandes perdas financeiras.',
    'pillars.p5.title': 'Desenhado para o Coração do Negócio',
    'pillars.p5.desc': 'A tecnologia serve unicamente para fortalecer as competências centrais da sua empresa. Antes de construir uma única linha de código, analisamos detalhadamente a sua operação e metas comerciais.',

    // Philosophy
    'philosophy.title': 'Engenharia Focada na Longevidade',
    'philosophy.desc': 'Cada detalhe do nosso desenvolvimento reflete um compromisso inabalável com a estabilidade, facilidade de manutenção e eficiência operacional.',
    'philosophy.tab.modular': 'Estrutura Modular',
    'philosophy.tab.efficiency': 'Eficiência Computacional',
    'philosophy.tab.clarity': 'Clareza Operacional',
    'philosophy.content.modular.title': 'Independência Tecnológica e Facilidade de Mudança',
    'philosophy.content.modular.desc': 'Estruturamos sistemas onde as regras do seu negócio ficam totalmente isoladas de provedores e ferramentas externas. Caso precise de alterar o gateway de pagamento (como o Asaas) ou o sistema de comunicação no futuro, a transição é executada de forma rápida e segura, sem necessidade de reescrever o núcleo do software.',
    'philosophy.content.efficiency.title': 'Eficiência de Recursos e Infraestrutura Otimizada',
    'philosophy.content.efficiency.desc': 'Substituímos arquiteturas ociosas por microsserviços sob procura otimizados para AWS e Google Cloud (GCP). Ao configurar auto-scaling preciso e instâncias serverless (como AWS Lambda e Cloud Run), evitamos que pague por processamento não utilizado. O resultado é uma redução drástica de até 70% nos custos de nuvem, mantendo a performance impecável durante picos massivos de tráfego.',
    'philosophy.content.clarity.title': 'Redução de Erros Operacionais e Foco na Experiência',
    'philosophy.content.clarity.desc': 'Ecrãs complexos geram lentidão e erros manuais de operação. Desenhamos interfaces limpas e de alta velocidade focadas nas ações cruciais da equipa e do cliente. Ao remover ruídos visuais e encurtar fluxos de trabalho, garantimos agilidade operacional e produtividade máxima.',

    // Cases
    'cases.tag': 'Casos de Sucesso',
    'cases.title': 'Tecnologia Aplicada à Resolução de Problemas Reais',
    'cases.desc': 'Ajudamos empresas a eliminar ineficiências operacionais, reduzir custos abusivos e ganhar escala por meio de engenharia de software à medida.',
    'cases.factory.title': 'Otimização de Custos e Automação',
    'cases.factory.desc': 'O cliente enfrentava um custo de R$ 0,55 por mensagem de notificação enviada para os seus 700 alunos (pelo menos 3 envios mensais). A Vixt redesenhou o sistema de comunicação, eliminando essa cobrança por completo e transformando o software num canal de rentabilidade direta.',
    'cases.factory.metricCost': 'De R$ 1.200 de custo para R$ 130',
    'cases.factory.metricSavings': 'Economia de mais de 800%',
    'cases.crecies.title': 'Escala e Arquitetura em Laravel',
    'cases.crecies.desc': 'A área restrita do CRECIES roda com soluções de arquitetura limpa em Laravel desenhadas pelo fundador da Vixt. O sistema suporta mais de 16.000 utilizadores ativos com alta performance, garantindo integridade de dados e consultas ágeis de base de dados.',
    'cases.crecies.metricScale': 'Escala de Infraestrutura',
    'cases.crecies.metricUsers': '16k+ Utilizadores Ativos',
    'cases.melissa.title': 'Redução de Ruído e Fluxo de Contratos',
    'cases.melissa.desc': 'A Melissa Studio Photography possuía dificuldades na comunicação e execução de contratos com os seus clientes. A Vixt estruturou um fluxo automatizado e limpo de fechamento de contratos, removendo ruídos de atendimento e reduzindo drasticamente o tempo de conclusão.',
    'cases.melissa.metricPerformance': 'Desempenho de Fechamento',
    'cases.melissa.metricStatus': 'Contratos Sem Ruídos',

    // Solutions
    'solutions.tag': 'As Nossas Soluções',
    'solutions.title': 'Infraestrutura à Medida para Escalar Operações',
    'solutions.desc': 'Infraestrutura tecnológica de ponta desenvolvida para otimizar processos críticos de negócios sob arquiteturas confiáveis.',
    'solutions.s1.title': 'Infraestrutura Digital',
    'solutions.s1.desc': 'Bases de dados redundantes, microsserviços altamente resilientes e pipelines de dados estruturados para garantir alta carga de processamento sem interrupções.',
    'solutions.s2.title': 'Plataformas Personalizadas',
    'solutions.s2.desc': 'Sistemas corporativos à medida que integram os seus fluxos de trabalho operacionais com dashboards de alta fidelidade e experiência de utilização otimizada.',
    'solutions.s3.title': 'Integrações de Precisão',
    'solutions.s3.desc': 'Ligações eficientes entre sistemas legados, ERPs e APIs de terceiros com latência extremamente reduzida e validação rígida de integridade de payloads.',

    // Contact
    'contact.title': 'Fale Connosco',
    'contact.subtitle': 'Entre em contacto com os nossos especialistas em otimização para agendar um diagnóstico operativo inicial.',
    'contact.nameLabel': 'Nome Completo',
    'contact.namePlaceholder': 'Ex: Carlos Silva',
    'contact.emailLabel': 'E-mail Corporativo',
    'contact.emailPlaceholder': 'Ex: carlos@empresa.pt',
    'contact.serviceLabel': 'Serviço Requerido',
    'contact.service.site': 'Sítio Web / E-commerce',
    'contact.service.system': 'Sistema / Plataforma à Medida',
    'contact.service.consulting': 'Consultoria de TI e Processos',
    'contact.service.other': 'Outros Serviços de TI',
    'contact.terms': 'Li e aceito o tratamento dos meus dados pessoais de acordo com a',
    'contact.privacyPolicy': 'Política de Privacidade',
    'contact.basicGDPR': 'Informações básicas sobre proteção de dados (RGPD):',
    'contact.basicGDPR.resp': 'Responsável: Vixt Technology',
    'contact.basicGDPR.fin': 'Finalidade: Gestão e resposta a consultas comerciais e solicitações de diagnóstico.',
    'contact.basicGDPR.leg': 'Legitimação: Consentimento expresso do interessado ao enviar este formulário.',
    'contact.basicGDPR.dest': 'Destinatários: Não haverá cedência de dados a terceiros exceto por obrigação legal.',
    'contact.basicGDPR.rights': 'Direitos: Acesso, retificação, eliminação e outros direitos detalhados na nossa',
    'contact.submit': 'Enviar Mensagem',
    'contact.sending': 'A enviar...',
    'contact.success': 'Enviado',
    'contact.successMsg': 'Obrigado! A sua mensagem foi recebida com sucesso. Entraremos em contacto em breve.',
    'contact.termsError': 'Deve aceitar a Política de Privacidade para continuar.',
    'contact.genericError': 'Erro ao enviar a mensagem. Por favor, tente novamente.',
    'contact.netError': 'Erro de ligação. Por favor, verifique a sua rede e tente novamente.',

    // Cookies
    'cookies.title': 'Uso de cookies',
    'cookies.desc': 'Utilizamos cookies próprias e de terceiros para analisar a navegação e otimizar o nosso sítio web. Ao clicar em "Aceitar", consente a sua instalação de acordo com as diretrizes vigentes e a nossa',
    'cookies.policyLink': 'Política de Cookies',
    'cookies.accept': 'Aceitar',
    'cookies.decline': 'Rejeitar',

    // Footer
    'footer.rights': 'Vixt Technology. Todos os direitos reservados.',
    'footer.tagline': 'Desenvolvido com sofisticação e rigor técnico.',
    'footer.legal': 'Aviso Legal',

    // Policy Modal
    'policy.title': 'Conformidade Legal (UE / RGPD)',
    'policy.close': 'Aceitar e Fechar',
    'policy.tab.legal': 'Aviso Legal',
    'policy.tab.privacy': 'Política de Privacidade',
    'policy.tab.cookies': 'Política de Cookies',
    'policy.legal.title': 'Aviso Legal',
    'policy.legal.intro': 'Em conformidade com o artigo 10 da Lei 34/2002, de 11 de julho, de Serviços da Sociedade da Informação e Comércio Eletrónico (LSSI-CE), são expostos os seguintes dados de identificação do titular do sítio web:',
    'policy.legal.companyLabel': 'Denominação Social:',
    'policy.legal.companyVal': 'Vixt Technology S.L. (em constituição)',
    'policy.legal.nifLabel': 'NIF/CIF:',
    'policy.legal.nifVal': 'B-87654321',
    'policy.legal.addressLabel': 'Sede Social:',
    'policy.legal.addressVal': 'Paseo de la Castellana 95, Planta 15, 28046 Madrid, Espanha',
    'policy.legal.emailLabel': 'E-mail de Contacto:',
    'policy.legal.emailVal': 'legal@vixt.es',
    'policy.legal.text1': 'O acesso e utilização deste sítio web atribui a condição de utilizador, aceitando a partir de tal acesso as Condições Gerais de Utilização aqui refletidas. Este sítio tem caráter puramente informativo sobre serviços de engenharia, desenvolvimento de software corporativo e consultoria operacional.',
    'policy.legal.text2': 'A Vixt Technology não assume qualquer responsabilidade pela utilização inadequada do conteúdo do sítio, reservando-se o direito de atualizar ou modificar o conteúdo a qualquer momento sem aviso prévio.',
    'policy.privacy.title': 'Política de Privacidade (RGPD)',
    'policy.privacy.intro': 'A Vixt Technology garante a proteção e a confidencialidade dos dados pessoais de qualquer tipo que nos sejam fornecidos pelas nossas empresas clientes e utilizadores interessados, de acordo com o Regulamento Geral de Proteção de Dados (RGPD) e com as leis locais aplicáveis.',
    'policy.privacy.controllerTitle': 'Responsável pelo Tratamento',
    'policy.privacy.controllerDesc': 'Vixt Technology S.L. (Paseo de la Castellana 95, Madrid, Espanha. E-mail: legal@vixt.es).',
    'policy.privacy.purposeTitle': 'Finalidade e Base Jurídica',
    'policy.privacy.purposeDesc': 'Tratamos as informações que nos fornece com a finalidade de esclarecer dúvidas relativas ao design de software e agendar sessões de diagnóstico operacional. A base jurídica do tratamento é o seu consentimento expresso concedido ao enviar os formulários de contacto do sítio web.',
    'policy.privacy.retentionTitle': 'Conservação de Dados',
    'policy.privacy.retentionDesc': 'Os dados pessoais fornecidos serão conservados pelo tempo necessário para cumprir com a consulta comercial ou até que o interessado solicite a sua eliminação dos nossos ficheiros.',
    'policy.privacy.rightsTitle': 'Direitos do Utilizador (Direitos ARCO+)',
    'policy.privacy.rightsDesc': 'Qualquer interessado tem o direito de aceder aos seus dados pessoais, solicitar a retificação dos dados inexatos, solicitar a sua eliminação quando já não forem necessários, opor-se ao tratamento, solicitar a portabilidade e a limitação do tratamento. Pode exercer os seus direitos enviando um e-mail para legal@vixt.es acompanhado de uma cópia do seu documento de identidade.',
    'policy.cookies.title': 'Política de Cookies',
    'policy.cookies.intro': 'Este sítio web utiliza cookies para melhorar a experiência de navegação do utilizador e recolher métricas de utilização necessárias para a otimização dos conteúdos.',
    'policy.cookies.whatTitle': 'O que são Cookies?',
    'policy.cookies.whatDesc': 'Uma cookie é um pequeno ficheiro de texto que um sítio web armazena no navegador do seu computador ou dispositivo móvel, servindo para recordar preferências de navegação ou identificar sessões abertas.',
    'policy.cookies.typesTitle': 'Tipos de Cookies Utilizados',
    'policy.cookies.typesDesc1': 'Cookies Técnicas (Necessárias):',
    'policy.cookies.typesVal1': 'Obrigatórias para permitir o funcionamento de funções básicas do sítio web e a persistência das suas preferências de cookies.',
    'policy.cookies.typesDesc2': 'Cookies Analíticas:',
    'policy.cookies.typesVal2': 'Opcionais, utilizadas para realizar análises estatísticas anónimas do número de visitas e desempenho dos fluxos de interface de utilizador.',
    'policy.cookies.manageTitle': 'Gestão e Desativação',
    'policy.cookies.manageDesc': 'O utilizador pode retirar ou modificar o seu consentimento de cookies a qualquer momento, eliminando o armazenamento local do navegador ou através do banner de consentimento que aparece na parte inferior do portal.'
  },
  'es-ES': {
    // Nav
    'nav.solutions': 'Soluciones',
    'nav.tech': 'Tecnología',
    'nav.company': 'Empresa',
    'nav.contact': 'Contacto',
    'nav.cta': 'Iniciar Proyecto',

    // Hero
    'hero.title': 'Elimine Ineficiencias. Maximice Resultados.',
    'hero.subtitle': 'Diseñamos software a medida, automatizaciones e integraciones de alta precisión con rigor estético y técnico para transformar cuellos de botella operativos en rentabilidad.',
    'hero.cta': 'Iniciar Diagnóstico',

    // Dashboard
    'dash.title': 'VIXT INTEGRATION ENGINE v2.4',
    'dash.active': 'Consola Activa',
    'dash.tab.overview': 'Vista General',
    'dash.tab.latency': 'Métricas de Latencia',
    'dash.tab.security': 'Integridad y Seguridad',
    'dash.stats.success': 'Tasa de Éxito',
    'dash.stats.latency': 'Latencia Media',
    'dash.stats.volume': 'Volumen Semanal',
    'dash.stats.uptime': 'Uptime Real',
    'dash.statusActive': 'Estado: Activo',
    'dash.chartTitle': 'Flujo Computacional',

    // Pillars
    'pillars.tag': 'Principios Operacionales',
    'pillars.title': 'Pilares de Vixt Technology',
    'pillars.desc': 'Nuestro trabajo se rige por pilares rigurosos que priorizan resultados reales y alianzas transparentes.',
    'pillars.p1.title': 'Transparencia',
    'pillars.p1.desc': 'Procesos claros, comunicación honesta y alineación constante con el cliente. Eliminamos el ruido para evitar el retrabajo y construir relaciones de confianza absoluta.',
    'pillars.p2.title': 'Compromiso',
    'pillars.p2.desc': 'Tratamos el tiempo de las personas como algo valioso. Palabra dada significa responsabilidad, respeto por los plazos y una entrega constante y resiliente.',
    'pillars.p3.title': 'Adaptabilidad',
    'pillars.p3.desc': 'Capacidad de aprender rápido, responder con inteligencia a las fluctuaciones del mercado y evolucionar las soluciones tecnológicas a medida que cambian las demandas.',
    'pillars.p4.title': 'Optimización de lo Invisible',
    'pillars.p4.desc': 'Enfoque obsesivo en mapear y solucionar cuellos de botella operativos ocultos: procesos manuales lentos, tareas repetitivas y pequeñas ineficiencias que generan pérdidas a gran escala.',
    'pillars.p5.title': 'Diseñado para el Corazón del Negocio',
    'pillars.p5.desc': 'La tecnología sirve únicamente para fortalecer las competencias centrales de su negocio. Antes de escribir una sola línea de código, analizamos detenidamente su operación y metas comerciales.',

    // Philosophy
    'philosophy.title': 'Ingeniería Enfocada en la Longevidad',
    'philosophy.desc': 'Cada detalle de nuestro desarrollo refleja un compromiso inquebrantable con la estabilidad, la facilidad de mantenimiento y la eficiencia operativa.',
    'philosophy.tab.modular': 'Estructura Modular',
    'philosophy.tab.efficiency': 'Eficiencia Computacional',
    'philosophy.tab.clarity': 'Claridad Operacional',
    'philosophy.content.modular.title': 'Independencia Tecnológica y Facilidad de Cambio',
    'philosophy.content.modular.desc': 'Estructuramos sistemas donde las reglas de su negocio quedan totalmente aisladas de proveedores y herramientas externas. Si necesita cambiar la pasarela de pago (como Asaas) o el sistema de comunicación en el futuro, la transición se ejecuta de forma rápida y segura, sin reescribir el núcleo del software.',
    'philosophy.content.efficiency.title': 'Eficiencia de Recursos e Infraestructura Optimizada',
    'philosophy.content.efficiency.desc': 'Sustituimos arquitecturas ociosas por microservicios bajo demanda optimizados para AWS y Google Cloud (GCP). Al configurar escalado automático preciso e instancias serverless (como AWS Lambda y Cloud Run), evitamos que pague por procesamiento no utilizado, reduciendo los costes de nube hasta un 70% mientras mantenemos un rendimiento óptimo.',
    'philosophy.content.clarity.title': 'Reducción de Errores Operativos y Enfoque en la Experiencia',
    'philosophy.content.clarity.desc': 'Las pantallas complejas generan lentitud y errores manuales de operación. Diseñamos interfaces limpias y de alta velocidad centradas en las acciones cruciales del equipo y del cliente. Al eliminar el ruido visual y acortar los flujos de trabajo, garantizamos agilidad operativa y máxima productividad.',

    // Cases
    'cases.tag': 'Casos de Éxito',
    'cases.title': 'Tecnología Aplicada a la Resolución de Problemas Reales',
    'cases.desc': 'Ayudamos a las empresas a eliminar ineficiencias operativas, reducir costes abusivos y ganar escala a través de ingeniería de software a medida.',
    'cases.factory.title': 'Optimización de Costes y Automatización',
    'cases.factory.desc': 'El cliente se enfrentaba a un coste de R$ 0,55 por mensaje de notificación enviado a sus 700 alumnos (al menos 3 envíos mensuales). Vixt rediseñó el sistema de comunicación, eliminando ese coste por completo y transformando el software en un canal de rentabilidad directa.',
    'cases.factory.metricCost': 'De R$ 1.200 de coste a R$ 130',
    'cases.factory.metricSavings': 'Ahorro de más del 800%',
    'cases.crecies.title': 'Escala y Arquitectura en Laravel',
    'cases.crecies.desc': 'El área privada de CRECIES funciona con soluciones de arquitectura limpia en Laravel diseñadas por el fundador de Vixt. El sistema soporta a más de 16.000 usuarios activos con un alto rendimiento, garantizando la integridad de los datos y consultas rápidas a la base de datos.',
    'cases.crecies.metricScale': 'Escala de Infraestructura',
    'cases.crecies.metricUsers': '16k+ Usuarios Activos',
    'cases.melissa.title': 'Reducción de Ruido y Flujo de Contratos',
    'cases.melissa.desc': 'Melissa Studio Photography tenía dificultades en la comunicación y formalización de contratos con sus clientes. Vixt estructuró un flujo automatizado y limpio de cierre de contratos, eliminando los ruidos de atención y reduciendo drásticamente el tiempo de cierre.',
    'cases.melissa.metricPerformance': 'Rendimiento de Cierre',
    'cases.melissa.metricStatus': 'Contratos Sin Ruidos',

    // Solutions
    'solutions.tag': 'Nuestras Soluciones',
    'solutions.title': 'Infraestructura a Medida para Escalar Operaciones',
    'solutions.desc': 'Infraestructura tecnológica de vanguardia desarrollada para optimizar procesos críticos de negocio bajo arquitecturas fiables.',
    'solutions.s1.title': 'Infraestructura Digital',
    'solutions.s1.desc': 'Bases de datos redundantes, microservicios altamente resilientes y pipelines de datos estructurados para garantizar una alta carga de procesamiento sin interrupciones.',
    'solutions.s2.title': 'Plataformas Personalizadas',
    'solutions.s2.desc': 'Sistemas corporativos personalizados que integran sus flujos de trabajo operativos con cuadros de mando de alta fidelidad y experiencia de uso optimizada.',
    'solutions.s3.title': 'Integraciones de Precisión',
    'solutions.s3.desc': 'Conexiones eficientes entre sistemas heredados, ERPs y APIs de terceros con latencia extremadamente reducida y validación estricta de integridad de payloads.',

    // Contact
    'contact.title': 'Hablemos de Eficiencia',
    'contact.subtitle': 'Póngase en contacto con nuestros especialistas en optimización para programar una sesión de diagnóstico inicial.',
    'contact.nameLabel': 'Nombre Completo',
    'contact.namePlaceholder': 'Ej: Carlos Mendoza',
    'contact.emailLabel': 'E-mail Corporativo',
    'contact.emailPlaceholder': 'Ej: carlos@empresa.es',
    'contact.serviceLabel': 'Servicio Requerido',
    'contact.service.site': 'Sitio Web / E-commerce',
    'contact.service.system': 'Sistema / Plataforma a Medida',
    'contact.service.consulting': 'Consultoría de TI y Procesos',
    'contact.service.other': 'Otros Servicios de TI',
    'contact.terms': 'He leído y acepto el tratamiento de mis datos personales de acuerdo con la',
    'contact.privacyPolicy': 'Política de Privacidad',
    'contact.basicGDPR': 'Información básica sobre protección de datos (RGPD / LOPDGDD):',
    'contact.basicGDPR.resp': 'Responsable: Vixt Technology',
    'contact.basicGDPR.fin': 'Finalidad: Gestión y respuesta a consultas comerciales y solicitudes de análisis técnico.',
    'contact.basicGDPR.leg': 'Legitimación: Consentimiento expreso del interesado al enviar este formulario.',
    'contact.basicGDPR.dest': 'Destinatarios: No se cederán datos a terceros salvo por obligación legal.',
    'contact.basicGDPR.rights': 'Derechos: Acceso, rectificación, supresión y otros derechos detallados en nuestra',
    'contact.submit': 'Enviar Mensaje',
    'contact.sending': 'Enviando...',
    'contact.success': 'Enviado',
    'contact.successMsg': '¡Gracias! Su mensaje ha sido recibido con éxito. Nos pondremos en contacto en breve.',
    'contact.termsError': 'Debe aceptar la Política de Privacidad para continuar.',
    'contact.genericError': 'Error al enviar el mensaje. Por favor, inténtelo de nuevo.',
    'contact.netError': 'Error de conexión. Por favor, compruebe su red e inténtelo de nuevo.',

    // Cookies
    'cookies.title': 'Uso de cookies',
    'cookies.desc': 'Utilizamos cookies propias y de terceros para analizar la navegación y optimizar nuestro sitio web. Al hacer clic en "Aceptar", consiente su instalación conforme a la legislación española (AEPD) y nuestra',
    'cookies.policyLink': 'Política de Cookies',
    'cookies.accept': 'Aceptar',
    'cookies.decline': 'Rechazar',

    // Footer
    'footer.rights': 'Vixt Technology. Todos los derechos reservados.',
    'footer.tagline': 'Desarrollado con sofisticación y rigor técnico.',
    'footer.legal': 'Aviso Legal',

    // Policy Modal
    'policy.title': 'Cumplimiento Legal (UE / RGPD)',
    'policy.close': 'Aceptar y Cerrar',
    'policy.tab.legal': 'Aviso Legal',
    'policy.tab.privacy': 'Política de Privacidad',
    'policy.tab.cookies': 'Política de Cookies',
    'policy.legal.title': 'Aviso Legal',
    'policy.legal.intro': 'En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y Comercio Electrónico (LSSI-CE), se exponen los siguientes datos identificativos del titular del sitio web:',
    'policy.legal.companyLabel': 'Denominación Social:',
    'policy.legal.companyVal': 'Vixt Technology S.L. (en constitución)',
    'policy.legal.nifLabel': 'NIF/CIF:',
    'policy.legal.nifVal': 'B-87654321',
    'policy.legal.addressLabel': 'Domicilio Social:',
    'policy.legal.addressVal': 'Paseo de la Castellana 95, Planta 15, 28046 Madrid, España',
    'policy.legal.emailLabel': 'Correo de Contacto:',
    'policy.legal.emailVal': 'legal@vixt.es',
    'policy.legal.text1': 'El acceso y uso de este sitio web atribuye la condición de usuario, aceptando desde dicho acceso las Condiciones Generales de Uso aquí reflejadas. Este sitio tiene un carácter puramente informativo de servicios de ingeniería, desarrollo de software corporativo y consultoría operativa.',
    'policy.legal.text2': 'Vixt Technology no asume responsabilidad alguna por el uso inadecuado del contenido del sitio, reservándose el derecho a actualizar o modificar el contenido en cualquier momento sin previo aviso.',
    'policy.privacy.title': 'Política de Privacidad (RGPD)',
    'policy.privacy.intro': 'Vixt Technology garantiza la protección y confidencialidad de los datos personales de cualquier tipo que nos proporcionen nuestras empresas cliente y usuarios interesados, de acuerdo con el Reglamento General de Protección de Datos (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD).',
    'policy.privacy.controllerTitle': 'Responsable del Tratamiento',
    'policy.privacy.controllerDesc': 'Vixt Technology S.L. (Paseo de la Castellana 95, Madrid, España. E-mail: legal@vixt.es).',
    'policy.privacy.purposeTitle': 'Finalidad y Base Jurídica',
    'policy.privacy.purposeDesc': 'Tratamos la información que nos facilita con el fin de resolver consultas relativas al diseño de software y agendar sesiones de diagnóstico operativo. La base jurídica del tratamiento es su consentimiento expreso otorgado en los formularios de contacto del sitio web.',
    'policy.privacy.retentionTitle': 'Conservación de Datos',
    'policy.privacy.retentionDesc': 'Los datos personales proporcionados se conservarán durante el tiempo necesario para cumplir con la consulta comercial o hasta que el interesado solicite su supresión de nuestros ficheros.',
    'policy.privacy.rightsTitle': 'Derechos del Usuario (Derechos ARCO+)',
    'policy.privacy.rightsDesc': 'Cualquier interesado tiene derecho a acceder a sus datos personales, solicitar la rectificación de los datos inexatos, solicitar su supresión cuando ya no sean necesarios, oponerse al tratamiento, solicitar la portabilidad y la limitación del tratamiento. Puede ejercer sus derechos enviando un e-mail a legal@vixt.es acompañado de una copia de su documento de identidad.',
    'policy.cookies.title': 'Política de Cookies',
    'policy.cookies.intro': 'Este sitio web utiliza cookies para mejorar la experiencia de navegación del usuario y recopilar métricas de uso necesarias para la optimización de los contenidos.',
    'policy.cookies.whatTitle': '¿Qué son las Cookies?',
    'policy.cookies.whatDesc': 'Una cookie es un pequeño fichero de texto que un sitio web almacena en el navegador de su ordenador o dispositivo móvil, sirviendo para recordar preferencias de navegación o identificar sesiones abiertas.',
    'policy.cookies.typesTitle': 'Tipos de Cookies Utilizadas',
    'policy.cookies.typesDesc1': 'Cookies Técnicas (Necesarias):',
    'policy.cookies.typesVal1': 'Obligatorias para permitir el funcionamiento de funciones básicas del sitio y la persistencia de sus preferencias de cookies.',
    'policy.cookies.typesDesc2': 'Cookies Analíticas:',
    'policy.cookies.typesVal2': 'Opcionales, utilizadas para realizar análisis estadísticos anónimos del número de visitas y rendimiento de los flujos de interfaz de usuario.',
    'policy.cookies.manageTitle': 'Gestión y Desactivación',
    'policy.cookies.manageDesc': 'El usuario puede retirar o modificar su consentimiento de cookies en cualquier momento borrando el almacenamiento local del navegador o mediante el banner de consentimiento que aparece en la parte inferior del portal.'
  },
  'en': {
    // Nav
    'nav.solutions': 'Solutions',
    'nav.tech': 'Technology',
    'nav.company': 'Company',
    'nav.contact': 'Contact',
    'nav.cta': 'Start Project',

    // Hero
    'hero.title': 'Eliminate Inefficiencies. Maximize Results.',
    'hero.subtitle': 'We develop custom software, automations, and high-precision integrations with aesthetic and technical rigor to turn operational bottlenecks into profitability.',
    'hero.cta': 'Start Diagnosis',

    // Dashboard
    'dash.title': 'VIXT INTEGRATION ENGINE v2.4',
    'dash.active': 'Active Console',
    'dash.tab.overview': 'Overview',
    'dash.tab.latency': 'Latency Metrics',
    'dash.tab.security': 'Integrity & Security',
    'dash.stats.success': 'Success Rate',
    'dash.stats.latency': 'Avg Latency',
    'dash.stats.volume': 'Weekly Volume',
    'dash.stats.uptime': 'Real Uptime',
    'dash.statusActive': 'Status: Active',
    'dash.chartTitle': 'Computational Flow',

    // Pillars
    'pillars.tag': 'Operational Principles',
    'pillars.title': 'Pillars of Vixt Technology',
    'pillars.desc': 'Our work is guided by rigorous fundamentals that prioritize concrete results and transparent partnerships.',
    'pillars.p1.title': 'Transparency',
    'pillars.p1.desc': 'Clear processes, honest communication, and constant alignment with the client. We eliminate noise to avoid rework and build relationships of absolute trust.',
    'pillars.p2.title': 'Commitment',
    'pillars.p2.desc': 'People\'s time is treated as valuable. A given word means responsibility, respect for deadlines, and consistent, resilient delivery.',
    'pillars.p3.title': 'Adaptability',
    'pillars.p3.desc': 'Ability to learn fast, respond intelligently to market fluctuations, and evolve technological solutions as demands change.',
    'pillars.p4.title': 'Optimization of the Invisible',
    'pillars.p4.desc': 'Obsessive focus on mapping and resolving hidden operational bottlenecks: slow manual processes, repetitive bureaucratic tasks, and small inefficiencies that, at scale, cause major financial losses.',
    'pillars.p5.title': 'Designed for the Core of the Business',
    'pillars.p5.desc': 'Technology serves solely to strengthen your company\'s core capabilities. Before writing a single line of code, we thoroughly analyze your operation and commercial goals.',

    // Philosophy
    'philosophy.title': 'Engineering Focused on Longevity',
    'philosophy.desc': 'Every detail of our development reflects an unwavering commitment to stability, ease of maintenance, and operational efficiency.',
    'philosophy.tab.modular': 'Modular Structure',
    'philosophy.tab.efficiency': 'Computational Efficiency',
    'philosophy.tab.clarity': 'Operational Clarity',
    'philosophy.content.modular.title': 'Technological Independence and Ease of Change',
    'philosophy.content.modular.desc': 'We structure systems where your business rules are completely isolated from external providers and tools. If you need to change the payment gateway (like Asaas) or the communication system in the future, the transition is executed quickly and securely, without rewriting the software core.',
    'philosophy.content.efficiency.title': 'Resource Efficiency and Optimized Infrastructure',
    'philosophy.content.efficiency.desc': 'We replace idle architectures with on-demand microservices optimized for AWS and Google Cloud (GCP). By configuring precise auto-scaling and serverless instances (like AWS Lambda and Cloud Run), we prevent you from paying for unused compute, slashing cloud costs by up to 70% while maintaining peak performance.',
    'philosophy.content.clarity.title': 'Reduction of Operational Errors and Focus on Experience',
    'philosophy.content.clarity.desc': 'Complex screens generate slowness and manual operational errors. We design clean, high-speed interfaces focused on crucial actions for the team and the customer. By removing visual noise and shortening workflows, we guarantee operational agility and maximum productivity.',

    // Cases
    'cases.tag': 'Success Stories',
    'cases.title': 'Technology Applied to Solving Real Problems',
    'cases.desc': 'We help companies eliminate operational inefficiencies, reduce abusive costs, and gain scale through bespoke software engineering.',
    'cases.factory.title': 'Cost Optimization and Automation',
    'cases.factory.desc': 'The client faced a cost of R$ 0.55 per notification message sent to their 700 students (at least 3 monthly sendouts). Vixt redesigned the communication system, eliminating this cost entirely and transforming the software into a channel of direct profitability.',
    'cases.factory.metricCost': 'From R$ 1,200 cost to R$ 130',
    'cases.factory.metricSavings': 'Over 800% in Savings',
    'cases.crecies.title': 'Scale and Architecture in Laravel',
    'cases.crecies.desc': 'The private area of CRECIES runs on clean Laravel architecture solutions designed by Vixt\'s founder. The system supports over 16,000 active users with high performance, guaranteeing data integrity and fast database queries.',
    'cases.crecies.metricScale': 'Infrastructure Scale',
    'cases.crecies.metricUsers': '16k+ Active Users',
    'cases.melissa.title': 'Noise Reduction and Contract Flow',
    'cases.melissa.desc': 'Melissa Studio Photography faced difficulties in communication and executing contracts with their clients. Vixt structured an automated and clean contract signing flow, removing service noise and drastically reducing closing times.',
    'cases.melissa.metricPerformance': 'Closing Performance',
    'cases.melissa.metricStatus': 'Noise-Free Contracts',

    // Solutions
    'solutions.tag': 'Our Solutions',
    'solutions.title': 'Bespoke Infrastructure to Scale Operations',
    'solutions.desc': 'Cutting-edge technological infrastructure developed to optimize critical business processes under reliable architectures.',
    'solutions.s1.title': 'Digital Infrastructure',
    'solutions.s1.desc': 'Redundant databases, highly resilient microservices, and structured data pipelines to ensure high processing load without interruptions.',
    'solutions.s2.title': 'Custom Platforms',
    'solutions.s2.desc': 'Bespoke corporate systems that integrate your operational workflows with high-fidelity dashboards and optimized user experience.',
    'solutions.s3.title': 'Precision Integrations',
    'solutions.s3.desc': 'Efficient connections between legacy systems, ERPs, and third-party APIs with extremely reduced latency and strict validation of payload integrity.',

    // Contact
    'contact.title': 'Let\'s Talk Efficiency',
    'contact.subtitle': 'Get in touch with our optimization specialists to schedule an initial diagnostic session.',
    'contact.nameLabel': 'Full Name',
    'contact.namePlaceholder': 'e.g., John Doe',
    'contact.emailLabel': 'Corporate E-mail',
    'contact.emailPlaceholder': 'e.g., john@company.com',
    'contact.serviceLabel': 'Required Service',
    'contact.service.site': 'Website / E-commerce',
    'contact.service.system': 'Custom System / Platform',
    'contact.service.consulting': 'IT & Process Consulting',
    'contact.service.other': 'Other IT Services',
    'contact.terms': 'I have read and accept the processing of my personal data in accordance with the',
    'contact.privacyPolicy': 'Privacy Policy',
    'contact.basicGDPR': 'Basic information on data protection (GDPR):',
    'contact.basicGDPR.resp': 'Controller: Vixt Technology',
    'contact.basicGDPR.fin': 'Purpose: Managing and responding to business inquiries and requests for technical analysis.',
    'contact.basicGDPR.leg': 'Lawfulness: Express consent of the data subject upon submitting this form.',
    'contact.basicGDPR.dest': 'Recipients: No data will be transferred to third parties unless required by law.',
    'contact.basicGDPR.rights': 'Rights: Access, rectification, erasure, and other rights detailed in our',
    'contact.submit': 'Send Message',
    'contact.sending': 'Sending...',
    'contact.success': 'Sent',
    'contact.successMsg': 'Thank you! Your message has been successfully received. We will be in touch shortly.',
    'contact.termsError': 'You must accept the Privacy Policy to continue.',
    'contact.genericError': 'Failed to send the message. Please try again.',
    'contact.netError': 'Connection error. Please check your network and try again.',

    // Cookies
    'cookies.title': 'Cookie usage',
    'cookies.desc': 'We use our own and third-party cookies to analyze navigation and optimize our website. By clicking "Accept", you consent to their installation in accordance with current regulations and our',
    'cookies.policyLink': 'Cookie Policy',
    'cookies.accept': 'Accept',
    'cookies.decline': 'Decline',

    // Footer
    'footer.rights': 'Vixt Technology. All rights reserved.',
    'footer.tagline': 'Developed with sophistication and technical rigor.',
    'footer.legal': 'Legal Notice',

    // Policy Modal
    'policy.title': 'Legal Compliance (EU / GDPR)',
    'policy.close': 'Accept & Close',
    'policy.tab.legal': 'Legal Notice',
    'policy.tab.privacy': 'Privacy Policy',
    'policy.tab.cookies': 'Cookie Policy',
    'policy.legal.title': 'Legal Notice',
    'policy.legal.intro': 'In compliance with Article 10 of Law 34/2002, of July 11, on Information Society Services and Electronic Commerce (LSSI-CE), the following identifying data of the website owner are presented:',
    'policy.legal.companyLabel': 'Company Name:',
    'policy.legal.companyVal': 'Vixt Technology S.L. (under incorporation)',
    'policy.legal.nifLabel': 'VAT/NIF:',
    'policy.legal.nifVal': 'B-87654321',
    'policy.legal.addressLabel': 'Registered Office:',
    'policy.legal.addressVal': 'Paseo de la Castellana 95, Floor 15, 28046 Madrid, Spain',
    'policy.legal.emailLabel': 'Contact Email:',
    'policy.legal.emailVal': 'legal@vixt.es',
    'policy.legal.text1': 'Access and use of this website attributes the condition of user, accepting from said access the General Conditions of Use reflected herein. This website is purely informative about engineering services, corporate software development, and operational consulting.',
    'policy.legal.text2': 'Vixt Technology assumes no responsibility for the inappropriate use of the site\'s content, reserving the right to update or modify the content at any time without prior notice.',
    'policy.privacy.title': 'Privacy Policy (GDPR)',
    'policy.privacy.intro': 'Vixt Technology guarantees the protection and confidentiality of personal data of any kind provided to us by our client companies and interested users, in accordance with the General Data Protection Regulation (GDPR) and applicable local laws.',
    'policy.privacy.controllerTitle': 'Data Controller',
    'policy.privacy.controllerDesc': 'Vixt Technology S.L. (Paseo de la Castellana 95, Madrid, Spain. E-mail: legal@vixt.es).',
    'policy.privacy.purposeTitle': 'Purpose and Legal Basis',
    'policy.privacy.purposeDesc': 'We process the information you provide with the purpose of resolving inquiries related to software design and scheduling operational diagnostic sessions. The legal basis of the processing is your express consent granted when submitting the website contact forms.',
    'policy.privacy.retentionTitle': 'Data Retention',
    'policy.privacy.retentionDesc': 'The personal data provided will be kept for the time necessary to fulfill the commercial inquiry or until the data subject requests its erasure from our files.',
    'policy.privacy.rightsTitle': 'User Rights (ARCO+ Rights)',
    'policy.privacy.rightsDesc': 'Any data subject has the right to access their personal data, request the rectification of inaccurate data, request their erasure when they are no longer necessary, object to the processing, request portability, and restriction of processing. You can exercise your rights by sending an email to legal@vixt.es accompanied by a copy of your identity document.',
    'policy.cookies.title': 'Cookie Policy',
    'policy.cookies.intro': 'This website uses cookies to improve the user\'s browsing experience and collect usage metrics necessary for optimizing content.',
    'policy.cookies.whatTitle': 'What are Cookies?',
    'policy.cookies.whatDesc': 'A cookie is a small text file that a website stores on your computer or mobile device\'s browser, serving to remember browsing preferences or identify active sessions.',
    'policy.cookies.typesTitle': 'Types of Cookies Used',
    'policy.cookies.typesDesc1': 'Technical Cookies (Necessary):',
    'policy.cookies.typesVal1': 'Mandatory to allow the functioning of basic site features and the persistence of your cookie preferences.',
    'policy.cookies.typesDesc2': 'Analytical Cookies:',
    'policy.cookies.typesVal2': 'Optional, used to perform anonymous statistical analysis of the number of visits and performance of user interface flows.',
    'policy.cookies.manageTitle': 'Management and Disabling',
    'policy.cookies.manageDesc': 'The user can withdraw or modify their cookie consent at any time by clearing the browser\'s local storage or through the consent banner that appears at the bottom of the portal.'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('vixt-lang');
    if (saved && (saved === 'pt-BR' || saved === 'pt-PT' || saved === 'es-ES' || saved === 'en')) {
      return saved as Language;
    }
    return 'pt-BR'; // Default translation is pt-BR
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('vixt-lang', lang);
    // Change document lang attribute
    document.documentElement.lang = lang.split('-')[0];
  };

  useEffect(() => {
    document.documentElement.lang = language.split('-')[0];
  }, [language]);

  const t = (key: string): string => {
    const langDict = translations[language];
    return langDict[key] || translations['pt-BR'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const getLanguageLabels = () => languageLabels;
