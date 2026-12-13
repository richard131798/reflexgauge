export type LocaleCode = 'en' | 'es' | 'pt' | 'ja' | 'de' | 'fr' | 'ko' | 'zh';

export const NON_DEFAULT_LOCALES = ['es', 'pt', 'ja', 'de', 'fr', 'ko', 'zh'] as const;

export const ALL_LOCALES: readonly LocaleCode[] = ['en', ...NON_DEFAULT_LOCALES] as const;

export interface LocaleFaq {
  q: string;
  a: string;
}

export interface LocaleNav {
  arena: string;
  reaction: string;
  cps: string;
  hearing: string;
  aim: string;
  color: string;
  daily: string;
  benchmarks: string;
  embed: string;
  about: string;
}

export interface LocalePack {
  code: LocaleCode;
  nativeName: string;
  hreflang: string;
  prefix: string;
  nav: LocaleNav;
  homeTitle: string;
  homeDescription: string;
  homeH1: string;
  homeLead: string;
  cpsTitle: string;
  cpsDescription: string;
  cpsH1: string;
  cpsLead: string;
  hearingTitle: string;
  hearingDescription: string;
  hearingH1: string;
  hearingLead: string;
  dailyTitle: string;
  dailyDescription: string;
  dailyH1: string;
  dailyLead: string;
  faqs: LocaleFaq[];
  footerDesc: string;
  footerTools: string;
  footerLangs: string;
  footerLegal: string;
  ui: Record<string, string>;
}

export const LOCALES: Record<LocaleCode, LocalePack> = {
  en: {
    code: 'en',
    nativeName: 'English',
    hreflang: 'en',
    prefix: '',
    nav: {
      arena: 'All Tests',
      reaction: 'Reaction Time',
      cps: 'CPS Test',
      hearing: 'Hearing Age',
      aim: 'Aim Trainer',
      color: 'Color Vision',
      daily: 'Daily Gauntlet',
      benchmarks: 'Benchmarks',
      embed: 'Embed',
      about: 'About',
    },
    homeTitle: 'Reaction Time Test: Live ms Human Benchmark | ReflexGauge',
    homeDescription:
      'Measure visual reaction time in milliseconds using high-resolution browser timers. Compare your score against F1 drivers (180 ms), esports pros, and human averages.',
    homeH1: 'Visual Reaction Time Test',
    homeLead:
      'Precision browser telemetry powered by performance.now(). Complete 5 randomized trials to calculate your median latency, percentile rank, and Skill Passport.',
    cpsTitle: 'CPS Test: Clicks Per Second Benchmark (1s-60s) | ReflexGauge',
    cpsDescription:
      'Measure your clicking speed in clicks per second across 1s, 5s, 10s, and 60s modes. Benchmark regular, jitter, and butterfly clicking with real-time cadence graphs.',
    cpsH1: 'Clicks Per Second (CPS) Test',
    cpsLead:
      'Test peak burst click speed and sustained cadence across 1s, 5s, 10s, and 60s intervals with anti-double-click diagnostics and percentile scoring.',
    hearingTitle: 'Hearing Age Test: Pure Sine Sweep (8-20 kHz) | ReflexGauge',
    hearingDescription:
      'Find your upper audible frequency limit with a Web Audio API pure sine generator from 8 kHz to 20 kHz. Mapped to ISO 7029:2017 age-referenced hearing norms.',
    hearingH1: 'Mosquito Tone & Hearing Age Test',
    hearingLead:
      'Synthesize calibrated high-frequency sine tones locally in your browser using Web Audio API. Set volume to 30% before starting to protect your ears.',
    dailyTitle: 'Daily Reflex Gauntlet: 3-Stage Skill Challenge | ReflexGauge',
    dailyDescription:
      'Play today’s deterministic 3-stage reflex gauntlet: Visual Reaction (3x), 5-Second CPS Burst, and 15-Second Color Vision. Earn a shareable daily composite rank.',
    dailyH1: 'Daily Reflex Gauntlet',
    dailyLead:
      'One global seed per UTC calendar day. Complete Reaction Time (3x), 5s CPS Burst, and 15s Color Vision back-to-back to lock in your daily composite score.',
    faqs: [
      {
        q: 'What is a good human visual reaction time?',
        a: 'Across large browser datasets, the median desktop visual reaction time sits near 255 ms (roughly 215 ms to 285 ms for adults aged 18 to 35). Scores under 200 ms rank in the top 10% of users, while competitive FPS players and Formula 1 drivers routinely clock 150 ms to 185 ms on high-refresh hardware.',
      },
      {
        q: 'How much latency does my monitor and mouse add?',
        a: 'A standard 60 Hz office display refreshes every 16.67 ms and often adds 25 ms to 45 ms of total system latency when paired with browser compositing and an office mouse. Upgrading to a 144 Hz or 240 Hz panel with a 1000 Hz gaming mouse commonly trims 20 ms to 35 ms off measured browser scores.',
      },
      {
        q: 'Why is my mobile touch reaction time slower than desktop?',
        a: 'Smartphones introduce touch digitizer scanning, gesture-disambiguation buffers, and 60 Hz mobile display pipelines. That hardware stack typically adds 45 ms to 85 ms compared with a wired desktop mouse on a 144 Hz monitor, even when your biological reflex is identical.',
      },
      {
        q: 'Does ReflexGauge store my scores on an external server?',
        a: 'No account is required. All timing loops run locally via performance.now() and your personal bests and Skill Passport history stay in your browser localStorage unless you choose to share a summary card.',
      },
    ],
    footerDesc:
      'Browser-native human telemetry lab for reaction time, clicking cadence, hearing frequency, aim precision, and cognitive speed. Zero login required.',
    footerTools: 'Interactive Tests',
    footerLangs: 'Languages',
    footerLegal: 'Site & Research',
    ui: {
      startBtn: 'Start Test',
      retryBtn: 'Try Again',
      waitSignal: 'Wait for Green',
      clickNow: 'CLICK NOW',
      tooSoon: 'Too Early: Wait for Green',
      roundLabel: 'Trial',
      averageLabel: 'Average',
      bestLabel: 'Best',
      percentileLabel: 'Percentile',
      shareScore: 'Share Skill Passport',
      allTestsHeading: 'Complete Human Telemetry Suite',
      benchmarksHeading: 'Research Guides & Hardware Telemetry',
      compareHeading: 'Head-to-Head Cohort Comparisons',
      faqHeading: 'Frequently Asked Questions',
      dailyChallengeCta: 'Play Today’s 3-Stage Gauntlet',
      reactionCardTitle: 'Visual Reaction Time',
      reactionCardDesc: '5-round millisecond reflex test with F1 and esports percentiles.',
      cpsCardTitle: 'CPS Click Speed',
      cpsCardDesc: '1s, 5s, 10s, and 60s cadence tracker for regular, jitter, and butterfly clicking.',
      hearingCardTitle: 'Hearing Age Sweep',
      hearingCardDesc: 'Pure Web Audio sine generator from 8 kHz to 20 kHz mapped to ISO 7029 norms.',
      aimCardTitle: 'Aim Precision Trainer',
      aimCardDesc: '30-target speed and accuracy grid measuring hit rate and time-to-target.',
      colorCardTitle: 'Color Shade Vision',
      colorCardDesc: 'Progressive odd-tile contrast test quantifying chromatic sensitivity.',
      memoryCardTitle: 'Number Memory Span',
      memoryCardDesc: 'Escalating digit recall test benchmarking working memory capacity.',
      typingCardTitle: 'Typing Speed (WPM)',
      typingCardDesc: '30-second clean prose test tracking net WPM and keystroke accuracy.',
      dailyCardTitle: 'Daily Reflex Gauntlet',
      dailyCardDesc: 'Seeded 3-stage daily challenge with shareable composite rating.',
      passportBtn: 'Open Skill Passport',
      embedCta: 'Embed Free Widget',
      liveTestBadge: 'Live Browser Telemetry',
      privacyBadge: '100% Client-Side • Zero Login',
    },
  },

  es: {
    code: 'es',
    nativeName: 'Español',
    hreflang: 'es',
    prefix: '/es',
    nav: {
      arena: 'Pruebas',
      reaction: 'Tiempo de Reacción',
      cps: 'Test CPS',
      hearing: 'Edad Auditiva',
      aim: 'Puntería',
      color: 'Visión de Color',
      daily: 'Reto Diario',
      benchmarks: 'Estudios',
      embed: 'Insertar',
      about: 'Acerca de',
    },
    homeTitle: 'Test de Tiempo de Reacción en Milisegundos | ReflexGauge',
    homeDescription:
      'Mide tu tiempo de reacción visual en milisegundos con precisión de navegador. Compara tu marca con pilotos de F1 (180 ms), jugadores de esports y la media humana.',
    homeH1: 'Test de Tiempo de Reacción Visual',
    homeLead:
      'Telemetría de navegador con performance.now(). Completa 5 rondas aleatorias para obtener tu promedio en ms, percentil global y tarjeta de perfil.',
    cpsTitle: 'Test de CPS: Clics por Segundo (1s a 60s) | ReflexGauge',
    cpsDescription:
      'Calcula tus clics por segundo en modos de 1, 5, 10 y 60 segundos. Compara clic normal, jitter click y butterfly click con gráfica de cadencia.',
    cpsH1: 'Test de Clics por Segundo (CPS)',
    cpsLead:
      'Evalúa tu ráfaga máxima y resistencia en intervalos de 1s, 5s, 10s y 60s con detección de consistencia y percentil al instante.',
    hearingTitle: 'Test de Edad Auditiva: 8 kHz a 20 kHz | ReflexGauge',
    hearingDescription:
      'Descubre la frecuencia más alta que puedes escuchar con un generador sinusoidal puro Web Audio API de 8 kHz a 20 kHz basado en la norma ISO 7029.',
    hearingH1: 'Test de Edad Auditiva y Tono Mosquito',
    hearingLead:
      'Genera tonos senoidales calibrados directamente en tu navegador. Ajusta el volumen al 30% antes de comenzar para proteger tu audición.',
    dailyTitle: 'Reto Diario de Reflejos: Desafío de 3 Fases | ReflexGauge',
    dailyDescription:
      'Completa el reto diario de 3 fases con semilla global: Tiempo de Reacción (3x), Ráfaga CPS de 5s y Visión de Color de 15s. Consigue tu rango diario.',
    dailyH1: 'Reto Diario de Reflejos',
    dailyLead:
      'Una semilla compartida cada día UTC. Supera Reacción Visual (3x), CPS 5s y Visión de Color 15s consecutivos para registrar tu puntuación diaria.',
    faqs: [
      {
        q: '¿Cuál es un buen tiempo de reacción visual humano?',
        a: 'En ordenadores de escritorio, la mediana se sitúa cerca de 255 ms (entre 215 ms y 285 ms en adultos jóvenes). Bajar de 200 ms te coloca en el 10% más rápido, mientras que pilotos de F1 y profesionales de shooters competitivos registran entre 150 ms y 185 ms.',
      },
      {
        q: '¿Cuánto retraso añaden el monitor y el ratón?',
        a: 'Un monitor de oficina de 60 Hz actualiza cada 16,67 ms y suele sumar entre 25 ms y 45 ms de latencia total del sistema. Pasar a un panel de 144 Hz o 240 Hz con un ratón de 1000 Hz reduce habitualmente entre 20 ms y 35 ms el resultado medido.',
      },
      {
        q: '¿Por qué en el móvil el resultado es más lento que en PC?',
        a: 'Las pantallas táctiles añaden escaneo capacitivo y búferes de detección de gestos. Esta cadena de hardware suma entre 45 ms y 85 ms respecto a un ratón con cable en un monitor rápido.',
      },
      {
        q: '¿Es necesario registrarse para guardar mis resultados?',
        a: 'No. Toda la medición corre localmente en tu navegador y tus mejores marcas se almacenan en localStorage sin enviar datos personales.',
      },
    ],
    footerDesc:
      'Laboratorio de telemetría humana en el navegador: tiempo de reacción, velocidad de clic, audición, puntería y memoria. Sin registro.',
    footerTools: 'Pruebas Interactivas',
    footerLangs: 'Idiomas',
    footerLegal: 'Sitio e Investigación',
    ui: {
      startBtn: 'Iniciar Prueba',
      retryBtn: 'Intentar de Nuevo',
      waitSignal: 'Espera al Verde',
      clickNow: 'HAZ CLIC AHORA',
      tooSoon: 'Demasiado Pronto: Espera al Verde',
      roundLabel: 'Ronda',
      averageLabel: 'Promedio',
      bestLabel: 'Mejor',
      percentileLabel: 'Percentil',
      shareScore: 'Compartir Tarjeta',
      allTestsHeading: 'Suite Completa de Telemetría Humana',
      benchmarksHeading: 'Guías de Investigación y Latencia',
      compareHeading: 'Comparativas de Hardware y Grupos',
      faqHeading: 'Preguntas Frecuentes',
      dailyChallengeCta: 'Jugar el Reto Diario de 3 Fases',
      reactionCardTitle: 'Tiempo de Reacción',
      reactionCardDesc: '5 rondas en milisegundos comparadas con F1 y esports.',
      cpsCardTitle: 'Velocidad de Clic (CPS)',
      cpsCardDesc: 'Modos de 1s, 5s, 10s y 60s para clic normal, jitter y butterfly.',
      hearingCardTitle: 'Test de Edad Auditiva',
      hearingCardDesc: 'Tonos senoidales puros de 8 kHz a 20 kHz según ISO 7029.',
      aimCardTitle: 'Entrenador de Puntería',
      aimCardDesc: '30 objetivos para medir velocidad de adquisición y precisión.',
      colorCardTitle: 'Visión Cromática',
      colorCardDesc: 'Matriz progresiva para evaluar sensibilidad al contraste de color.',
      memoryCardTitle: 'Memoria Numérica',
      memoryCardDesc: 'Secuencias crecientes de dígitos para medir memoria operativa.',
      typingCardTitle: 'Velocidad de Escritura',
      typingCardDesc: 'Prueba de 30 segundos en palabras por minuto (WPM) y exactitud.',
      dailyCardTitle: 'Reto Diario',
      dailyCardDesc: 'Desafío de 3 fases con semilla única cada día.',
      passportBtn: 'Abrir Pasaporte',
      embedCta: 'Insertar Widget Gratis',
      liveTestBadge: 'Telemetría en Vivo',
      privacyBadge: '100% Local • Sin Registro',
    },
  },

  pt: {
    code: 'pt',
    nativeName: 'Português',
    hreflang: 'pt',
    prefix: '/pt',
    nav: {
      arena: 'Testes',
      reaction: 'Tempo de Reação',
      cps: 'Teste CPS',
      hearing: 'Idade Auditiva',
      aim: 'Mira',
      color: 'Visão de Cores',
      daily: 'Desafio Diário',
      benchmarks: 'Guias',
      embed: 'Incorporar',
      about: 'Sobre',
    },
    homeTitle: 'Teste de Tempo de Reação em Milissegundos | ReflexGauge',
    homeDescription:
      'Meça seu tempo de reação visual em milissegundos direto no navegador. Compare sua pontuação com pilotos de F1 (180 ms), atletas de esports e a média humana.',
    homeH1: 'Teste de Tempo de Reação Visual',
    homeLead:
      'Telemetria precisa com performance.now(). Complete 5 rodadas aleatórias para calcular sua latência média, percentil global e Passaporte de Habilidades.',
    cpsTitle: 'Teste de CPS: Cliques por Segundo (1s a 60s) | ReflexGauge',
    cpsDescription:
      'Meça sua velocidade de clique em cliques por segundo nos modos 1s, 5s, 10s e 60s. Compare clique normal, jitter click e butterfly click em tempo real.',
    cpsH1: 'Teste de Cliques por Segundo (CPS)',
    cpsLead:
      'Avalie sua explosão de cliques e constância em intervalos de 1s, 5s, 10s e 60s com gráfico de cadência e classificação por percentil.',
    hearingTitle: 'Teste de Idade Auditiva: 8 kHz a 20 kHz | ReflexGauge',
    hearingDescription:
      'Descubra seu limite auditivo de alta frequência com ondas senoidais puras Web Audio API de 8 kHz a 20 kHz, calibrado com referências ISO 7029.',
    hearingH1: 'Teste de Idade Auditiva e Som Mosquito',
    hearingLead:
      'Sintetize tons puros de alta frequência localmente no navegador. Ajuste o volume para 30% antes de iniciar para proteger sua audição.',
    dailyTitle: 'Desafio Diário de Reflexos: 3 Etapas | ReflexGauge',
    dailyDescription:
      'Jogue o desafio diário de 3 etapas com semente global: Tempo de Reação (3x), Rajada CPS de 5s e Visão de Cores de 15s. Compartilhe seu ranking.',
    dailyH1: 'Desafio Diário de Reflexos',
    dailyLead:
      'Uma semente global por dia UTC. Complete Reação Visual (3x), CPS 5s e Visão de Cores 15s em sequência para registrar seu score diário.',
    faqs: [
      {
        q: 'Qual é um bom tempo de reação visual humano?',
        a: 'Em desktops, a mediana fica perto de 255 ms (geralmente entre 215 ms e 285 ms para adultos jovens). Marcas abaixo de 200 ms colocam você no top 10%, enquanto pilotos de Fórmula 1 e jogadores profissionais registram entre 150 ms e 185 ms.',
      },
      {
        q: 'Quanto atraso meu monitor e mouse adicionam?',
        a: 'Uma tela de 60 Hz atualiza a cada 16,67 ms e costuma adicionar de 25 ms a 45 ms de latência total no navegador. Um monitor de 144 Hz ou 240 Hz com mouse de 1000 Hz reduz tipicamente de 20 ms a 35 ms no tempo medido.',
      },
      {
        q: 'Por que o teste no celular marca tempos maiores que no PC?',
        a: 'Telas sensíveis ao toque usam varredura de digitalizador e filtros de gestos que adicionam de 45 ms a 85 ms extras em comparação a um mouse com fio.',
      },
      {
        q: 'Meus resultados ficam salvos em algum servidor?',
        a: 'Não é preciso criar conta. Os cronômetros rodam localmente e seu histórico fica armazenado apenas no localStorage do seu navegador.',
      },
    ],
    footerDesc:
      'Laboratório de telemetria humana no navegador para tempo de reação, CPS, audição, mira e digitação. Sem cadastro.',
    footerTools: 'Testes Interativos',
    footerLangs: 'Idiomas',
    footerLegal: 'Site e Pesquisa',
    ui: {
      startBtn: 'Iniciar Teste',
      retryBtn: 'Tentar Novamente',
      waitSignal: 'Espere o Verde',
      clickNow: 'CLIQUE AGORA',
      tooSoon: 'Cedo Demais: Espere o Verde',
      roundLabel: 'Rodada',
      averageLabel: 'Média',
      bestLabel: 'Melhor',
      percentileLabel: 'Percentil',
      shareScore: 'Compartilhar Passaporte',
      allTestsHeading: 'Suíte Completa de Telemetria Humana',
      benchmarksHeading: 'Guias de Pesquisa e Latência',
      compareHeading: 'Comparativos de Hardware e Perfis',
      faqHeading: 'Perguntas Frequentes',
      dailyChallengeCta: 'Jogar o Desafio Diário',
      reactionCardTitle: 'Tempo de Reação',
      reactionCardDesc: '5 rodadas em milissegundos comparadas com F1 e esports.',
      cpsCardTitle: 'Velocidade de Clique (CPS)',
      cpsCardDesc: 'Modos 1s, 5s, 10s e 60s para clique normal, jitter e butterfly.',
      hearingCardTitle: 'Idade Auditiva',
      hearingCardDesc: 'Tons senoidais de 8 kHz a 20 kHz baseados na norma ISO 7029.',
      aimCardTitle: 'Treino de Mira',
      aimCardDesc: '30 alvos para medir velocidade de resposta e precisão.',
      colorCardTitle: 'Visão de Cores',
      colorCardDesc: 'Grade progressiva de contraste para testar percepção cromática.',
      memoryCardTitle: 'Memória Numérica',
      memoryCardDesc: 'Sequências crescentes de dígitos para avaliar memória de trabalho.',
      typingCardTitle: 'Velocidade de Digitação',
      typingCardDesc: 'Teste de 30 segundos medindo WPM líquido e precisão.',
      dailyCardTitle: 'Desafio Diário',
      dailyCardDesc: 'Três etapas diárias com nota composta compartilhável.',
      passportBtn: 'Abrir Passaporte',
      embedCta: 'Incorporar Widget Grátis',
      liveTestBadge: 'Telemetria ao Vivo',
      privacyBadge: '100% Local • Sem Login',
    },
  },

  ja: {
    code: 'ja',
    nativeName: '日本語',
    hreflang: 'ja',
    prefix: '/ja',
    nav: {
      arena: 'テスト一覧',
      reaction: '反応速度',
      cps: '連打テスト',
      hearing: '耳年齢',
      aim: 'エイム練習',
      color: '色彩感覚',
      daily: 'デイリー挑戦',
      benchmarks: '研究ガイド',
      embed: '埋め込み',
      about: '概要',
    },
    homeTitle: '反応速度テスト（ミリ秒計測・偏差値判定）| ReflexGauge',
    homeDescription:
      '視覚反応速度をミリ秒単位で精密計測。F1ドライバー（180ms）、eスポーツプロ、一般平均（255ms）と比較して自分の反射神経ランクを確認できます。',
    homeH1: '視覚反応速度テスト',
    homeLead:
      'performance.now() による高精度ブラウザ計測。ランダムな5回の試行から平均ミリ秒、上位パーセンタイル、スキルパスポートを算出します。',
    cpsTitle: '連打速度テスト（CPS計測 1秒〜60秒）| ReflexGauge',
    cpsDescription:
      '1秒・5秒・10秒・60秒モードで1秒あたりのクリック数（CPS）を計測。通常クリック、ジッタークリック、バタフライクリックの速度を比較できます。',
    cpsH1: 'クリック連打速度テスト（CPS）',
    cpsLead:
      '1秒・5秒・10秒・60秒の4モードで瞬間連打力と持久力を計測。リアルタイムの打鍵ペースと上位パーセンタイルを即座に表示します。',
    hearingTitle: 'モスキート音・耳年齢テスト（8kHz〜20kHz）| ReflexGauge',
    hearingDescription:
      'Web Audio API の純粋な正弦波で8kHzから20kHzまでの可聴上限周波数を測定。ISO 7029:2017の年齢別基準と照合して耳年齢を推定します。',
    hearingH1: 'モスキート音・耳年齢テスト',
    hearingLead:
      'ブラウザ上で高周波の正弦波を直接生成します。耳を保護するため、開始前に必ず音量を30%程度に下げてからテストしてください。',
    dailyTitle: 'デイリー反射神経ガントレット（3種目総合）| ReflexGauge',
    dailyDescription:
      '毎日更新される世界共通シードで「反応速度(3回)・5秒連打・15秒色彩識別」の3種目に連続挑戦。今日の総合スコアとランクを共有できます。',
    dailyH1: 'デイリー反射神経ガントレット',
    dailyLead:
      'UTC日付ごとに共通シードを生成。反応速度(3回)・5秒CPS・15秒色彩スプリントを連続クリアして本日の総合スコアを確定しましょう。',
    faqs: [
      {
        q: '人間の視覚反応速度の平均はどのくらいですか？',
        a: 'PCブラウザでの一般的な中央値は約255ms（18〜35歳では215ms〜285ms）です。200ms未満は上位10%に入り、プロFPS選手やF1ドライバーは高リフレッシュ環境で150ms〜185msを記録します。',
      },
      {
        q: 'モニターやマウスはどれくらい遅延を増やしますか？',
        a: '60Hzモニターは1フレームに16.67msかかり、一般的なマウスやブラウザ描画と合わせると25ms〜45msの遅延が発生します。144Hz〜240Hzモニターと1000Hzポーリング対応マウスに変えると、計測値が20ms〜35ms改善することが一般的です。',
      },
      {
        q: 'スマホだとPCより反応速度が遅くなるのはなぜですか？',
        a: 'スマートフォンのタッチパネル走査とジェスチャー判定処理により、有線マウスと高速モニターの組み合わせに比べて45ms〜85msほどのハードウェア遅延が加算されます。',
      },
      {
        q: 'スコアは外部サーバーに送信されますか？',
        a: 'アカウント登録は不要です。計測はすべてブラウザ内で完結し、ベスト記録は端末の localStorage にのみ保存されます。',
      },
    ],
    footerDesc:
      '反応速度・クリック連打・耳年齢・エイム精度・タイピングをログイン不要で精密計測できるブラウザテレメトリラボ。',
    footerTools: '計測テスト',
    footerLangs: '言語',
    footerLegal: 'サイト情報・研究',
    ui: {
      startBtn: 'テスト開始',
      retryBtn: 'もう一度挑戦',
      waitSignal: '緑になるまで待機',
      clickNow: '今すぐクリック',
      tooSoon: 'フライング：緑を待ってください',
      roundLabel: '試行',
      averageLabel: '平均',
      bestLabel: '最速',
      percentileLabel: '上位率',
      shareScore: 'スコアカードを共有',
      allTestsHeading: 'ヒューマンテレメトリ計測スイート',
      benchmarksHeading: '研究ガイド・遅延解説',
      compareHeading: 'ハードウェア・層別比較データ',
      faqHeading: 'よくある質問',
      dailyChallengeCta: '今日の3種目デイリーに挑戦',
      reactionCardTitle: '視覚反応速度',
      reactionCardDesc: '5回計測の平均msをF1やプロ基準と比較。',
      cpsCardTitle: 'クリック連打 (CPS)',
      cpsCardDesc: '1秒・5秒・10秒・60秒の連打速度と安定度を計測。',
      hearingCardTitle: 'モスキート音・耳年齢',
      hearingCardDesc: '8kHz〜20kHzの純音スイープで可聴上限を確認。',
      aimCardTitle: 'エイム精度トレーナー',
      aimCardDesc: '30ターゲットの捕捉速度と命中率を計測。',
      colorCardTitle: '色彩識別テスト',
      colorCardDesc: '微妙な色差を見抜くコントラスト感度テスト。',
      memoryCardTitle: '数字記憶スパン',
      memoryCardDesc: '桁数が増える短期ワーキングメモリテスト。',
      typingCardTitle: 'タイピング速度 (WPM)',
      typingCardDesc: '30秒間の正味WPMと入力正確率を測定。',
      dailyCardTitle: 'デイリーガントレット',
      dailyCardDesc: '毎日更新の3種目連続チャレンジ。',
      passportBtn: 'スキルパスポートを見る',
      embedCta: '無料ウィジェット埋め込み',
      liveTestBadge: 'リアルタイム計測',
      privacyBadge: '完全ローカル計測・登録不要',
    },
  },

  de: {
    code: 'de',
    nativeName: 'Deutsch',
    hreflang: 'de',
    prefix: '/de',
    nav: {
      arena: 'Alle Tests',
      reaction: 'Reaktionszeit',
      cps: 'CPS Test',
      hearing: 'Hörtest',
      aim: 'Aim Trainer',
      color: 'Farbsehen',
      daily: 'Tages-Challenge',
      benchmarks: 'Studien',
      embed: 'Einbetten',
      about: 'Über uns',
    },
    homeTitle: 'Reaktionstest in Millisekunden: Human Benchmark | ReflexGauge',
    homeDescription:
      'Miss deine visuelle Reaktionszeit auf die Millisekunde genau im Browser. Vergleiche dich mit Formel-1-Fahrern (180 ms), Esports-Profis und dem Durchschnitt.',
    homeH1: 'Visueller Reaktionszeit-Test',
    homeLead:
      'Präzise Browser-Telemetrie mit performance.now(). Absolviere 5 zufällige Durchgänge für deinen Medianwert, dein Perzentil und deinen Skill Passport.',
    cpsTitle: 'CPS Test: Klicks pro Sekunde (1s bis 60s) | ReflexGauge',
    cpsDescription:
      'Miss deine Klickgeschwindigkeit in 1s-, 5s-, 10s- und 60s-Modi. Vergleiche normales Klicken, Jitter Click und Butterfly Click mit Live-Kurve.',
    cpsH1: 'Klicks pro Sekunde (CPS) Test',
    cpsLead:
      'Teste Spitzen-Klickfrequenz und Ausdauer über 1s, 5s, 10s und 60s mit Konstanzanalyse und sofortigem Perzentil-Ranking.',
    hearingTitle: 'Hörtest & Höralter: Sinuston 8-20 kHz | ReflexGauge',
    hearingDescription:
      'Ermittle deine obere Hörgrenze per Web Audio API Sinuston von 8 kHz bis 20 kHz, eingeordnet anhand der Norm ISO 7029:2017.',
    hearingH1: 'Hochfrequenz-Hörtest & Höralter',
    hearingLead:
      'Erzeuge kalibrierte Sinustöne lokal im Browser. Stelle die Lautstärke vor dem Start auf etwa 30%, um dein Gehör zu schützen.',
    dailyTitle: 'Täglicher Reflex-Parcours: 3-Stufen-Challenge | ReflexGauge',
    dailyDescription:
      'Spiele den täglichen 3-Stufen-Parcours mit globalem UTC-Seed: Reaktionszeit (3x), 5-Sekunden-CPS und 15-Sekunden-Farbtest. Teile deinen Tagesrang.',
    dailyH1: 'Täglicher Reflex-Parcours',
    dailyLead:
      'Ein gemeinsamer Seed pro UTC-Tag. Meistere Reaktionszeit (3x), 5s-CPS und 15s-Farbsehen direkt hintereinander für deine Tageswertung.',
    faqs: [
      {
        q: 'Was ist eine gute menschliche Reaktionszeit?',
        a: 'Am Desktop liegt der Median bei rund 255 ms (typisch 215 ms bis 285 ms bei jungen Erwachsenen). Werte unter 200 ms gehören zu den schnellsten 10%, während Formel-1-Fahrer und FPS-Profis auf schnellen Displays 150 ms bis 185 ms erreichen.',
      },
      {
        q: 'Wie viel Latenz fügen Monitor und Maus hinzu?',
        a: 'Ein 60-Hz-Büromonitor aktualisiert alle 16,67 ms und erzeugt zusammen mit Browser-Compositing oft 25 ms bis 45 ms Systemlatenz. Ein 144-Hz- oder 240-Hz-Display mit 1000-Hz-Maus senkt den Messwert häufig um 20 ms bis 35 ms.',
      },
      {
        q: 'Warum bin ich am Smartphone langsamer als am PC?',
        a: 'Touch-Digitizer und Gestenpuffer auf Smartphones addieren meist 45 ms bis 85 ms Hardware-Verzögerung im Vergleich zu einer kabelgebundenen Maus.',
      },
      {
        q: 'Werden meine Testergebnisse auf einem Server gespeichert?',
        a: 'Nein. Alle Zeitmessungen laufen lokal im Browser und deine Bestwerte bleiben privat im localStorage.',
      },
    ],
    footerDesc:
      'Browser-Telemetrielabor für Reaktionszeit, Klickgeschwindigkeit, Hörgrenze, Zielpräzision und Tippgeschwindigkeit ohne Anmeldung.',
    footerTools: 'Interaktive Tests',
    footerLangs: 'Sprachen',
    footerLegal: 'Seite & Forschung',
    ui: {
      startBtn: 'Test starten',
      retryBtn: 'Erneut versuchen',
      waitSignal: 'Auf Grün warten',
      clickNow: 'JETZT KLICKEN',
      tooSoon: 'Zu früh: Auf Grün warten',
      roundLabel: 'Runde',
      averageLabel: 'Schnitt',
      bestLabel: 'Bestwert',
      percentileLabel: 'Perzentil',
      shareScore: 'Skill Passport teilen',
      allTestsHeading: 'Komplette Telemetrie-Testreihe',
      benchmarksHeading: 'Forschungsguides & Hardware-Latenz',
      compareHeading: 'Direkte Kohorten- & Hardware-Vergleiche',
      faqHeading: 'Häufig gestellte Fragen',
      dailyChallengeCta: 'Tägliche 3-Stufen-Challenge starten',
      reactionCardTitle: 'Visuelle Reaktionszeit',
      reactionCardDesc: '5-Runden-Test in Millisekunden mit F1- und Esports-Normen.',
      cpsCardTitle: 'Klickgeschwindigkeit (CPS)',
      cpsCardDesc: '1s-, 5s-, 10s- und 60s-Modi für Normal-, Jitter- und Butterfly-Klick.',
      hearingCardTitle: 'Höralter-Frequenztest',
      hearingCardDesc: 'Reine Sinustöne von 8 kHz bis 20 kHz nach ISO 7029.',
      aimCardTitle: 'Aim-Präzisionstrainer',
      aimCardDesc: '30 Ziele zur Messung von Zielzeit und Trefferquote.',
      colorCardTitle: 'Farbkontrast-Test',
      colorCardDesc: 'Stufenweiser Farbvergleich zur Messung der Kontrastschärfe.',
      memoryCardTitle: 'Zahlengedächtnis',
      memoryCardDesc: 'Wachsende Ziffernfolgen für das Kurzzeitgedächtnis.',
      typingCardTitle: 'Tippgeschwindigkeit (WPM)',
      typingCardDesc: '30-Sekunden-Test für Netto-WPM und Tippgenauigkeit.',
      dailyCardTitle: 'Tages-Parcours',
      dailyCardDesc: '3-Stufen-Tageschallenge mit teilbarem Gesamtrang.',
      passportBtn: 'Skill Passport öffnen',
      embedCta: 'Kostenloses Widget einbetten',
      liveTestBadge: 'Live-Browser-Telemetrie',
      privacyBadge: '100% Lokal • Kein Login',
    },
  },

  fr: {
    code: 'fr',
    nativeName: 'Français',
    hreflang: 'fr',
    prefix: '/fr',
    nav: {
      arena: 'Tous les Tests',
      reaction: 'Temps de Réaction',
      cps: 'Test CPS',
      hearing: 'Âge Auditif',
      aim: 'Précision',
      color: 'Vision Couleur',
      daily: 'Défi du Jour',
      benchmarks: 'Guides',
      embed: 'Intégrer',
      about: 'À propos',
    },
    homeTitle: 'Test de Temps de Réaction en Millisecondes | ReflexGauge',
    homeDescription:
      'Mesurez votre temps de réaction visuel à la milliseconde dans le navigateur. Comparez votre score aux pilotes de F1 (180 ms), pros esports et à la moyenne.',
    homeH1: 'Test de Temps de Réaction Visuel',
    homeLead:
      'Télémétrie navigateur haute précision via performance.now(). Complétez 5 essais aléatoires pour calculer votre médiane, votre centile et votre passeport.',
    cpsTitle: 'Test CPS : Clics par Seconde (1s à 60s) | ReflexGauge',
    cpsDescription:
      'Mesurez votre vitesse de clic par seconde sur 1s, 5s, 10s et 60s. Comparez clic classique, jitter click et butterfly click avec courbe de cadence.',
    cpsH1: 'Test de Clics par Seconde (CPS)',
    cpsLead:
      'Évaluez votre vitesse de pointe et votre endurance sur 1s, 5s, 10s et 60s avec suivi de régularité et classement par centile.',
    hearingTitle: 'Test d’Âge Auditif : 8 kHz à 20 kHz | ReflexGauge',
    hearingDescription:
      'Testez votre limite auditive haute fréquence avec des ondes sinusoïdales pures Web Audio API de 8 kHz à 20 kHz selon la norme ISO 7029:2017.',
    hearingH1: 'Test d’Âge Auditif et Son Moustique',
    hearingLead:
      'Synthétisez des fréquences pures localement dans votre navigateur. Réglez votre volume à 30% avant de lancer le test pour préserver votre audition.',
    dailyTitle: 'Défi Quotidien de Réflexes : 3 Épreuves | ReflexGauge',
    dailyDescription:
      'Relevez le défi quotidien en 3 épreuves : Temps de Réaction (3x), Rafale CPS 5s et Vision Couleur 15s. Obtenez votre score composite du jour.',
    dailyH1: 'Défi Quotidien de Réflexes',
    dailyLead:
      'Une graine mondiale renouvelée chaque jour UTC. Enchaînez Réaction Visuelle (3x), CPS 5s et Vision Couleur 15s pour verrouiller votre rang du jour.',
    faqs: [
      {
        q: 'Quel est un bon temps de réaction visuel humain ?',
        a: 'Sur ordinateur, la médiane se situe autour de 255 ms (215 ms à 285 ms chez les jeunes adultes). Passer sous 200 ms vous place dans le top 10%, tandis que les pilotes de F1 et joueurs pros affichent 150 ms à 185 ms.',
      },
      {
        q: 'Quelle latence ajoutent mon écran et ma souris ?',
        a: 'Un écran bureautique 60 Hz rafraîchit toutes les 16,67 ms et introduit souvent 25 ms à 45 ms de latence système totale. Un écran 144 Hz ou 240 Hz avec souris 1000 Hz réduit généralement la mesure de 20 ms à 35 ms.',
      },
      {
        q: 'Pourquoi mon score sur smartphone est-il plus lent que sur PC ?',
        a: 'Les écrans tactiles ajoutent un balayage capacitif et un tampon de reconnaissance de gestes représentant 45 ms à 85 ms supplémentaires par rapport à une souris filaire.',
      },
      {
        q: 'Mes résultats sont-ils envoyés sur un serveur ?',
        a: 'Non. Toutes les mesures s’exécutent localement et vos records restent stockés dans le localStorage de votre navigateur sans création de compte.',
      },
    ],
    footerDesc:
      'Laboratoire de télémétrie humaine dans le navigateur pour temps de réaction, CPS, audition, visée et vitesse de frappe. Sans inscription.',
    footerTools: 'Tests Interactifs',
    footerLangs: 'Langues',
    footerLegal: 'Site & Recherche',
    ui: {
      startBtn: 'Lancer le Test',
      retryBtn: 'Recommencer',
      waitSignal: 'Attendez le Vert',
      clickNow: 'CLIQUEZ MAINTENANT',
      tooSoon: 'Trop Tôt : Attendez le Vert',
      roundLabel: 'Essai',
      averageLabel: 'Moyenne',
      bestLabel: 'Meilleur',
      percentileLabel: 'Centile',
      shareScore: 'Partager le Passeport',
      allTestsHeading: 'Suite Complète de Télémétrie Humaine',
      benchmarksHeading: 'Guides de Recherche & Latence Matérielle',
      compareHeading: 'Comparaisons Matériel & Cohortes',
      faqHeading: 'Questions Fréquentes',
      dailyChallengeCta: 'Jouer le Défi Quotidien',
      reactionCardTitle: 'Temps de Réaction',
      reactionCardDesc: '5 essais en millisecondes face aux références F1 et esports.',
      cpsCardTitle: 'Vitesse de Clic (CPS)',
      cpsCardDesc: 'Modes 1s, 5s, 10s et 60s pour clic normal, jitter et butterfly.',
      hearingCardTitle: 'Âge Auditif',
      hearingCardDesc: 'Balayage sinusoïdal de 8 kHz à 20 kHz selon ISO 7029.',
      aimCardTitle: 'Entraîneur de Visée',
      aimCardDesc: '30 cibles mesurant le temps d’acquisition et la précision.',
      colorCardTitle: 'Vision des Couleurs',
      colorCardDesc: 'Grille progressive de contraste chromatique.',
      memoryCardTitle: 'Mémoire des Chiffres',
      memoryCardDesc: 'Séquences croissantes pour tester la mémoire de travail.',
      typingCardTitle: 'Vitesse de Frappe (WPM)',
      typingCardDesc: 'Test de 30 secondes mesurant les mots par minute nets.',
      dailyCardTitle: 'Défi Quotidien',
      dailyCardDesc: '3 épreuves enchaînées avec score composite partageable.',
      passportBtn: 'Ouvrir le Passeport',
      embedCta: 'Intégrer le Widget Gratuit',
      liveTestBadge: 'Télémétrie en Direct',
      privacyBadge: '100% Local • Sans Compte',
    },
  },

  ko: {
    code: 'ko',
    nativeName: '한국어',
    hreflang: 'ko',
    prefix: '/ko',
    nav: {
      arena: '전체 테스트',
      reaction: '반응속도',
      cps: '광클 CPS',
      hearing: '청력 나이',
      aim: '에임 연습',
      color: '색감 테스트',
      daily: '일일 챌린지',
      benchmarks: '벤치마크',
      embed: '위젯 삽입',
      about: '소개',
    },
    homeTitle: '반응속도 테스트: 밀리초 정밀 측정 및 상위 백분위 | ReflexGauge',
    homeDescription:
      '브라우저 고정밀 타이머로 시각 반응속도를 밀리초(ms) 단위로 측정하세요. F1 드라이버(180ms), 프로게이머, 일반인 평균(255ms)과 즉시 비교합니다.',
    homeH1: '시각 반응속도 테스트',
    homeLead:
      'performance.now() 기반 정밀 브라우저 텔레메트리. 5회 랜덤 측정으로 평균 지연 시간, 상위 백분위, 스킬 패스포트를 계산합니다.',
    cpsTitle: '광클 CPS 테스트: 초당 클릭 속도 측정 (1초~60초) | ReflexGauge',
    cpsDescription:
      '1초, 5초, 10초, 60초 모드로 초당 클릭 수(CPS)를 측정하세요. 일반 클릭, 지터 클릭, 버터플라이 클릭 속도를 실시간 그래프로 비교합니다.',
    cpsH1: '초당 클릭 속도 (CPS) 테스트',
    cpsLead:
      '1초·5초·10초·60초 구간별 순간 클릭 폭발력과 지속력을 측정하고 실시간 케이던스 및 백분위 등급을 확인하세요.',
    hearingTitle: '청력 나이 테스트: 8kHz~20kHz 고주파 가청 주파수 | ReflexGauge',
    hearingDescription:
      'Web Audio API 순수 사인파로 8kHz부터 20kHz까지의 고주파 가청 한계를 측정하세요. ISO 7029:2017 연령별 기준과 비교합니다.',
    hearingH1: '모기음 및 청력 나이 테스트',
    hearingLead:
      '브라우저에서 직접 정밀 고주파 사인파를 생성합니다. 청력 보호를 위해 시작 전 볼륨을 30% 수준으로 낮춰 주세요.',
    dailyTitle: '일일 반사신경 건틀릿: 3단계 종합 챌린지 | ReflexGauge',
    dailyDescription:
      '매일 갱신되는 글로벌 시드로 반응속도(3회)·5초 CPS·15초 색감 테스트 3단계를 연속 측정하고 오늘의 종합 등급을 공유하세요.',
    dailyH1: '일일 반사신경 건틀릿',
    dailyLead:
      'UTC 기준 매일 하나의 공통 시드가 적용됩니다. 반응속도(3회), 5초 광클, 15초 색감 테스트를 연속 완료해 일일 종합 점수를 기록하세요.',
    faqs: [
      {
        q: '사람의 평균 시각 반응속도는 어느 정도인가요?',
        a: '데스크톱 브라우저 기준 중앙값은 약 255ms(18~35세 성인 215ms~285ms)입니다. 200ms 미만이면 상위 10%이며, 프로 FPS 선수와 F1 드라이버는 고주사율 환경에서 150ms~185ms를 기록합니다.',
      },
      {
        q: '모니터 주사율과 마우스가 반응속도에 얼마나 영향을 주나요?',
        a: '60Hz 모니터는 프레임당 16.67ms가 소요되며 일반 마우스와 합치면 25ms~45ms의 시스템 지연이 생깁니다. 144Hz~240Hz 모니터와 1000Hz 마우스를 사용하면 측정값이 보통 20ms~35ms 단축됩니다.',
      },
      {
        q: '모바일에서 측정하면 PC보다 느리게 나오는 이유는 무엇인가요?',
        a: '스마트폰 터치 패널 스캔과 제스처 판별 버퍼 때문에 유선 마우스·고주사율 PC 환경보다 45ms~85ms의 하드웨어 지연이 추가됩니다.',
      },
      {
        q: '측정 기록이 외부 서버에 저장되나요?',
        a: '로그인 없이 모든 측정이 브라우저 로컬에서 실행되며 개인 최고 기록은 기기의 localStorage에만 저장됩니다.',
      },
    ],
    footerDesc:
      '로그인 없이 반응속도, 광클 CPS, 청력 나이, 에임, 타이핑 속도를 정밀 측정하는 브라우저 텔레메트리 실험실.',
    footerTools: '인터랙티브 테스트',
    footerLangs: '언어 선택',
    footerLegal: '사이트 및 연구',
    ui: {
      startBtn: '테스트 시작',
      retryBtn: '다시 측정',
      waitSignal: '초록색을 기다리세요',
      clickNow: '지금 클릭!',
      tooSoon: '너무 빠름: 초록색을 기다리세요',
      roundLabel: '라운드',
      averageLabel: '평균',
      bestLabel: '최고 기록',
      percentileLabel: '상위 백분위',
      shareScore: '스킬 패스포트 공유',
      allTestsHeading: '전체 휴먼 텔레메트리 테스트',
      benchmarksHeading: '연구 가이드 및 하드웨어 지연 분석',
      compareHeading: '코호트 및 장비 비교 데이터',
      faqHeading: '자주 묻는 질문',
      dailyChallengeCta: '오늘의 3단계 건틀릿 도전',
      reactionCardTitle: '시각 반응속도',
      reactionCardDesc: '5회 밀리초 측정 결과를 F1·프로게이머 기준과 비교.',
      cpsCardTitle: '클릭 속도 (CPS)',
      cpsCardDesc: '1초·5초·10초·60초 일반·지터·버터플라이 클릭 측정.',
      hearingCardTitle: '청력 나이 테스트',
      hearingCardDesc: 'ISO 7029 기준 8kHz~20kHz 순수 사인파 스윕.',
      aimCardTitle: '에임 정확도 트레이너',
      aimCardDesc: '30개 표적의 반응 속도와 명중률을 정밀 측정.',
      colorCardTitle: '색상 대비 시력',
      colorCardDesc: '단계별 미세 색차 판별로 색감 민감도 측정.',
      memoryCardTitle: '숫자 기억력 테스트',
      memoryCardDesc: '자리수가 늘어나는 단기 작업 기억 용량 측정.',
      typingCardTitle: '타이핑 속도 (WPM)',
      typingCardDesc: '30초 영문 타자 순속도와 정확도 측정.',
      dailyCardTitle: '일일 건틀릿',
      dailyCardDesc: '매일 갱신되는 3단계 연속 챌린지.',
      passportBtn: '스킬 패스포트 열기',
      embedCta: '무료 위젯 삽입하기',
      liveTestBadge: '실시간 브라우저 텔레메트리',
      privacyBadge: '100% 로컬 실행 • 로그인 불필요',
    },
  },

  zh: {
    code: 'zh',
    nativeName: '简体中文',
    hreflang: 'zh-Hans',
    prefix: '/zh',
    nav: {
      arena: '全部测试',
      reaction: '反应速度',
      cps: '手速 CPS',
      hearing: '听力年龄',
      aim: '瞄准训练',
      color: '色彩辨识',
      daily: '每日挑战',
      benchmarks: '研究基准',
      embed: '免费嵌入',
      about: '关于',
    },
    homeTitle: '反应速度测试：毫秒级浏览器遥测与人类基准 | ReflexGauge',
    homeDescription:
      '使用高精度浏览器计时器测量毫秒级视觉反应速度。立即对比 F1 车手（180 ms）、职业电竞选手与人类平均值（255 ms）。',
    homeH1: '视觉反应速度测试',
    homeLead:
      '基于 performance.now() 的毫秒级浏览器遥测。完成 5 轮随机变色测试，生成你的中位延迟、全球百分位和技能护照。',
    cpsTitle: '手速 CPS 测试：每秒点击次数测量（1秒至60秒）| ReflexGauge',
    cpsDescription:
      '在 1 秒、5 秒、10 秒和 60 秒模式下测试每秒点击次数（CPS），支持普通点、抖动点（Jitter）与蝴蝶点（Butterfly）实时节奏分析。',
    cpsH1: '每秒点击手速（CPS）测试',
    cpsLead:
      '测试 1 秒、5 秒、10 秒与 60 秒的爆发点击速度和耐力稳定性，实时显示点击节奏曲线与全球百分位。',
    hearingTitle: '听力年龄测试：8 kHz 至 20 kHz 纯正弦波扫频 | ReflexGauge',
    hearingDescription:
      '通过 Web Audio API 在本地生成 8 kHz 至 20 kHz 纯正弦高频音，对照 ISO 7029:2017 年龄听力标准评估你的高频听觉上限。',
    hearingH1: '蚊音与听力年龄测试',
    hearingLead:
      '由浏览器本地合成校准高频正弦波。开始前请将设备音量调至 30% 左右，避免过高声压刺激耳朵。',
    dailyTitle: '每日反应三项赛：全球同种子挑战 | ReflexGauge',
    dailyDescription:
      '每天更新的 3 阶段同种子挑战：视觉反应速度（3轮）、5 秒 CPS 手速爆发与 15 秒色彩辨识。完成后获得可分享的每日综合评级。',
    dailyH1: '每日反应三项赛',
    dailyLead:
      '按 UTC 日期生成全球统一随机种子。连续完成反应速度（3轮）、5 秒 CPS 与 15 秒色彩辨识，锁定今天的综合排名。',
    faqs: [
      {
        q: '人类的视觉反应速度多少算快？',
        a: '在桌面浏览器大样本中，中位数约为 255 ms（18 至 35 岁常见区间为 215 ms 至 285 ms）。低于 200 ms 即进入前 10%，而 F1 车手与职业 FPS 选手在高刷设备上通常为 150 ms 至 185 ms。',
      },
      {
        q: '显示器和鼠标会增加多少测试延迟？',
        a: '普通 60 Hz 办公显示器每帧间隔 16.67 ms，叠加浏览器合成与普通鼠标往往会引入 25 ms 至 45 ms 的系统延迟。升级 144 Hz 或 240 Hz 显示器与 1000 Hz 回报率鼠标后，实测成绩常可缩短 20 ms 至 35 ms。',
      },
      {
        q: '为什么手机触屏测出来的反应速度比电脑慢？',
        a: '手机触控扫描、手势防误触缓冲和 60 Hz 移动端渲染管线通常会比有线鼠标加高刷显示器多出 45 ms 至 85 ms 硬件开销。',
      },
      {
        q: 'ReflexGauge 会把我的测试成绩上传到服务器吗？',
        a: '无需注册账号。所有计时均在浏览器本地完成，你的个人最佳成绩与技能护照记录仅保存在本地 localStorage 中。',
      },
    ],
    footerDesc:
      '免登录浏览器人类表现遥测实验室，提供反应速度、CPS 手速、听力频率、瞄准精度与打字速度基准测试。',
    footerTools: '交互测试',
    footerLangs: '语言版本',
    footerLegal: '站点与研究',
    ui: {
      startBtn: '开始测试',
      retryBtn: '再测一次',
      waitSignal: '等待变绿',
      clickNow: '立即点击',
      tooSoon: '点太早了：请等待变绿',
      roundLabel: '轮次',
      averageLabel: '平均值',
      bestLabel: '最佳成绩',
      percentileLabel: '全球百分位',
      shareScore: '分享技能护照',
      allTestsHeading: '完整人类遥测测试套件',
      benchmarksHeading: '深度研究指南与硬件延迟解析',
      compareHeading: '群体与外设延迟对比',
      faqHeading: '常见问题',
      dailyChallengeCta: '开始今日三项挑战',
      reactionCardTitle: '视觉反应速度',
      reactionCardDesc: '5 轮毫秒级测量，对标 F1 与职业电竞基准。',
      cpsCardTitle: '手速点击（CPS）',
      cpsCardDesc: '1 秒至 60 秒多模式测量普通点、抖动点与蝴蝶点。',
      hearingCardTitle: '听力年龄扫频',
      hearingCardDesc: '8 kHz 至 20 kHz 纯正弦波对照 ISO 7029 标准。',
      aimCardTitle: '瞄准精度训练',
      aimCardDesc: '30 目标点击测试，统计命中率与单靶耗时。',
      colorCardTitle: '色彩分辨测试',
      colorCardDesc: '递进色差矩阵评估视觉对比灵敏度。',
      memoryCardTitle: '数字记忆广度',
      memoryCardDesc: '递增位数记忆测试短期工作记忆上限。',
      typingCardTitle: '打字速度（WPM）',
      typingCardDesc: '30 秒英文纯文本测试净词速与准确率。',
      dailyCardTitle: '每日三项赛',
      dailyCardDesc: '每日统一种子三关连测与综合评分。',
      passportBtn: '查看技能护照',
      embedCta: '免费嵌入小组件',
      liveTestBadge: '实时浏览器遥测',
      privacyBadge: '100% 本地运行 • 零登录',
    },
  },
};

export function getLocale(code?: string): LocalePack {
  if (!code) return LOCALES.en;
  const key = code.toLowerCase() as LocaleCode;
  return LOCALES[key] ?? LOCALES.en;
}
