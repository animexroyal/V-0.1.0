/* ---------- perfil e configurações ----------
   Mantém as ideias do perfil antigo (viewProfile/openSettings): avatar
   trocável pelo ícone de editar sobre ele, nome editável, nível/XP,
   arena e troféus (atuais, máximo e máximo da temporada anterior),
   temporada de 15 dias das arenas, estatísticas, conta e som.
   A trilha de níveis fica em Eventos, não no perfil.
   A música ainda NÃO entra: só o botão de ligar/desligar e os volumes
   (música 0.7 e efeitos de batalha 0.9, como no código antigo), prontos
   para a trilha que será criada depois. */
(function(){
function $(id){ return document.getElementById(id); }
function fmt(n){ return n.toLocaleString("pt-BR"); }
function esc(t){ return t.replace(/[&<>"']/g, function(c){
  return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
var STAR = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4l6 12.6L44 18.4l-10.2 9.6 2.7 13.8L24 35.2l-12.5 6.6 2.7-13.8L4 18.4l14-1.8z" fill="#ffc93c" stroke="#b45309" stroke-width="2.5" stroke-linejoin="round"/></svg>';
var TROPHY = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 6h20v6c6-2 10 1 10 6 0 6-5 10-11 11-1 3-3 5-6 6v5h7v6H14v-6h7v-5c-3-1-5-3-6-6C9 28 4 24 4 18c0-5 4-8 10-6V6z" fill="#ffc93c" stroke="#b45309" stroke-width="2.5"/></svg>';
var PENCIL = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M34 6l8 8L18 38l-10 3 3-10z" fill="#ffe08a" stroke="#b45309" stroke-width="2.5" stroke-linejoin="round"/><path d="M29 11l8 8" stroke="#b45309" stroke-width="2.5"/></svg>';
var GOOGLE = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z" fill="#4285F4"/><path d="M6.3 14.7l6.6 4.8C14.5 15.1 18.9 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" fill="#EA4335"/><path d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" fill="#34A853"/><path d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" fill="#FBBC05"/></svg>';
var CAM = '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="14" width="38" height="26" rx="6" fill="#fff"/><path d="M17 14l4-6h6l4 6" fill="#fff"/><circle cx="24" cy="27" r="7" fill="#ec4899"/><circle cx="24" cy="27" r="3.4" fill="#fff"/></svg>';
var ICONS = {
  win:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 6l22 22M40 6L18 28" stroke="#e5e7eb" stroke-width="5" stroke-linecap="round"/><path d="M27 33l7 7M21 33l-7 7" stroke="#d97706" stroke-width="5" stroke-linecap="round"/><circle cx="36" cy="42" r="3.4" fill="#ffc93c"/><circle cx="12" cy="42" r="3.4" fill="#ffc93c"/></svg>',
  loss:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4l16 6v12c0 11-7 18-16 22C15 40 8 33 8 22V10z" fill="#64748b" stroke="#cbd5e1" stroke-width="2.5" stroke-linejoin="round"/><path d="M18 18l12 12M30 18L18 30" stroke="#fca5a5" stroke-width="4.5" stroke-linecap="round"/></svg>',
  play:'<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="19" fill="#2563eb" stroke="#bae6fd" stroke-width="3"/><path d="M19 15l14 9-14 9z" fill="#fff"/></svg>',
  pct:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M38 8L10 40" stroke="#4ade80" stroke-width="5" stroke-linecap="round"/><circle cx="14" cy="14" r="7" fill="none" stroke="#4ade80" stroke-width="4.5"/><circle cx="34" cy="34" r="7" fill="none" stroke="#4ade80" stroke-width="4.5"/></svg>',
  tower:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M12 42V16l-3-8h8l2 5h10l2-5h8l-3 8v26z" fill="#a78bfa" stroke="#ddd6fe" stroke-width="2.5" stroke-linejoin="round"/><path d="M20 42V32a4 4 0 0 1 8 0v10z" fill="#2a1450"/><circle cx="24" cy="22" r="3" fill="#ffc93c"/></svg>',
  chest:'<img src="assets/bau-comum.webp?v=2026.12.16.10" alt="">',
  music:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M18 36V12l20-4v22" fill="none" stroke="#ff9ec7" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="13" cy="37" r="6" fill="#ec4899" stroke="#fbcfe8" stroke-width="2.5"/><circle cx="33" cy="31" r="6" fill="#a855f7" stroke="#ddd6fe" stroke-width="2.5"/></svg>',
  vol:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 19v10h8l13 11V8L16 19z" fill="#38bdf8" stroke="#bae6fd" stroke-width="2.5" stroke-linejoin="round"/><path d="M34 17c3 4 3 10 0 14M38.5 13c5 6.5 5 15.5 0 22" fill="none" stroke="#7dd3fc" stroke-width="3.5" stroke-linecap="round"/></svg>',
  sfx:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M26 4L10 28h11l-3 16 18-26H24z" fill="#ffc93c" stroke="#b45309" stroke-width="2.5" stroke-linejoin="round"/></svg>',
  gear:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6a18 18 0 1 0 0 36 18 18 0 0 0 0-36z" fill="none" stroke="#cdbcf5" stroke-width="4"/><circle cx="24" cy="24" r="6" fill="#cdbcf5"/><path d="M24 2v8M24 38v8M2 24h8M38 24h8M8.5 8.5l5.6 5.6M33.9 33.9l5.6 5.6M39.5 8.5l-5.6 5.6M14.1 33.9l-5.6 5.6" stroke="#cdbcf5" stroke-width="4" stroke-linecap="round"/></svg>',
  user:'<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="16" r="9" fill="#cdbcf5"/><path d="M6 42c2-10 9-15 18-15s16 5 18 15z" fill="#cdbcf5"/></svg>',
  fullscreen:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 18V8a2 2 0 0 1 2-2h10M30 6h10a2 2 0 0 1 2 2v10M42 30v10a2 2 0 0 1-2 2H30M18 42H8a2 2 0 0 1-2-2V30" fill="none" stroke="#7dd3fc" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 17l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z" fill="#ffc93c"/></svg>'
};


/* ---------- notas da Versao 0.1.0 (patch notes) ----------
   Texto unico, pronto para copiar e colar: o que aparece na folha e
   exatamente o que o botao Copiar coloca na area de transferencia. */
var GAME_VERSION = "0.1.0";
var PATCH_NOTES_010 = "🌸 ANIMEX ROYAL VALPHA FECHADA — VERSÃO 0.1.0 🌸\nNotas da versão (patch notes)\n\nA versão antiga era a 0.0.2, alpha aberta. Esta é a 0.1.0, alpha fechada.\n\nComparando com a 0.0.2 (alpha aberta) — que tinha 35 heróis, 5 poderes, 5 arenas e a campanha com 15 fases em 5 capítulos — a 0.1.0 (alpha fechada) chega com lobby novo, identidade própria e um monte de sistema novo. Tudo que foi adicionado e mudado está aqui:\n\n━━━━━━━━━━━━━━━━━━━━\n🏠 LOBBY NOVO E IDENTIDADE\n━━━━━━━━━━━━━━━━━━━━\n• Lobby totalmente novo, com identidade própria: roxo, rosa sakura e dourado.\n• A arena atual fica no centro do lobby, igual ao Clash Royale. Tocando nela, abre a Trilha de Troféus.\n• Logo novo (o desenho antigo, mais 3D e nas cores do HUD novo) na tela de carregamento, com barra rosa sakura de 5 segundos.\n• Menu inferior novo: Início, Pets, Coleção, História, Loja e Perfil.\n• Botões laterais no lobby: Baú Diário e Eventos.\n• Moedas com nome e arte próprios: Ryōs de Ouro e Cristal (a gema rosa lapidada).\n• O jogo agora se chama Animex Royal VAlpha Fechada, inclusive no arquivo baixado.\n• Dá para baixar/instalar o jogo como aplicativo, com ícone na tela inicial do aparelho.\n• Configurações com tela cheia, música (liga/desliga e volume) e volume dos efeitos de batalha.\n\n━━━━━━━━━━━━━━━━━━━━\n🌸 COMEÇO DO JOGO E TUTORIAL\n━━━━━━━━━━━━━━━━━━━━\n• Na primeira abertura (ou depois de apagar o progresso), a Ayumi pergunta: Pro Player ou Noob?\n• Quem escolhe Noob entra no tutorial inicial guiado, com a Ayumi explicando passo a passo (o jogo pausa enquanto ela explica).\n• Escolher Pro Player não dá recompensa, e escolher Noob também não: o tutorial inicial é uma partida à parte, fora dos marcos e fora da trilha — ele só ensina a batalhar.\n• Depois dele (ou direto, para o Pro Player), a Arena Tutorial (Academia) contra uma IA bem fraca tem trilha de recompensas de 5 marcos: Banner de Boas-Vindas no marco 1, Ryōs de Ouro, a Moldura da Academia no marco 3 e um Baú Comum no marco 5, que libera a Arena 1.\n• Jogador novo começa só com as 4 cartas da Arena 1 e com 0 de Essência de Pet.\n\n━━━━━━━━━━━━━━━━━━━━\n🏆 ARENAS E TRILHA DE TROFÉUS\n━━━━━━━━━━━━━━━━━━━━\n• De 5 arenas, agora são 11: a Arena Tutorial (Academia) + 10 arenas.\n• Arena 1 · Reino das Cerejeiras (0 troféus)\n• Arena 2 · Floresta Mística (300)\n• Arena 3 · Reino Vulcânico (700)\n• Arena 4 · Cidade Cyberpunk (1.200)\n• Arena 5 · Templo Celestial (1.800)\n• Arena 6 · Reino de Gelo Eterno (2.600)\n• Arena 7 · Deserto das Pirâmides Douradas (3.500)\n• Arena 8 · Ilha Pirata Tempestuosa (4.500)\n• Arena 9 · Abismo Submarino Luminoso (5.800)\n• Arena 10 · Trono do Dragão Sombrio (7.500)\n• Trilha de Troféus alongada até 10.000 troféus, com recompensas espaçadas e marcos vazios entre os prêmios, igual à trilha do Clash Royale.\n• Cada arena tem arte própria no lobby, na trilha e no campo de batalha (decoração rica nas bordas, centro jogável limpo, rio e pontes no tema da arena).\n• Arena bloqueada aparece com cadeado; ao subir de arena, libera as cartas, os pets, os equipamentos especiais e a moldura daquela arena.\n• Temporada das arenas de 15 dias: na virada, os troféus das arenas descem conforme a faixa (abaixo de 1.200 não desce). Só as arenas descem — Modo História, cartas, equipamentos e conquistas não resetam.\n• As torres sobem de nível junto com o jogador (XP = nível do jogador = nível das torres, até o nível 15), e a vida/dano base das torres também sobe conforme a arena. A IA joga equilibrada, no mesmo nível e na mesma arena.\n\n━━━━━━━━━━━━━━━━━━━━\n🃏 CARTAS: DE 40 PARA 46\n━━━━━━━━━━━━━━━━━━━━\n• Continuam os 35 heróis e os 5 poderes (40 cartas), agora com arte nova em pose de ação de batalha, fundo temático e moldura pela raridade (sem número, sem classe escrita, só o nome e o selo de custo de Mana Sakura).\n• NOVA raridade GOD: 6 cartas dos deuses (Sylvaris, Ignivar, Nerith, Ventara, Aurelion e Nocthar), com moldura celestial ciano-violeta-rosa, cadeado celestial e selo EM BREVE. Total: 46 cartas.\n• Cada arena libera seu conjunto de 4 cartas (40 cartas / 10 arenas), igual ao Clash Royale: carta de arena acima da sua fica bloqueada com cadeado, não cai em baú e não aparece comprável na loja. Ao subir de arena, o conjunto dela entra no sorteio dos baús e nas ofertas.\n• Raridades das cartas: Comum, Rara, Épica, Lendária, Mítica e GOD. Quanto maior a arena, mais raras as cartas do conjunto.\n• Alguns nomes foram trocados por nomes de anime: Daiki, Takeshi, Renji, Elina, Daisuke, Reo, Fumio, Reika, Yuki, Raito, Marin, Toma, Rin, Goro, Momo e Kai. O mestre lendário continua se chamando Gabriel, em homenagem ao criador do jogo.\n• Coleção nova e mais limpa: abas de Cartas, Baralho, Equipamentos e Catálogo, com botão Filtro (rosinha sakura) e botão ? com as informações e porcentagens dos baús.\n• Baralho de 8 cartas, montado tocando nas cartas da coleção.\n• Detalhe completo de cada carta, rolando para baixo: custo de Mana Sakura, vida, dano, velocidade, alcance, ritmo de ataque, tipo, movimento, alvo, forma de ataque/arma, habilidade, os 6 espaços de equipamento, botão Melhorar e a biografia do personagem na história.\n• Sistema de melhorar cartas: cópias + Ryōs de Ouro sobem o nível, com teto por raridade igual ao Clash Royale — Comum até 14, Rara até 12, Épica até 10, Lendária até 8, Mítica até 6 e GOD até 4. O nível aparece como selo sobre a arte da carta.\n\n━━━━━━━━━━━━━━━━━━━━\n👑 CARTAS GOD (EM BREVE)\n━━━━━━━━━━━━━━━━━━━━\nAs 6 cartas GOD já estão no jogo bloqueadas, com a estrutura de batalha definida no código (tipo, movimento, alvo, vida, dano, velocidade e habilidade, com números provisórios). Elas entram em campo quando os modelos 3D ficarem prontos — por enquanto não entram no baralho, não caem em baús e não aparecem na loja:\n• Sylvaris, a deusa árvore: construção enraizada, não anda e não ataca. Gera +1 de Mana Sakura a cada 7 segundos enquanto estiver de pé (dura até 42s).\n• Ignivar, o dragão: voador, cospe fogo em área. Atravessa o rio e as torres pelo céu; só quem alcança o céu (tropa à distância, voadora ou torre) acerta ele.\n• Ventara, a fênix: voadora e rápida, penas de vento e raio em área, cruzando o campo pelo céu.\n• Nerith, a baleia: foca só nas torres, ignora as tropas. Quando começa a bater numa torre, trava nela e não troca para outra até ela cair.\n• Aurelion, o kirin solar: papel provisório de tropa terrestre de alcance médio; habilidade final ainda vai ser definida.\n• Nocthar, o demônio: conceito em definição — forma ancestral que, ao ser destruída, se divide em dois avatares/demônios menores (estilo Golem), ou invocador de demônios. A decisão vem nas próximas versões.\n\n━━━━━━━━━━━━━━━━━━━━\n⚔️ BATALHA\n━━━━━━━━━━━━━━━━━━━━\n• A energia de batalha agora se chama Mana Sakura (nada de elixir), com HUD estilo Clash Royale e identidade própria.\n• Personagens são bonecos 3D em pé no campo, cada um com as cores e a estética próprias do arquivo original (azul/vermelho só nos personagens das torres principais), sem sombra/plataforma escura embaixo.\n• Campo de batalha com a arte temática da arena atual, torres integradas ao tema e o Rei (com o pet ao lado) em cima da torre principal, de costas para você, virado para o inimigo.\n• Movimentação livre em qualquer direção e ângulo, pelo sistema antigo — nada de grade/modo xadrez. Habilidades, estratégias e IA seguem o código antigo; só o visual novo por cima.\n• Lógica de combate estilo Clash Royale: tropa batendo na torre continua nela mesmo com tropa atrás; a torre do Rei só ataca e só vira alvo depois que uma torre lateral cai.\n• Torre de pé tem física: a tropa contorna, não atravessa. Torre destruída vira escombros compactos, libera a passagem por cima e libera mais área para invocar cartas.\n• Equilíbrio estilo Clash Royale, sem baixar o dano das torres (as cartas é que estavam fortes demais).\n• No minuto final da batalha, a Mana Sakura carrega em dobro (×2) para os dois lados, com anúncio no campo e selo ×2 na barra de mana.\n• Carta pode ser invocada na ponte, mas não na água do rio.\n• Otimização de desempenho: jogo leve e suave mesmo em aparelho intermediário/fraco, inclusive com muita tropa em campo. As texturas dos bonecos 3D carregam no lobby e na tela de carregamento, sem travar a batalha, e o peso morto de arquivos antigos saiu do jogo.\n\n━━━━━━━━━━━━━━━━━━━━\n🛡️ EQUIPAMENTOS (NOVO)\n━━━━━━━━━━━━━━━━━━━━\n• Sistema de equipamentos com 6 espaços por personagem: arma, armadura, elmo, luvas, botas e acessório. Equipar é na carta, pelo detalhe dela.\n• 50 equipamentos no total: 36 normais (6 espaços × 6 raridades: comum, incomum, raro, épico, lendário e mítico) + 14 especiais de arena (recompensas das arenas; os normais vêm nos baús).\n• Bônus de vida, ataque, defesa, velocidade e velocidade de ataque.\n• Inventário compartilhado entre todos os personagens, com artes chibi no padrão das cartas.\n• Equipamento ainda não desbloqueado aparece com cadeado, igual às cartas bloqueadas. Na primeira vez que o jogo abre, os equipamentos ficam bloqueados e desbloqueiam conforme a progressão de abrir baús e subir de arena.\n\n━━━━━━━━━━━━━━━━━━━━\n🎁 BAÚS\n━━━━━━━━━━━━━━━━━━━━\n• 5 baús de raridade com arte 2D anime nova: Comum, Raro, Épico, Lendário e Especial. O baú abre clicando em cima dele, sem botão, com animação de abertura e as cartas reais saindo uma a uma.\n• NOVO Baú Diário (o sexto baú), com ícone próprio em estilo de presente: entrega carta com raridade de acordo com o nível de troféus/arena do jogador. Ele não dá equipamentos e abre só 1 vez a cada 24 horas.\n• Toda vitória entrega um baú: além do prêmio da Trilha de Troféus, vencer sempre rende um baú, e a raridade dele é sorteada — quanto maior a sua arena, maior a chance de vir baú de raridade alta (Épico, Lendário, Especial).\n• Chance de vir equipamento nos baús de raridade: Comum 15%, Raro 30%, Épico 45%, Lendário 65% e Especial 80% — baú de raridade maior traz equipamento de raridade maior e desbloqueia o item na Coleção quando cai.\n• Baús também podem trazer Essência de Pet, com chance e quantidade conforme a raridade do baú.\n• Na loja, 6 Baús de Equipamentos (um por raridade), comprados com Cristal e desbloqueados pela arena, que garantem equipamentos daquela raridade ou acima.\n• Botão ? na Coleção mostra as chances e porcentagens de cada baú.\n\n━━━━━━━━━━━━━━━━━━━━\n🛒 LOJA\n━━━━━━━━━━━━━━━━━━━━\n• Loja reformulada: 6 espaços para comprar cartas, mais raras conforme o nível de arena do jogador (lendárias e míticas compradas com Cristal apenas nas arenas acima). Renova de 24h em 24h com outras cartas.\n• Ofertas especiais em pacotes (Safira, Quartzo e Ametista, cada um com sua cor): itens fixos, sem probabilidade, mostrando o valor X por Y, com limite de compra semanal — comprou o limite, só na semana seguinte de novo.\n• Baús, Baús de Equipamentos, Essência de Pet e troca de Cristal por Ryōs de Ouro.\n• Compra de Cristal com dinheiro real: em breve. Por enquanto, Cristal só se ganha jogando (baús, Baú Diário e Trilha de Troféus).\n\n━━━━━━━━━━━━━━━━━━━━\n🐾 PETS (NOVO)\n━━━━━━━━━━━━━━━━━━━━\n• Aba Pets nova (no lugar da aba Arenas; a arena abre pelo Início, tocando na arena atual).\n• 10 pets com ícone no padrão das cartas e modelo 3D no palco para girar e olhar: Neko, o Gato (Comum) · Panko, o Panda (Comum) · Mochi, o Axolote (Incomum) · Okami, o Lobo (Raro) · Luna, a Coruja (Raro) · Yuki, a Raposa (Épico) · Bolt, o Robô (Épico) · Ryuu, o Dragãozinho (Lendário) · Hana, o Unicórnio (Mítico) · Hinotori, a Fênix (Mítico).\n• Cada pet tem raridade, função (Ataque, Defesa, Suporte ou Controle), habilidade própria com recarga e arena de desbloqueio com cadeado.\n• O pet equipado aparece no perfil e na batalha ao lado do Rei, com habilidade automática sem gastar Mana Sakura.\n• Nível do pet sobe alimentando com Essência de Pet (que vem de baús, loja, missões e recompensas).\n\n━━━━━━━━━━━━━━━━━━━━\n📖 MODO HISTÓRIA (CAMPANHA EXPANDIDA)\n━━━━━━━━━━━━━━━━━━━━\n• A campanha virou Modo História e cresceu: de 5 capítulos/15 fases para 10 capítulos e 30 fases, um capítulo por arena (capítulos 6 a 10 são novos).\n• História original do Animex Royal: o Arquipélago das Sakuras, o Coração Sakura, os Cristais Primordiais, os 5 deuses e o demônio Nocthar. Nem todos os personagens são amigos — alguns trabalham para o demônio.\n• Biografia de cada personagem no detalhe da carta, ligada ao enredo.\n• Cada fase mostra a historinha, os objetivos, o baralho do inimigo e a recompensa antes de batalhar.\n• O botão solto de Campanha saiu do lobby inicial; a história fica na aba própria do menu.\n\n━━━━━━━━━━━━━━━━━━━━\n🎯 EVENTOS, MISSÕES E CONQUISTAS\n━━━━━━━━━━━━━━━━━━━━\n• Tela de Eventos nova, aberta pelo botão lateral do lobby.\n• Missões diárias que reiniciam de 24h em 24h, com recompensas em Ryōs de Ouro, Cristal e XP.\n• 20 conquistas (as do jogo original, mais metas maiores de vitórias, troféus, baús e coleção): conquista feita não se perde, colete a recompensa quando quiser.\n• XP e nível do jogador: ganhar XP em batalhas, missões e conquistas sobe o nível — e o nível do jogador é o nível das torres.\n• Cada conquista também libera um avatar do perfil.\n\n━━━━━━━━━━━━━━━━━━━━\n👤 PERFIL E PERSONALIZAÇÃO\n━━━━━━━━━━━━━━━━━━━━\n• Perfil novo: nome editável, nível/XP, arena e troféus (atuais, pico da temporada e máximo da temporada anterior), temporada das arenas e estatísticas (vitórias, derrotas, partidas, % de vitórias, torres destruídas e baús abertos).\n• Avatar inicial + 20 avatares liberados nas conquistas.\n• 11 molduras de arena para o avatar (da Academia ao Trono do Dragão Sombrio), liberadas conforme a progressão.\n• Banners de perfil (NOVO): 10 banners de arena, liberados ao chegar em cada arena, editáveis no perfil e aparecendo no lobby atrás do avatar. Já vêm desbloqueados os banners Ilha de Treino e Animex Royal (com o logo do jogo); o banner com Sakura, Ayumi e o herói vem dentro do Baú Alpha. O Passe Sakura traz banners exclusivos da temporada.\n• Título de jogador exibido no perfil e no lobby.\n• Configurações: música, volume da música, volume dos efeitos de batalha, tela cheia e baixar aplicativo.\n• Apagar progresso com confirmação (volta a ser jogador novo, com a escolha Pro Player ou Noob).\n• Conta AnimeX e Continuar com Google: em breve, ainda não estão ativos.\n\n━━━━━━━━━━━━━━━━━━━━\n🌐 MODOS DE JOGO\n━━━━━━━━━━━━━━━━━━━━\n• Tela de modos nova pelo botão ao lado do BATALHAR: por enquanto só o modo Online, marcado como disponível em breve (o cartão 1v1 saiu).\n• Partidas clássicas como modo próprio e o online em tempo real vêm nas próximas versões, depois da base atual.\n\n━━━━━━━━━━━━━━━━━━━━\n🌸 PASSE SAKURA (NOVO)\n━━━━━━━━━━━━━━━━━━━━\n• Passe de temporada offline com três trilhas: Grátis (30 espaços, com espaços vazios igual passe de outros jogos), Passe Real (50 espaços) e Passe Real Premium (80 espaços, com todos os prêmios). Ícone no lobby abre a aba do passe, com pétalas de sakura caindo só nela.\n• Prêmios: cartas, Ryōs de Ouro, Cristal, Essência de Pet, equipamentos exclusivos com atributo especial/habilidade própria (inclusive um equipamento simples na trilha grátis), molduras premium sakura com dourado, avatar especial do passe (solto, vai pro catálogo de avatares), título de jogador e banner exclusivo da temporada.\n• Pet exclusivo do passe: Hanami, a Raposinha Sakura (Lendário, Suporte) — dá para tocar nela e ver o modelo 3D girando.\n• Baú Sakura exclusivo do Passe Real Premium.\n• Comprando o passe depois de já ter subido de nível, você libera todas as recompensas dos níveis que já alcançou — nada fica pra trás.\n\n━━━━━━━━━━━━━━━━━━━━\n🎁 BAÚ ALPHA (EXCLUSIVO DA ALPHA FECHADA)\n━━━━━━━━━━━━━━━━━━━━\n• O Baú Alpha chega depois, numa aba própria — ele não vem do tutorial inicial nem da trilha 🌸\n• Quando chegar, vem fechado, nas cores do logo do jogo com o símbolo em 3D, e abre tocando nele, igual aos outros baús. Dentro: carta, Ryōs de Ouro, Cristal, o banner dos 3 personagens (Sakura, Ayumi e o herói) e um equipamento novo de alpha.\n• Equipamento Ultra (raridade nova, dourado e prata): fone de ouvido preto e vermelho em 3D, com selo de quem testou a Alpha Fechada 0.1.0. Ele vai direto pro inventário, fora do catálogo, e dá para ver o modelo 3D girando.\n\n━━━━━━━━━━━━━━━━━━━━\n🔜 EM BREVE / PRÓXIMAS VERSÕES\n━━━━━━━━━━━━━━━━━━━━\n• Cartas GOD jogáveis, com os modelos 3D dos deuses.\n• Modo Online em tempo real e partidas clássicas.\n• Conta AnimeX / login com Google para salvar o progresso.\n• Trilha de música nova do jogo.\n• Compra de Cristal na loja.\n• Check-up de habilidades de cada personagem (ex.: projéteis e bombas explodindo de verdade).\n\nObrigado por testar a alpha fechada! 🌸\n— Gabriel, criador do Animex Royal";
function openPatchNotes(){
  $("pfPatchText").textContent = PATCH_NOTES_010;
  $("pfPatchScrim").classList.add("open");
  var sheet = $("pfPatchScrim").querySelector(".eq-sheet");
  if (sheet) sheet.scrollTop = 0;
  $("pfPatchClose").focus();
}
function closePatchNotes(){ $("pfPatchScrim").classList.remove("open"); }
function copyPatchNotes(btn){
  function done(){
    if (btn){
      var old = btn.textContent;
      btn.textContent = "Nota copiada! \u2713";
      setTimeout(function(){ btn.textContent = old; }, 2200);
    }
    showToast("Notas da Versão " + GAME_VERSION + " copiadas! É só colar onde quiser.");
  }
  function fallback(){
    var ta = document.createElement("textarea");
    ta.value = PATCH_NOTES_010;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select(); ta.setSelectionRange(0, ta.value.length);
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
    if (ok) done();
    else showToast("Não consegui copiar sozinho — segure o texto da nota para selecionar e copiar.");
  }
  if (navigator.clipboard && navigator.clipboard.writeText)
    navigator.clipboard.writeText(PATCH_NOTES_010).then(done, fallback);
  else fallback();
}
$("pfPatchClose").addEventListener("click", closePatchNotes);
$("pfPatchScrim").addEventListener("click", function(e){
  if (e.target === this) closePatchNotes();
});
document.querySelectorAll(".pf-patch-copy").forEach(function(b){
  b.addEventListener("click", function(){ copyPatchNotes(b); });
});

/* estado do perfil (neste exemplo, vive na sessão) */
var DEFAULTS = { name:"Jogador", avatarId:"avatar-00-inicial", frameId:null,
  bannerId:null, titleId:null, musicOn:true, musicVol:70, sfxVol:90 };
var state = { name:DEFAULTS.name, avatarId:DEFAULTS.avatarId, frameId:DEFAULTS.frameId,
  bannerId:DEFAULTS.bannerId, titleId:DEFAULTS.titleId, claimed:{},
  musicOn:DEFAULTS.musicOn, musicVol:DEFAULTS.musicVol, sfxVol:DEFAULTS.sfxVol };
var record = window.__player ? window.__player().trofeus : 0;
var maxArena = window.__player ? window.__player().arena : 0; /* maior arena já alcançada (0 = tutorial) */

/* ---------- temporada das arenas (15 dias, igual ao Clash Royale) ----------
   A cada 15 dias a temporada vira e os troféus das ARENAS descem para um
   limiar abaixo, conforme os troféus atuais. Só as arenas descem: a
   campanha (fases e recompensas), cartas, equipamentos e conquistas NÃO
   resetam. O pico da temporada fica guardado como "máximo da temporada
   anterior" no perfil, e o recorde geral nunca desce. */
var SEASON_MS = 15 * 24 * 60 * 60 * 1000;
var season = { num:1, endsAt:Date.now() + SEASON_MS,
  best:record, prevBest:null };
/* queda por marco: troféus atuais -> troféus no começo da nova temporada */
var SEASON_DROP = [
  {from:18500, to:16200}, {from:17000, to:14800}, {from:15500, to:13500},
  {from:14000, to:12200}, {from:12200, to:10700}, {from:10800, to:9400},
  {from:9000, to:7800}, {from:7500, to:6400}, {from:5800, to:5000},
  {from:4500, to:3900}, {from:3500, to:3000}, {from:2600, to:2200},
  {from:1800, to:1500}, {from:1200, to:1200}
]; /* abaixo de 1.200 não desce: quem está começando não perde progresso */
function seasonDrop(t){
  for (var i = 0; i < SEASON_DROP.length; i++)
    if (t >= SEASON_DROP[i].from) return SEASON_DROP[i].to;
  return t;
}
function arenaFor(t){
  var list = window.__ARENAS || [], cur = list[1] || {tag:"ARENA 1", nome:"Reino das Cerejeiras"};
  list.forEach(function(a){ if (a.min !== null && a.min !== undefined && t >= a.min) cur = a; });
  return cur;
}
function arenaLabel(t){
  if (t === 0 && window.__tutorialState && !window.__tutorialState().done)
    return "Arena Tutorial · Academia";
  var a = arenaFor(t);
  return a.tag.charAt(0) + a.tag.slice(1).toLowerCase() + " · " + a.nome;
}
function seasonLeft(){
  var ms = Math.max(0, season.endsAt - Date.now());
  var sec = Math.floor(ms / 1000);
  return { ms:ms, d:Math.floor(sec / 86400), h:Math.floor(sec % 86400 / 3600),
    m:Math.floor(sec % 3600 / 60), s:sec % 60 };
}
function seasonLeftShort(){
  var l = seasonLeft();
  return l.d > 0 ? l.d + "d " + l.h + "h" : l.h + "h " + l.m + "m";
}
function seasonLeftFull(){
  var l = seasonLeft();
  return (l.d > 0 ? l.d + "d " : "") + l.h + "h " + (l.m < 10 ? "0" : "") + l.m + "m " +
    (l.s < 10 ? "0" : "") + l.s + "s";
}
/* relógio da temporada: atualiza a aba em Eventos e o cartão do perfil
   (não fica mais na frente do lobby) */
function syncSeasonCountdown(){
  var chip = $("evSeasonLeft");
  if (chip) chip.textContent = "Termina em " + seasonLeftShort();
  var ev = $("evSeasonCount");
  if (ev) ev.textContent = seasonLeftFull();
  var c = $("pfSeasonCount");
  if (c) c.textContent = seasonLeftFull();
}
function rollSeason(){
  var cur = window.__player ? window.__player().trofeus : 0;
  var after = seasonDrop(cur);
  season.prevBest = season.best;          /* guarda o pico da temporada que acabou */
  season.num++;
  season.endsAt = Date.now() + SEASON_MS; /* nova temporada de 15 dias */
  season.best = after;
  if (window.__setTrophies) window.__setTrophies(after);
  syncSeasonCountdown();
  if (el.classList.contains("open")) render(true);
  if (window.__refreshEvents) window.__refreshEvents();
  showToast("Temporada " + season.num + " começou! Troféus: " + fmt(cur) + " → " + fmt(after) +
    " (" + arenaLabel(after) + "). Máximo da temporada anterior: " + fmt(season.prevBest) +
    ". A campanha não foi afetada.");
}
setInterval(function(){
  if (document.body.classList.contains("battle-open")) return;
  if (Date.now() >= season.endsAt) rollSeason();
  else syncSeasonCountdown();
}, 1000);

function profile(){ return window.__playerProfile
  ? window.__playerProfile()
  : {level:1, xp:0, xpMax:100, xpToNext:100, towers:null, stats:{wins:3, losses:2, towers:7, chests:2}}; }
/* som: só as configurações por enquanto, sem trilha tocando */
function syncAudio(){
  window.__audioSettings = { musicOn:state.musicOn,
    musicVol:state.musicVol / 100, sfxVol:state.sfxVol / 100 };
}
function avatarSrc(){
  return "assets/avatares/" + (state.avatarId || DEFAULTS.avatarId) + ".webp";
}
function avatarUnlocks(){ return window.__avatarUnlocks ? window.__avatarUnlocks() : {}; }
function avatarsLiberados(){
  var u = avatarUnlocks(), n = 0;
  Object.keys(u).forEach(function(k){ if (u[k].liberado) n++; });
  return n;
}
/* molduras: a da Academia (madeira) e recompensa do marco 3 da trilha
   do tutorial; as outras 10 sao uma por arena, liberam ao chegar nela
   (pela maior arena ja alcancada, entao a queda de temporada nao tranca
   de novo). Jogador novo comeca sem moldura ate o marco 3. Sem moldura
   tambem e opcao (frameId null). */
var FRAMES = [
  ["moldura-00-academia","Academia"],
  ["moldura-01-cerejeiras","Cerejeiras"], ["moldura-02-floresta","Floresta"],
  ["moldura-03-vulcanico","Vulcânico"], ["moldura-04-cyberpunk","Cyberpunk"],
  ["moldura-05-celestial","Celestial"], ["moldura-06-gelo","Gelo Eterno"],
  ["moldura-07-piramides","Pirâmides"], ["moldura-08-pirata","Pirata"],
  ["moldura-09-abismo","Abismo"], ["moldura-10-dragao","Dragão Sombrio"],
  /* molduras vazias do Passe Sakura (sem avatar dentro, item separado) */
  ["moldura-passe-sakura","Sakura Rosa · Passe"],
  ["moldura-passe-premium","Geométrica Dourada · Premium"]
];
function frameInfo(i){
  if (i >= 11){
    var pu = window.__passeUnlocks;
    return { id:FRAMES[i][0], nome:FRAMES[i][1], passe:true,
      arenaTag:"PASSE SAKURA", min:0,
      arenaNome:i === 11 ? "Passe Real · Nv. 25" : "Passe Real Premium · Nv. 30",
      liberada:!!(pu && pu.frames[FRAMES[i][0]]) };
  }
  if (i === 0){
    var tut = window.__tutorialState ? window.__tutorialState() : {concluidos:5, done:true};
    return { id:FRAMES[0][0], nome:FRAMES[0][1], arenaTag:"ARENA TUTORIAL",
      arenaNome:"Academia", min:0, tutorial:true,
      liberada:(tut.concluidos || 0) >= 3 };
  }
  var arena = (window.__ARENAS || [])[i] || {tag:"ARENA " + i, nome:FRAMES[i][1], min:0};
  return { id:FRAMES[i][0], nome:FRAMES[i][1], arenaTag:arena.tag, arenaNome:arena.nome,
    min:arena.min || 0, liberada:maxArena >= i };
}
function tutorialState(){
  return window.__tutorialState ? window.__tutorialState()
    : { done:true, level:5, total:5, concluidos:5 };
}
function framesLiberadas(){
  return FRAMES.filter(function(f, i){ return frameInfo(i).liberada; }).length;
}
function frameSrc(id){ return id ? "assets/molduras/" + id + ".webp" : ""; }
function currentFrame(){
  for (var i = 0; i < FRAMES.length; i++)
    if (FRAMES[i][0] === state.frameId) return frameInfo(i);
  return null;
}
function applyFrame(){
  var img = $("lobbyFrame"); if (!img) return;
  if (state.frameId){ img.src = frameSrc(state.frameId); img.style.display = ""; }
  else img.style.display = "none";
}
function applyAvatar(){
  var src = avatarSrc();
  $("lobbyAvatar").src = src;
  document.querySelectorAll(".player-mark img").forEach(function(im){ im.src = src; });
}
/* banners de perfil: Ilha de Treino liberado pra todo mundo, o de
   Boas-Vindas do marco 1 da trilha do tutorial (o tutorial inicial
   guiado e partida a parte e nao libera nada), o AnimeX Royal (logo
   com Sakura, Kenji e Ayumi) DENTRO do Bau Alpha (escondido no codigo
   para uma aba futura: so libera abrindo o bau), 10 das arenas e os
   exclusivos do Passe Sakura. Editam aqui no perfil e aparecem atrás
   do avatar no cartão do lobby e no herói do perfil. */
window.__alphaUnlocks = window.__alphaUnlocks || { banner:false, fone:false };
window.__resetAlphaUnlocks = function(){
  window.__alphaUnlocks.banner = false; window.__alphaUnlocks.fone = false;
};
var BANNERS = [
  ["banner-ilha-treino","Ilha de Treino",0,"livre"],
  ["banner-animex-royal","AnimeX Royal",0,"alpha"],
  ["banner-boas-vindas","Boas-Vindas 🌸",0,"tutorial"],
  ["banner-01-cerejeiras","Reino das Cerejeiras",1],
  ["banner-02-floresta","Floresta Mística",2],
  ["banner-03-vulcanico","Reino Vulcânico",3],
  ["banner-04-cyberpunk","Cidade Cyberpunk",4],
  ["banner-05-celestial","Templo Celestial",5],
  ["banner-06-gelo","Reino de Gelo Eterno",6],
  ["banner-07-piramides","Deserto das Pirâmides Douradas",7],
  ["banner-08-pirata","Ilha Pirata Tempestuosa",8],
  ["banner-09-abismo","Abismo Submarino Luminoso",9],
  ["banner-10-dragao","Trono do Dragão Sombrio",10],
  ["banner-passe-sakura","Sakura Real · Passe",0],
  ["banner-passe-fenix","Fênix Dourada · Premium",0],
  ["banner-passe-eclipse","Eclipse Sakura · Premium",0]
];
function bannerInfo(i){
  var b = BANNERS[i], pu = window.__passeUnlocks;
  if (b[3] === "livre") return { id:b[0], nome:b[1], livre:true,
    req:"Liberado para todos", liberado:true };
  if (b[3] === "alpha"){
    var aberto = !!(window.__alphaUnlocks && window.__alphaUnlocks.banner);
    return { id:b[0], nome:b[1], alpha:true,
      req:aberto ? "Baú Alpha aberto ✓" : "Dentro do Baú Alpha",
      liberado:aberto };
  }
  if (b[3] === "tutorial"){
    var tut = tutorialState();
    var feito = (tut.concluidos || 0) >= 1;
    return { id:b[0], nome:b[1], tutorial:true,
      req:feito ? "Marco 1 da trilha do tutorial ✓" : "Alcance o marco 1 da trilha do tutorial",
      liberado:feito };
  }
  if (!b[2]) return { id:b[0], nome:b[1], passe:true,
    req:b[0] === "banner-passe-sakura" ? "Passe Real · Nv. 1" :
        b[0] === "banner-passe-fenix" ? "Passe Real Premium · Nv. 45" :
        "Passe Real Premium · Nv. 65",
    liberado:!!(pu && pu.banners[b[0]]) };
  var arena = (window.__ARENAS || [])[b[2]] || {tag:"ARENA " + b[2], min:0};
  return { id:b[0], nome:b[1], arena:b[2], arenaTag:arena.tag, min:arena.min || 0,
    liberado:maxArena >= b[2] };
}
function bannersLiberados(){
  return BANNERS.filter(function(b, i){ return bannerInfo(i).liberado; }).length;
}
function bannerSrc(id){ return id ? "assets/banners/" + id + ".webp" : ""; }
function currentBanner(){
  for (var i = 0; i < BANNERS.length; i++)
    if (BANNERS[i][0] === state.bannerId) return bannerInfo(i);
  return null;
}
function applyBanner(){
  var img = $("lobbyBanner"), shade = $("lobbyBannerShade");
  if (!img) return;
  if (state.bannerId){
    img.src = bannerSrc(state.bannerId);
    img.style.display = ""; shade.style.display = "";
  } else { img.style.display = "none"; shade.style.display = "none"; }
}
/* boas-vindas + Bau Alpha: ESCONDIDO no codigo para uma aba futura.
   Nada chama __showWelcomeReward por enquanto: o tutorial inicial nao
   da recompensa e a trilha nao entrega o Bau Alpha. Quando a aba dele
   existir, e daqui que ele abre (FECHADO, na mesma animacao dos
   outros baus; dentro: banner dos 3 personagens, carta, Ryos, Cristal
   e o fone Ultra de testador, direto pro inventario). O Banner de
   Boas-Vindas em si e recompensa do marco 1 da trilha (bannerInfo). */
function closeWelcome(){ $("welcomeScrim").classList.remove("open"); }
function welcomeOpenChest(){
  closeWelcome();
  if (window.__openChest)
    window.__openChest("alpha", { once:true,
      title:"Baú Alpha · Alpha Fechada 0.1.0 🌸" });
}
function welcomeStoreChest(){
  closeWelcome();
  var idx = window.__placeChestInLobby ? window.__placeChestInLobby("alpha") : -1;
  if (idx >= 0)
    showToast("Baú Alpha guardado no espaço " + (idx + 1) +
      " do lobby — toque nele lá para abrir 🌸");
  else if (window.__openChest){
    showToast("Espaços do lobby lotados — abrindo seu Baú Alpha agora! 🌸");
    window.__openChest("alpha", { once:true,
      title:"Baú Alpha · Alpha Fechada 0.1.0 🌸" });
  }
}
window.__showWelcomeReward = function(){
  var scrim = $("welcomeScrim");
  if (!scrim || scrim.classList.contains("open")) return;
  var use = $("welcomeUseBtn");
  var emUso = state.bannerId === "banner-boas-vindas";
  use.disabled = emUso;
  use.textContent = emUso ? "Banner em uso ✓" : "Usar este banner";
  scrim.classList.add("open");
  $("welcomeOpenBtn").focus();
};
$("welcomeOpenBtn").addEventListener("click", welcomeOpenChest);
$("welcomeChestBtn").addEventListener("click", welcomeOpenChest);
$("welcomeStoreBtn").addEventListener("click", welcomeStoreChest);
$("welcomeUseBtn").addEventListener("click", function(){
  state.bannerId = "banner-boas-vindas";
  applyBanner();
  this.disabled = true;
  this.textContent = "Banner em uso ✓";
  showToast("Banner de Boas-Vindas em uso — já aparece atrás do seu avatar no lobby 🌸");
});
document.addEventListener("keydown", function(e){
  if (e.key === "Escape" && $("welcomeScrim").classList.contains("open"))
    welcomeStoreChest(); /* nao perde o bau: guarda no lobby */
});

/* título de jogador (recompensa do Passe Real Premium) */
var TITLES = [["lenda-da-sakura","Lenda da Sakura","Passe Real Premium · Nv. 70"]];
function titleInfo(i){
  var t = TITLES[i], pu = window.__passeUnlocks;
  return { id:t[0], nome:t[1], req:t[2], liberado:!!(pu && pu.titulo === t[0]) };
}
function currentTitle(){
  for (var i = 0; i < TITLES.length; i++)
    if (TITLES[i][0] === state.titleId) return titleInfo(i);
  return null;
}
function applyTitle(){
  var el = $("lobbyTitle"); if (!el) return;
  var t = currentTitle();
  el.textContent = t ? "★ " + t.nome : "";
  el.classList.toggle("on", !!t);
}
function rewardChips(r){
  var h = '<span class="rw-chips">';
  if (r.ryo) h += '<span class="rw-chip"><img src="assets/ryo.webp?v=2026.12.16.10" alt="">' + fmt(r.ryo) + ' Ryōs</span>';
  if (r.cristal) h += '<span class="rw-chip"><img src="assets/cristal.webp?v=2026.12.16.10" alt="">' + fmt(r.cristal) + ' Cristais</span>';
  return h + '</span>';
}

var el = $("perfil"), scroll = $("pfScroll");
function render(keepScroll){
  var top = keepScroll ? scroll.scrollTop : 0;
  var p = profile(), pl = window.__player ? window.__player() : {trofeus:20, arena:1, arenaTag:"ARENA 1", arenaNome:"Reino das Cerejeiras"};
  var arena = (window.__ARENAS || [])[pl.arena] || {tag:pl.arenaTag, nome:pl.arenaNome, img:"assets/arena-01.webp", acc:"#ff7eb6", bg:"linear-gradient(165deg,#3a1346,#d56aa8)"};
  record = Math.max(record, pl.trofeus);
  maxArena = Math.max(maxArena, pl.arena || 0);
  season.best = Math.max(season.best, pl.trofeus);
  var xpPct = Math.min(100, Math.round(p.xp / p.xpMax * 100));
  var matches = p.stats.wins + p.stats.losses;
  var winPct = matches ? Math.round(p.stats.wins / matches * 100) : 0;
  $("pfSub").textContent = "Nível " + p.level + " · " + arena.tag.charAt(0) + arena.tag.slice(1).toLowerCase() + " · " + arena.nome + " · Versão " + GAME_VERSION;

  var h = "";
  /* herói: avatar, nome, nível e XP */
  h += '<div class="pf-hero">' +
    (state.bannerId ? '<img class="pf-hero-banner" src="' + bannerSrc(state.bannerId) +
      '" alt="" aria-hidden="true"><span class="pf-hero-shade" aria-hidden="true"></span>' : '') +
    '<div class="row">' +
    '<button class="pf-avatar" id="pfAvatarBtn" aria-label="Trocar o avatar">' +
      '<img src="' + avatarSrc() + '" alt="Avatar de ' + esc(state.name) + '">' +
      (state.frameId ? '<img class="pf-frame" src="' + frameSrc(state.frameId) + '" alt="" aria-hidden="true">' : '') +
      '<span class="cam" aria-hidden="true">' + PENCIL + '</span></button>' +
    '<div class="grow">' +
      '<div class="pf-name-row"><span class="pf-name">' + esc(state.name) + '</span>' +
      '<button class="pf-edit" id="pfNameEdit" aria-label="Editar o nome">' + PENCIL + '</button></div>' +
      (currentTitle() ? '<div class="pf-player-title">★ ' + esc(currentTitle().nome) + '</div>' : '') +
      '<span class="pf-lvl">' + STAR + 'Nível ' + p.level + '</span>' +
      '<div class="pf-xp-row"><div class="bar"><i style="width:' + xpPct + '%"></i></div>' +
      '<span class="pf-xp-num">' + fmt(p.xp) + ' / ' + fmt(p.xpMax) + ' XP</span></div>' +
    '</div></div>' +
    '<form class="pf-name-form" id="pfNameForm">' +
      '<input id="pfNameInput" type="text" maxlength="16" value="' + esc(state.name) + '" ' +
        'aria-label="Novo nome" autocomplete="off">' +
      '<button class="pf-save" type="submit">Salvar</button></form>' +
    '<p class="sub">Toque no ícone de editar sobre o avatar para trocar. Você começa com o ' +
    'avatar inicial e libera os outros 20 nas conquistas (' + avatarsLiberados() + ' / 20 liberados). ' +
    'Ganhe XP em batalhas, missões e conquistas para subir de nível.</p>' +
    '<div class="pf-hero-chips">' +
    '<button class="pf-frame-chip" id="pfFrameBtn" type="button" aria-label="Trocar a moldura do avatar">' +
      '<span class="mini"><img class="ava" src="' + avatarSrc() + '" alt="">' +
      (state.frameId ? '<img class="frm" src="' + frameSrc(state.frameId) + '" alt="">' : '') + '</span>' +
      'Moldura: ' + (currentFrame() ? esc(currentFrame().nome) : 'Sem moldura') +
      ' (' + framesLiberadas() + ' / ' + FRAMES.length + ') · trocar ›</button>' +
    '<button class="pf-frame-chip" id="pfBannerBtn" type="button" aria-label="Trocar o banner do perfil">' +
      'Banner: ' + (currentBanner() ? esc(currentBanner().nome) : 'Sem banner') +
      ' (' + bannersLiberados() + ' / ' + BANNERS.length + ') · trocar ›</button>' +
    '<button class="pf-frame-chip" id="pfTitleBtn" type="button" aria-label="Trocar o título de jogador">' +
      'Título: ' + (currentTitle() ? esc(currentTitle().nome) : 'Sem título') +
      ' · trocar ›</button></div></div>';

  /* arena atual e troféus */
  h += '<button class="pf-arena" id="pfArenaBtn" style="--ac:' + arena.acc + ';background:' + arena.bg + '" ' +
      'aria-label="Abrir a Trilha de Troféus">' +
    '<img src="' + arena.img + '" alt="">' +
    '<span class="grow"><span class="tag">Arena atual</span><b>' +
      arena.tag.charAt(0) + arena.tag.slice(1).toLowerCase() + ' · ' + esc(arena.nome) + '</b>' +
    '<span class="pf-trof">' +
      '<span class="ev-chip">' + TROPHY + 'Atuais: ' + fmt(pl.trofeus) + '</span>' +
      '<span class="ev-chip">' + TROPHY + 'Máximo: ' + fmt(record) + '</span>' +
      '<span class="ev-chip">Temporada anterior: ' +
        (season.prevBest === null ? '—' : fmt(season.prevBest)) + '</span>' +
    '</span></span><span class="chev" aria-hidden="true">›</span></button>';

  /* arena tutorial: trilha de recompensas com 5 marcos (nao sao niveis) */
  var tut = tutorialState();
  var tutLv = window.__tutorialLevelsHtml ? window.__tutorialLevelsHtml() : "";
  var proxR = tut.nextReward;
  h += '<div class="pf-tutorial">' +
    '<div class="head"><img src="assets/arena-tutorial.webp?v=2026.12.16.10" alt="">' +
      '<span><b>Arena Tutorial · Academia</b>' +
      '<span>Trilha de recompensas com 5 marcos, igual à das outras arenas</span></span>' +
      '<span class="tut-count">' + tut.concluidos + ' / ' + tut.total + ' marcos</span></div>' +
    '<div class="tut-levels">' + tutLv + '</div>' +
    '<p class="tut-note">' + (tut.done
      ? 'Trilha do tutorial fechada: os 5 marcos coletados, <b>Baú Comum</b> aberto, <b>Arena 1 · Reino das Cerejeiras</b> e <b>moldura das Cerejeiras</b> liberadas. A <b>Moldura da Academia</b> (madeira) é sua, na aba Moldura.'
      : 'Próximo é o <b>marco ' + tut.level + ' de ' + tut.total + '</b>: <b>' +
        (proxR ? proxR.nome : '') + ' e +' + tut.xpNext + ' XP</b>. ' +
        'O <b>marco 3</b> (metade do caminho) dá a <b>Moldura da Academia</b>, de madeira, e <b>libera os equipamentos de madeira</b> da Academia (6 comuns, 1 por espaço)' +
        (tut.frameUnlocked ? ' (já liberada, veja na aba Moldura)' : '') +
        ', e o <b>marco 5</b> dá um <b>Baú Comum</b> e fecha a trilha na <b>Arena 1</b>. Cada marco avança <b>vencendo uma batalha</b> na Arena Tutorial.') + '</p>' +
    '</div>';

  /* nível do jogador = nível das torres: vida e dano atuais e do próximo */
  if (p.towers){
    var tw = p.towers, tn = tw.next;
    var towerCard = function(nome, cur, nxt){
      return '<div class="pf-tower-card"><div class="nm">' + nome + '</div>' +
        '<div class="row"><span>Vida</span><b>' + fmt(cur.hp) + '</b></div>' +
        '<div class="row"><span>Dano</span><b>' + fmt(cur.dmg) + '</b></div>' +
        (nxt
          ? '<div class="row next"><span>No nível ' + tn.level + '</span><b>' +
            fmt(nxt.hp) + ' vida · ' + fmt(nxt.dmg) + ' dano</b></div>'
          : '<div class="row next"><span>Nível máximo</span><b>' + tw.maxLevel + '</b></div>') +
        '</div>';
    };
    var arenaRows = tw.arenaTable.map(function(r){
      return '<tr' + (r.arena === tw.arena ? ' class="now"' : '') + '><td>' + esc(r.label) + '</td>' +
        '<td>' + fmt(r.rei.hp) + '</td><td>' + fmt(r.rei.dmg) + '</td>' +
        '<td>' + fmt(r.princesa.hp) + '</td><td>' + fmt(r.princesa.dmg) + '</td></tr>';
    }).join("");
    var levelRows = tw.levelTable.map(function(r){
      return '<tr' + (r.level === tw.level ? ' class="now"' : '') + '><td>' + r.level + '</td>' +
        '<td>' + fmt(r.rei.hp) + '</td><td>' + fmt(r.rei.dmg) + '</td>' +
        '<td>' + fmt(r.princesa.hp) + '</td><td>' + fmt(r.princesa.dmg) + '</td></tr>';
    }).join("");
    h += '<div class="pf-towers">' +
      '<div class="head">' + ICONS.tower +
        '<span><b>Nível do jogador e das torres</b>' +
        '<span>Arena ' + esc(tw.arenaLabel) + ' × seu nível: quanto maior a arena e o nível, mais fortes as torres</span></span>' +
        '<span class="lvl-badge"><b>' + p.level + '</b><span>nível</span></span></div>' +
      '<div class="pf-xp-row"><div class="bar"><i style="width:' + xpPct + '%"></i></div>' +
        '<span class="pf-xp-num">' + fmt(p.xp) + ' / ' + fmt(p.xpMax) + ' XP</span></div>' +
      '<div class="pf-tower-grid">' +
        towerCard("Torre do Rei", tw.rei, tn ? tn.rei : null) +
        towerCard("Torres Princesas", tw.princesa, tn ? tn.princesa : null) +
      '</div>' +
      '<p class="note">Agora: base da <b>' + esc(tw.arenaLabel) + '</b> (Rei ' + fmt(tw.base.rei.hp) +
        ' de vida) × nível <b>' + tw.level + '</b>. A <b>IA</b> joga equilibrada com você: ' +
        'torres no mesmo nível e arena, com os <b>mesmos valores</b> (' +
        fmt(tw.ai.rei.hp) + ' de vida no Rei).</p>' +
      '<p class="note">' + (tn
        ? 'Faltam <b>' + fmt(p.xpToNext) + ' XP</b> para o nível <b>' + tn.level + '</b>: ' +
          'a Torre do Rei vai para <b>' + fmt(tn.rei.hp) + ' de vida</b> e <b>' + fmt(tn.rei.dmg) + ' de dano</b>, ' +
          'e as Princesas para <b>' + fmt(tn.princesa.hp) + ' de vida</b> e <b>' + fmt(tn.princesa.dmg) + ' de dano</b>.'
        : 'Suas torres estão no <b>nível máximo (' + tw.maxLevel + ')</b>.') +
        (tw.nextArena
          ? ' Na próxima arena (<b>' + esc(tw.nextArena.label) + '</b>), no seu nível atual, ' +
            'o Rei teria <b>' + fmt(tw.nextArena.rei.hp) + ' de vida</b> e <b>' + fmt(tw.nextArena.rei.dmg) + ' de dano</b>.'
          : '') + '</p>' +
      '<details><summary>Tabela das torres por arena (no seu nível ' + tw.level + ')</summary>' +
        '<table class="pf-tower-table"><tr><th>Arena</th><th>Rei · vida</th><th>Rei · dano</th>' +
        '<th>Princesa · vida</th><th>Princesa · dano</th></tr>' + arenaRows + '</table></details>' +
      '<details><summary>Tabela das torres por nível (' + (tw.arena === 0 ? 'no Tutorial' : 'na ' + esc(tw.arenaLabel)) + ')</summary>' +
        '<table class="pf-tower-table"><tr><th>Nível</th><th>Rei · vida</th><th>Rei · dano</th>' +
        '<th>Princesa · vida</th><th>Princesa · dano</th></tr>' + levelRows + '</table></details>' +
      '</div>';
  }

  /* temporada das arenas: 15 dias, queda só nas arenas */
  var afterDrop = seasonDrop(pl.trofeus);
  var seasonPct = Math.max(2, Math.min(100,
    Math.round((1 - Math.max(0, season.endsAt - Date.now()) / SEASON_MS) * 100)));
  var dropRows = '<tr><td>Abaixo de 1.200</td><td>mantém os troféus</td></tr>' +
    SEASON_DROP.slice().reverse().map(function(g, i, arr){
      var hi = i + 1 < arr.length ? arr[i + 1].from - 1 : 20000;
      return '<tr><td>' + fmt(g.from) + ' – ' + fmt(hi) + '</td><td>volta para ' + fmt(g.to) + '</td></tr>';
    }).join("");
  h += '<div class="pf-season">' +
    '<div class="head">' + TROPHY +
      '<span><b>Temporada ' + season.num + ' das arenas</b>' +
      '<span>15 dias</span></span>' +
      '<span class="count"><b id="pfSeasonCount">' + seasonLeftFull() + '</b><span>para virar</span></span></div>' +
    '<div class="bar"><i style="width:' + seasonPct + '%"></i></div>' +
    '<div class="pf-season-rows">' +
      '<div class="pf-season-row">' + TROPHY + '<span class="grow">Troféus atuais</span><b>' + fmt(pl.trofeus) + '</b></div>' +
      '<div class="pf-season-row">' + TROPHY + '<span class="grow">Pico nesta temporada</span><b>' + fmt(season.best) + '</b></div>' +
      '<div class="pf-season-row">' + TROPHY + '<span class="grow">Máximo da temporada anterior</span><b>' +
        (season.prevBest === null ? '—' : fmt(season.prevBest)) + '</b></div>' +
      '<div class="pf-season-row">' + TROPHY + '<span class="grow">Se a temporada virasse agora</span><b>' +
        fmt(pl.trofeus) + ' → ' + fmt(afterDrop) + '</b></div>' +
    '</div>' +
    '<details><summary>Como funciona a queda de troféus</summary>' +
      '<table class="pf-drop-table">' + dropRows + '</table></details>' +
    '</div>';
  /* estatísticas */
  var stats = [
    {ic:"win",   cor:"#ff7eb6", val:fmt(p.stats.wins),   lbl:"Vitórias"},
    {ic:"loss",  cor:"#94a3b8", val:fmt(p.stats.losses), lbl:"Derrotas"},
    {ic:"play",  cor:"#38bdf8", val:fmt(matches),        lbl:"Partidas jogadas"},
    {ic:"pct",   cor:"#4ade80", val:winPct + "%",        lbl:"% de vitórias"},
    {ic:"tower", cor:"#a855f7", val:fmt(p.stats.towers), lbl:"Torres destruídas"},
    {ic:"chest", cor:"#f59e0b", val:fmt(p.stats.chests), lbl:"Baús abertos"}
  ];
  var statCard = function(s){
    return '<div class="pf-stat" style="--sc:' + s.cor + '"><span class="ic">' + ICONS[s.ic] +
      '</span><b>' + s.val + '</b><span>' + s.lbl + '</span></div>';
  };
  h += '<h3 class="pf-sec">' + ICONS.win + 'Estatísticas</h3>' +
    '<div class="pf-stats main">' + stats.slice(0, 3).map(statCard).join("") + '</div>' +
    '<div class="pf-stats">' + stats.slice(3).map(statCard).join("") + '</div>';


  /* configurações de som */
  h += '<h3 class="pf-sec">' + ICONS.gear + 'Configurações</h3><div class="pf-card">' +
    '<div class="pf-set-row"><span class="pf-set-ic" style="--sc:#ec4899">' + ICONS.music + '</span>' +
      '<div class="grow"><div class="nm">Música</div>' +
      '<div class="desc" id="pfMusicDesc"></div></div>' +
      '<button class="pf-switch" id="pfMusicToggle" role="switch" aria-label="Ligar ou desligar a música"><i></i></button></div>' +
    '<div class="pf-set-row"><span class="pf-set-ic" style="--sc:#38bdf8">' + ICONS.vol + '</span>' +
      '<div class="grow"><div class="nm">Volume da música</div>' +
      '<div class="pf-vol" id="pfMusicVolRow">' +
        '<input type="range" id="pfMusicVol" min="0" max="100" step="1" value="' + state.musicVol + '" aria-label="Volume da música">' +
        '<span class="pct" id="pfMusicVolPct">' + state.musicVol + '%</span></div></div></div>' +
    '<div class="pf-set-row"><span class="pf-set-ic" style="--sc:#ffc93c">' + ICONS.sfx + '</span>' +
      '<div class="grow"><div class="nm">Efeitos de batalha</div>' +
      '<div class="desc">Golpes, torres, poderes e baús.</div>' +
      '<div class="pf-vol">' +
        '<input type="range" id="pfSfxVol" min="0" max="100" step="1" value="' + state.sfxVol + '" aria-label="Volume dos efeitos de batalha">' +
        '<span class="pct" id="pfSfxVolPct">' + state.sfxVol + '%</span></div></div></div>' +
    '<div class="pf-set-row"><span class="pf-set-ic" style="--sc:#38bdf8">' + ICONS.fullscreen + '</span>' +
      '<div class="grow"><div class="nm">Tela cheia</div>' +
      '<div class="desc" id="pfFullscreenDesc">Jogue ocupando a tela inteira, sem as barras do navegador.</div></div>' +
      '<button class="pf-switch" id="pfFullscreenToggle" role="switch" aria-checked="false" aria-label="Ligar ou desligar a tela cheia"><i></i></button></div>' +
    '<div class="pf-set-row"><img class="pf-app-ic" src="assets/icone-app-192.png?v=2026.12.16.10" alt="Ícone do Animex Royal VAlpha Fechada">' +
      '<div class="grow"><div class="nm">Baixar aplicativo</div>' +
      '<div class="desc" id="pfInstallDesc">Coloca o ícone do Animex Royal VAlpha Fechada na tela inicial do aparelho, igual a um app.</div></div>' +
      '<button class="pf-install-btn" id="pfInstallBtn" type="button">Baixar</button></div>' +
    '<div class="pf-creator"><span>Ficha do criador</span>' +
      '<span class="who"><b>KRAZION.DJ</b> · Desenvolvimento por IA</span></div>' +
    '</div>';

  /* conta */
  h += '<h3 class="pf-sec">' + ICONS.user + 'Conta</h3>' +
    '<div class="pf-card pf-account"><span class="pf-set-ic" style="--sc:#a855f7">' + LOCK + '</span>' +
    '<div class="grow"><b>Conta AnimeX</b>' +
    '<p>Salve seu progresso e jogue em qualquer aparelho quando a conta chegar.</p></div>' +
    '<span class="pf-soon">Em breve</span></div>' +
    '<button class="pf-card pf-account pf-google" type="button" disabled ' +
      'aria-label="Continuar com Google (em breve, ainda não está ativo)">' +
    '<span class="pf-google-g" aria-hidden="true">' + GOOGLE + '</span>' +
    '<span class="grow"><b>Continuar com Google</b>' +
    '<p>Salve o progresso na sua conta Google. Ainda não está ativo.</p></span>' +
    '<span class="pf-soon">Em breve</span></button>';

  /* versao do jogo + notas da versao (patch notes) */
  h += '<h3 class="pf-sec">' + ICONS.sfx + 'Versão do jogo</h3>' +
    '<div class="pf-card"><div class="pf-version">' +
    '<span class="pf-set-ic" style="--sc:#ff7eb6">' + ICONS.sfx + '</span>' +
    '<div class="grow"><b>Animex Royal VAlpha Fechada</b>' +
    '<p>Da 0.0.2 (alpha aberta) para a 0.1.0 (alpha fechada): tudo que foi adicionado, pronto para copiar e colar.</p></div>' +
    '<span class="ver">v' + GAME_VERSION + '</span></div>' +
    '<button class="pf-patch-btn" id="pfPatchBtn" type="button">Ver notas da Versão ' + GAME_VERSION + '</button></div>';

  h += '<button class="pf-danger" id="pfDeleteBtn" type="button">Apagar progresso</button>';
  scroll.innerHTML = h;
  scroll.scrollTop = top;
  bind();
  syncMusicUI();
}

function syncMusicUI(){
  var t = $("pfMusicToggle"); if (!t) return;
  t.setAttribute("aria-checked", state.musicOn ? "true" : "false");
  $("pfMusicDesc").textContent = state.musicOn
    ? "Ligada — a trilha nova do Animex Royal VAlpha Fechada chega em breve."
    : "Desligada — a trilha nova do Animex Royal VAlpha Fechada chega em breve.";
  $("pfMusicVol").disabled = !state.musicOn;
  $("pfMusicVolRow").classList.toggle("off", !state.musicOn);
  syncAudio();
}

function bind(){
  $("pfAvatarBtn").addEventListener("click", function(){ openAvatarPicker("avatar"); });
  $("pfFrameBtn").addEventListener("click", function(){ openAvatarPicker("moldura"); });
  $("pfBannerBtn").addEventListener("click", function(){ openAvatarPicker("banner"); });
  $("pfTitleBtn").addEventListener("click", function(){ openAvatarPicker("titulo"); });
  $("pfNameEdit").addEventListener("click", function(){
    var f = $("pfNameForm");
    f.classList.toggle("open");
    if (f.classList.contains("open")){ var i = $("pfNameInput"); i.focus(); i.select(); }
  });
  $("pfNameForm").addEventListener("submit", function(e){
    e.preventDefault();
    var nome = $("pfNameInput").value.trim().slice(0, 16);
    if (!nome){ showToast("Escreva um nome para salvar"); return; }
    state.name = nome;
    $("lobbyName").textContent = nome;
    render(true);
    showToast("Nome salvo: " + nome);
  });
  $("pfArenaBtn").addEventListener("click", function(){
    closeProfile();
    if (window.__openTrail) window.__openTrail();
  });
  scroll.querySelectorAll("[data-tut-lv]").forEach(function(tile){
    tile.addEventListener("click", function(){
      if (window.__tutorialRewardToast)
        window.__tutorialRewardToast(+tile.getAttribute("data-tut-lv"));
    });
  });
  $("pfMusicToggle").addEventListener("click", function(){
    state.musicOn = !state.musicOn;
    syncMusicUI();
    showToast(state.musicOn
      ? "Música ligada — a trilha chega em breve"
      : "Música desligada");
  });
  $("pfMusicVol").addEventListener("input", function(){
    state.musicVol = +this.value;
    $("pfMusicVolPct").textContent = state.musicVol + "%";
    syncAudio();
  });
  $("pfSfxVol").addEventListener("input", function(){
    state.sfxVol = +this.value;
    $("pfSfxVolPct").textContent = state.sfxVol + "%";
    syncAudio();
  });
  $("pfPatchBtn").addEventListener("click", openPatchNotes);
  $("pfDeleteBtn").addEventListener("click", function(){
    $("pfDeleteScrim").classList.add("open");
    $("pfDeleteCancel").focus();
  });
  $("pfFullscreenToggle").addEventListener("click", function(){
    if (window.__toggleFullscreen) window.__toggleFullscreen();
  });
  $("pfInstallBtn").addEventListener("click", function(){
    if (window.__installApp) window.__installApp();
  });
  if (window.__syncAppSettings) window.__syncAppSettings();
}

/* trocar avatar: o inicial neutro é de todo mundo; os 20 modelos começam
   bloqueados e liberam ao coletar a conquista ligada a cada um */
var AVATARS = [
  ["avatar-00-inicial","Inicial"], ["avatar-01-ninja","Ninja"],
  ["avatar-02-maga","Maga"], ["avatar-03-samurai","Samurai"],
  ["avatar-04-pirata","Pirata"], ["avatar-05-robo","Robô"],
  ["avatar-06-vampira","Vampira"], ["avatar-07-dragao","Dragão"],
  ["avatar-08-gato","Gato"], ["avatar-09-raposa","Raposa"],
  ["avatar-10-cavaleiro","Cavaleiro"], ["avatar-11-princesa","Princesa"],
  ["avatar-12-hacker","Hacker"], ["avatar-13-elfo","Elfo"],
  ["avatar-14-anjo","Anjo"], ["avatar-15-barbaro","Bárbaro"],
  ["avatar-16-alquimista","Alquimista"], ["avatar-17-arqueira","Arqueira"],
  ["avatar-18-bardo","Bardo"], ["avatar-19-estrela","Estrela"],
  ["avatar-20-necromante","Necromante"],
  /* avatar solto do Passe Sakura (sem moldura; moldura é prêmio separado) */
  ["avatar-passe-sakura","Sakura Real · Passe"]
];
var pickerTab = "avatar";
function openAvatarPicker(tab){
  pickerTab = ["moldura","banner","titulo"].indexOf(tab) >= 0 ? tab : "avatar";
  renderPicker();
  $("pfAvatarScrim").classList.add("open");
  $("pfAvatarClose").focus();
}
function renderPicker(){
  [["pfTabAvatar","avatar"],["pfTabFrame","moldura"],
   ["pfTabBanner","banner"],["pfTabTitle","titulo"]].forEach(function(t){
    $(t[0]).classList.toggle("on", pickerTab === t[1]);
    $(t[0]).setAttribute("aria-selected", pickerTab === t[1] ? "true" : "false");
  });
  var grid = $("pfAvatarGrid");
  grid.classList.toggle("banners", pickerTab === "banner");
  grid.classList.toggle("titles", pickerTab === "titulo");
  if (pickerTab === "moldura") renderFrameGrid();
  else if (pickerTab === "banner") renderBannerGrid();
  else if (pickerTab === "titulo") renderTitleGrid();
  else renderAvatarGrid();
}
$("pfTabAvatar").addEventListener("click", function(){ pickerTab = "avatar"; renderPicker(); });
$("pfTabFrame").addEventListener("click", function(){ pickerTab = "moldura"; renderPicker(); });
$("pfTabBanner").addEventListener("click", function(){ pickerTab = "banner"; renderPicker(); });
$("pfTabTitle").addEventListener("click", function(){ pickerTab = "titulo"; renderPicker(); });
function renderAvatarGrid(){
  var grid = $("pfAvatarGrid"), unlocks = avatarUnlocks();
  $("pfAvatarTitle").textContent = "Escolher avatar";
  $("pfAvatarSub").innerHTML = "Você começa com o avatar inicial. Os outros 20 liberam nas conquistas " +
    "e o <b>Sakura Real</b> vem solto no Passe Real (Nv. 15), sem moldura.<br>" +
    "<b>" + avatarsLiberados() + " / 20</b> avatares de conquista liberados";
  grid.innerHTML = AVATARS.map(function(a){
    var u = unlocks[a[0]];
    var passe = a[0] === "avatar-passe-sakura";
    var pu = window.__passeUnlocks;
    var livre = passe ? !!(pu && pu.avatar) : (!u || u.liberado);
    var req = passe
      ? (livre ? '<span class="req free">Passe Real · Nv. 15</span>'
               : '<span class="req">Passe Real<br>Nv. 15 do passe</span>')
      : !u
      ? '<span class="req free">Avatar inicial</span>'       : u.liberado
        ? '<span class="req free">Liberado</span>'
        : u.pronto
          ? '<span class="req">Colete <b>' + esc(u.conquista) + '</b> em Eventos</span>'
          : '<span class="req">Conquista <b>' + esc(u.conquista) + '</b><br>' +
            fmt(u.prog) + ' / ' + fmt(u.goal) + '</span>';
    return '<button class="pf-ava' + (state.avatarId === a[0] ? ' sel' : '') +
      (livre ? '' : ' locked') + (u && u.pronto ? ' ready' : '') +
      '" data-avatar="' + a[0] + '" data-nome="' + esc(a[1]) + '" type="button" ' +
      'aria-label="Avatar ' + esc(a[1]) + (livre ? '' : passe
        ? ', bloqueado. Libera no nível 15 do Passe Real'
        : ', bloqueado. Libera na conquista ' + esc(u.conquista) + ': ' + esc(u.desc)) + '">' +
      '<img src="assets/avatares/' + a[0] + '.webp" alt="" loading="lazy">' +
      (livre ? '' : '<span class="lockov" aria-hidden="true">' + LOCK + '</span>') +
      '<span class="nm">' + esc(a[1]) + '</span>' + req + '</button>';
  }).join("");
  grid.querySelectorAll("[data-avatar]").forEach(function(b){
    b.addEventListener("click", function(){
      var id = b.getAttribute("data-avatar"), nome = b.getAttribute("data-nome");
      var u = avatarUnlocks()[id];
      if (id === "avatar-passe-sakura" &&
          !(window.__passeUnlocks && window.__passeUnlocks.avatar)){
        showToast("Avatar Sakura Real bloqueado — ele é o prêmio do nível 15 do Passe Real, solto e sem moldura.");
        return;
      }
      if (u && !u.liberado){
        showToast(u.pronto
          ? "Avatar " + nome + " quase lá: colete a conquista “" + u.conquista + "” em Eventos para liberar."
          : "Avatar " + nome + " bloqueado — complete a conquista “" + u.conquista + "” (" +
            u.desc.toLowerCase() + ") para liberar.");
        return;
      }
      state.avatarId = id;
      applyAvatar();
      closeAvatarPicker();
      render(true);
      showToast("Avatar trocado para " + nome);
    });
  });
}
/* molduras: Academia no marco 3 da trilha do tutorial; uma por arena
   nas outras; sem moldura e opcao */
function renderFrameGrid(){
  var grid = $("pfAvatarGrid");
  $("pfAvatarTitle").textContent = "Escolher moldura";
  var tut = tutorialState();
  $("pfAvatarSub").innerHTML =
    "A <b>Moldura da Academia</b> (madeira) é a recompensa do <b>marco 3</b> da trilha do tutorial. " +
    "Cada arena libera a sua ao chegar nela" +
    (tut.done ? " — a das Cerejeiras já é sua."
      : "; a das Cerejeiras libera ao fechar a trilha do tutorial e chegar na Arena 1.") + "<br>" +
    "<b>" + framesLiberadas() + " / " + FRAMES.length + "</b> molduras liberadas · recorde: " +
    fmt(record) + " troféus";
  var sem = '<button class="pf-ava' + (!state.frameId ? ' sel' : '') +
    '" data-frame="" data-nome="Sem moldura" type="button" aria-label="Sem moldura">' +
    '<span class="pf-frame-prev"><img class="ava" src="' + avatarSrc() + '" alt="" loading="lazy"></span>' +
    '<span class="nm">Sem moldura</span><span class="req free">Avatar limpo</span></button>';
  grid.innerHTML = sem + FRAMES.map(function(f, i){
    var info = frameInfo(i);
    var req = info.liberada
      ? '<span class="req free">' + (info.passe ? esc(info.arenaNome)
          : i === 0 ? 'Marco 3 da trilha do tutorial'
          : esc(info.arenaTag.charAt(0) + info.arenaTag.slice(1).toLowerCase()) + ' alcançada') + '</span>'
      : info.passe
        ? '<span class="req">' + esc(info.arenaNome) + '<br>colete no passe</span>'
      : i === 0
        ? '<span class="req">Marco <b>3</b> da trilha<br>do tutorial · ' +
          tut.concluidos + ' / 3 marcos</span>'
        : i === 1
          ? '<span class="req">Feche a <b>trilha do tutorial</b><br>' +
            tut.concluidos + ' / ' + tut.total + ' marcos</span>'
          : '<span class="req">Chegue na <b>' + esc(info.arenaTag.charAt(0) + info.arenaTag.slice(1).toLowerCase()) +
            '</b><br>' + fmt(record) + ' / ' + fmt(info.min) + ' troféus</span>';
    return '<button class="pf-ava' + (state.frameId === f[0] ? ' sel' : '') +
      (info.liberada ? '' : ' locked') +
      '" data-frame="' + f[0] + '" data-nome="' + esc(info.arenaNome) + '" type="button" ' +
      'aria-label="Moldura ' + esc(info.arenaNome) + (info.liberada ? '' :
          info.passe ? ', bloqueada. Libera no ' + esc(info.arenaNome)
          : i === 0 ? ', bloqueada. Libera no marco 3 da trilha de recompensas do tutorial'
        : i === 1 ? ', bloqueada. Libera ao fechar a trilha do tutorial e chegar na Arena 1'
        : ', bloqueada. Libera ao chegar na ' + esc(info.arenaTag) + ', com ' + fmt(info.min) + ' troféus') + '">' +
      '<span class="pf-frame-prev"><img class="ava" src="' + avatarSrc() + '" alt="" loading="lazy">' +
      '<img class="frm" src="' + frameSrc(f[0]) + '" alt="" loading="lazy"></span>' +
      (info.liberada ? '' : '<span class="lockov" aria-hidden="true">' + LOCK + '</span>') +
      '<span class="nm">' + esc(f[1]) + '</span>' + req + '</button>';
  }).join("");
  grid.querySelectorAll("[data-frame]").forEach(function(b){
    b.addEventListener("click", function(){
      var id = b.getAttribute("data-frame") || null, nome = b.getAttribute("data-nome");
      if (id){
        var i = FRAMES.findIndex(function(f){ return f[0] === id; });
        var info = frameInfo(i);
        if (!info.liberada){
          var t2 = tutorialState();
          showToast(info.passe
            ? "Moldura " + nome + " bloqueada — ela vem vazia, sem avatar dentro, no " + info.arenaNome + ". Colete na aba do passe."
            : i === 0
            ? "Moldura da Academia bloqueada — ela é a recompensa do marco 3 da trilha do tutorial (você coletou " +
              t2.concluidos + " de 5 marcos)."
            : i === 1
              ? "Moldura " + nome + " bloqueada — feche a trilha do tutorial (" +
                t2.concluidos + " de 5 marcos) e chegue na Arena 1 para liberar."
              : "Moldura " + nome + " bloqueada — chegue na " +
                info.arenaTag.charAt(0) + info.arenaTag.slice(1).toLowerCase() +
                " (" + fmt(info.min) + " troféus) para liberar. Faltam " + fmt(info.min - record) + ".");
          return;
        }
      }
      state.frameId = id;
      applyFrame();
      closeAvatarPicker();
      render(true);
      showToast(id ? "Moldura trocada para " + nome : "Moldura removida — avatar limpo");
    });
  });
}
function renderBannerGrid(){
  var grid = $("pfAvatarGrid");
  $("pfAvatarTitle").textContent = "Escolher banner";
  $("pfAvatarSub").innerHTML =
    "<b>Ilha de Treino</b> já vem liberado, o de " +
    "<b>Boas-Vindas 🌸</b> vem no marco 1 da trilha do tutorial, o <b>AnimeX Royal</b> " +
    "(Sakura, Kenji e Ayumi) vem <b>dentro do Baú Alpha</b>, um por arena ao chegar nela, " +
    "mais os exclusivos do <b>Passe Sakura</b>. O banner escolhido aparece atrás do seu avatar no lobby e aqui no perfil.<br>" +
    "<b>" + bannersLiberados() + " / " + BANNERS.length + "</b> banners liberados";
  var sem = '<button class="pf-ava' + (!state.bannerId ? ' sel' : '') +
    '" data-banner="" data-nome="Sem banner" type="button" aria-label="Sem banner">' +
    '<span class="nm">Sem banner</span><span class="req free">Cartão limpo</span></button>';
  grid.innerHTML = sem + BANNERS.map(function(b, i){
    var info = bannerInfo(i);
    var req = info.liberado
      ? '<span class="req free">' + (info.livre || info.tutorial || info.passe || info.alpha ? esc(info.req)
          : esc(info.arenaTag.charAt(0) + info.arenaTag.slice(1).toLowerCase()) + ' alcançada') + '</span>'
      : info.alpha
        ? '<span class="req">Dentro do <b>Baú Alpha</b><br>em breve 🌸</span>'
        : info.tutorial
        ? '<span class="req">' + esc(info.req) + ' 🌸</span>'
        : info.passe
        ? '<span class="req">' + esc(info.req) + '<br>colete no passe</span>'
        : info.arena === 1
          ? '<span class="req">Feche a <b>trilha do tutorial</b><br>e chegue na Arena 1</span>'
          : '<span class="req">Chegue na <b>' +
            esc(info.arenaTag.charAt(0) + info.arenaTag.slice(1).toLowerCase()) +
            '</b><br>' + fmt(record) + ' / ' + fmt(info.min) + ' troféus</span>';
    return '<button class="pf-ava' + (state.bannerId === b[0] ? ' sel' : '') +
      (info.liberado ? '' : ' locked') +
      '" data-banner="' + b[0] + '" data-nome="' + esc(b[1]) + '" type="button" ' +
      'aria-label="Banner ' + esc(b[1]) + (info.liberado ? '' :
        info.alpha ? ', bloqueado. Vem dentro do Baú Alpha, em breve'
        : info.tutorial ? ', bloqueado. ' + esc(info.req)
        : info.passe ? ', bloqueado. Libera no ' + esc(info.req)
        : ', bloqueado. Libera ao chegar na ' + esc(info.arenaTag)) + '">' +
      '<img class="banner-img" src="' + bannerSrc(b[0]) + '" alt="" loading="lazy">' +
      (info.liberado ? '' : '<span class="lockov" aria-hidden="true">' + LOCK + '</span>') +
      '<span class="nm">' + esc(b[1]) + '</span>' + req + '</button>';
  }).join("");
  grid.querySelectorAll("[data-banner]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var id = btn.getAttribute("data-banner") || null;
      var nome = btn.getAttribute("data-nome");
      if (id){
        var i = BANNERS.findIndex(function(b){ return b[0] === id; });
        var info = bannerInfo(i);
        if (!info.liberado){
          showToast(info.alpha
            ? "Banner " + nome + " bloqueado — ele vem dentro do Baú Alpha, que chega em breve 🌸"
            : info.tutorial
            ? "Banner " + nome + " bloqueado — alcance o marco 1 da trilha do tutorial, vencendo uma batalha na Academia 🌸"
            : info.passe
            ? "Banner " + nome + " bloqueado — ele é exclusivo do passe (" + info.req + "). Colete na aba do passe."
            : "Banner " + nome + " bloqueado — chegue na " +
              info.arenaTag.charAt(0) + info.arenaTag.slice(1).toLowerCase() +
              " (" + fmt(info.min) + " troféus) para liberar. Faltam " + fmt(info.min - record) + ".");
          return;
        }
      }
      state.bannerId = id;
      applyBanner();
      closeAvatarPicker();
      render(true);
      showToast(id ? "Banner trocado para " + nome + " — já aparece no lobby" : "Banner removido");
    });
  });
}
function renderTitleGrid(){
  var grid = $("pfAvatarGrid");
  $("pfAvatarTitle").textContent = "Escolher título";
  $("pfAvatarSub").innerHTML =
    "O título aparece embaixo do seu nome no lobby e no perfil. " +
    "O primeiro vem no <b>Passe Real Premium</b>.";
  var sem = '<button class="pf-ava' + (!state.titleId ? ' sel' : '') +
    '" data-title="" data-nome="Sem título" type="button" aria-label="Sem título">' +
    '<span class="nm">Sem título</span><span class="req free">Só o nome</span></button>';
  grid.innerHTML = sem + TITLES.map(function(t, i){
    var info = titleInfo(i);
    return '<button class="pf-ava' + (state.titleId === t[0] ? ' sel' : '') +
      (info.liberado ? '' : ' locked') +
      '" data-title="' + t[0] + '" data-nome="' + esc(t[1]) + '" type="button" ' +
      'aria-label="Título ' + esc(t[1]) + (info.liberado ? '' :
        ', bloqueado. Libera no ' + esc(info.req)) + '">' +
      '<span class="title-txt">★ ' + esc(t[1]) + '</span>' +
      (info.liberado ? '' : '<span class="lockov" aria-hidden="true">' + LOCK + '</span>') +
      '<span class="req' + (info.liberado ? ' free' : '') + '">' + esc(info.req) + '</span></button>';
  }).join("");
  grid.querySelectorAll("[data-title]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var id = btn.getAttribute("data-title") || null;
      var nome = btn.getAttribute("data-nome");
      if (id){
        var i = TITLES.findIndex(function(t){ return t[0] === id; });
        if (!titleInfo(i).liberado){
          showToast("Título " + nome + " bloqueado — ele é do " + TITLES[i][2] + ". Colete na aba do passe.");
          return;
        }
      }
      state.titleId = id;
      applyTitle();
      closeAvatarPicker();
      render(true);
      showToast(id ? "Título equipado: " + nome : "Título removido");
    });
  });
}
function closeAvatarPicker(){ $("pfAvatarScrim").classList.remove("open"); }
$("pfAvatarClose").addEventListener("click", closeAvatarPicker);
$("pfAvatarScrim").addEventListener("click", function(e){ if (e.target === this) closeAvatarPicker(); });

/* apagar progresso (com confirmação) */
function closeDelete(){ $("pfDeleteScrim").classList.remove("open"); }
$("pfDeleteCancel").addEventListener("click", closeDelete);
$("pfDeleteScrim").addEventListener("click", function(e){ if (e.target === this) closeDelete(); });
$("pfDeleteConfirm").addEventListener("click", function(){
  if (window.__resetTutorial) window.__resetTutorial(); /* volta à Arena Tutorial */
  if (window.__resetAlphaUnlocks) window.__resetAlphaUnlocks(); /* banner do trio volta pro Baú Alpha */
  if (window.__resetPlayerXp) window.__resetPlayerXp(); /* nível 1, torres no nível 1 */
  state = { name:DEFAULTS.name, avatarId:DEFAULTS.avatarId, frameId:DEFAULTS.frameId,
    bannerId:DEFAULTS.bannerId, titleId:DEFAULTS.titleId, claimed:{},
    musicOn:DEFAULTS.musicOn, musicVol:DEFAULTS.musicVol, sfxVol:DEFAULTS.sfxVol };
  $("lobbyName").textContent = state.name;
  record = 0;
  maxArena = 0;
  season = { num:1, endsAt:Date.now() + SEASON_MS, best:0, prevBest:null };
  syncSeasonCountdown();
  applyAvatar();
  applyFrame();
  applyBanner();
  applyTitle();
  framesConhecidas = framesLiberadas();
  closeDelete();
  render(false);
  showToast("Progresso apagado — de volta à Arena Tutorial, trilha do zero e sem moldura");
  if (window.__resetEntryPrompt) window.__resetEntryPrompt(); /* jogador novo: Pro Player ou Noob de novo */
  if (window.__SAVE) window.__SAVE.wipe(); /* apaga o save novo e recomeça a página do zero */
});

/* abrir, fechar e navegar */
function openProfile(){
  if (window.__closePasse) window.__closePasse();
  if (window.__closeCollection) window.__closeCollection();
  if (window.__closeCampaign) window.__closeCampaign();
  if (window.__closeTrail) window.__closeTrail();
  if (window.__closeShop) window.__closeShop();
  if (window.__closeEvents) window.__closeEvents();
  render(false);
  el.classList.add("open");
  el.setAttribute("aria-hidden", "false");
  document.body.classList.add("perfil-open");
  $("pfBack").focus();
}
function closeProfile(){
  closeAvatarPicker(); closeDelete();
  el.classList.remove("open");
  el.setAttribute("aria-hidden", "true");
  document.body.classList.remove("perfil-open");
}
document.querySelectorAll(".nav-perfil").forEach(function(b){
  b.addEventListener("click", openProfile);
});
$("lobbyProfile").addEventListener("click", openProfile);
$("pfBack").addEventListener("click", closeProfile);
$("pfNavInicio").addEventListener("click", closeProfile);
$("pfNavColecao").addEventListener("click", function(){
  closeProfile(); if (window.__openCollection) window.__openCollection("cartas");
});
$("pfNavCampanha").addEventListener("click", function(){
  closeProfile(); if (window.__openCampaign) window.__openCampaign();
});
$("pfNavLoja").addEventListener("click", function(){
  closeProfile(); if (window.__openShop) window.__openShop();
});
document.addEventListener("keydown", function(e){
  if (e.key !== "Escape" || !el.classList.contains("open")) return;
  if ($("pfAvatarScrim").classList.contains("open")) closeAvatarPicker();
  else if ($("pfDeleteScrim").classList.contains("open")) closeDelete();
  else closeProfile();
});
var framesConhecidas = framesLiberadas();
var bannersConhecidos = maxArena;
if (window.__onTrophies) window.__onTrophies(function(t){
  record = Math.max(record, t);
  if (window.__player) maxArena = Math.max(maxArena, window.__player().arena || 0);
  season.best = Math.max(season.best, t);
  syncSeasonCountdown();
  applyAvatar(); /* a marca do jogador na trilha acompanha o avatar */
  var agora = framesLiberadas();
  if (agora > framesConhecidas){
    var nova = frameInfo(agora - 1);
    /* primeira moldura liberada já entra no avatar (dá para tirar no perfil) */
    if (!state.frameId && agora === 1){ state.frameId = nova.id; applyFrame(); }
    showToast(nova.tutorial
      ? "Marco 3 coletado: Moldura da Academia (madeira) liberada e já no seu avatar!"
      : "Você chegou na " + nova.arenaTag.charAt(0) + nova.arenaTag.slice(1).toLowerCase() +
        " e liberou a moldura " + nova.arenaNome + "! Escolha no perfil.");
  }
  framesConhecidas = Math.max(framesConhecidas, agora);
  if (window.__player){
    var arenaAgora = window.__player().arena || 0;
    if (arenaAgora > bannersConhecidos && arenaAgora >= 1 && arenaAgora <= 10){
      var bannerArena = BANNERS.filter(function(b){ return b[2] === arenaAgora; })[0];
      if (bannerArena)
        showToast("Você chegou na Arena " + arenaAgora + " e liberou o banner " +
          bannerArena[1] + "! Escolha no perfil, aba Banner.");
    }
    bannersConhecidos = Math.max(bannersConhecidos, arenaAgora);
  }
  if (el.classList.contains("open")) render(true);
});
window.__openProfile = openProfile;
window.__closeProfile = closeProfile;
applyAvatar();
applyFrame();
applyBanner();
applyTitle();
syncAudio();
syncSeasonCountdown();
/* save: perfil (nome, avatar, moldura, banner, título, som), recorde, arena máxima e temporada */
if (window.__SAVE) window.__SAVE.register("perfil", {
  get: function(){
    return { n:state.name, av:state.avatarId, fr:state.frameId, bn:state.bannerId, ti:state.titleId,
      cl:state.claimed, mo:state.musicOn, mv:state.musicVol, sv:state.sfxVol, rec:record, ma:maxArena,
      se:{ n:season.num, e:season.endsAt, b:season.best, p:season.prevBest } };
  },
  set: function(d){
    var U = window.__SAVE.util;
    function inList(list, id){ return typeof id === "string" && list.some(function(x){ return x[0] === id; }); }
    var nome = typeof d.n === "string" ? d.n.trim().slice(0, 16) : "";
    state.name = nome || DEFAULTS.name;
    state.avatarId = inList(AVATARS, d.av) ? d.av : DEFAULTS.avatarId;
    state.frameId = inList(FRAMES, d.fr) ? d.fr : null;
    state.bannerId = inList(BANNERS, d.bn) ? d.bn : null;
    state.titleId = inList(TITLES, d.ti) ? d.ti : null;
    state.claimed = U.isObj(d.cl) ? d.cl : {};
    state.musicOn = d.mo !== false;
    state.musicVol = Math.round(U.num(d.mv, DEFAULTS.musicVol, 0, 100));
    state.sfxVol = Math.round(U.num(d.sv, DEFAULTS.sfxVol, 0, 100));
    var trofAgora = window.__player ? window.__player().trofeus : 0;
    var arenaAgora = window.__player ? (window.__player().arena || 0) : 0;
    record = Math.max(trofAgora, Math.round(U.num(d.rec, 0, 0, 1e9)));
    maxArena = Math.max(arenaAgora, Math.round(U.num(d.ma, 0, 0, 20)));
    if (U.isObj(d.se)){
      season = {
        num: Math.round(U.num(d.se.n, 1, 1, 1e6)),
        endsAt: Math.min(Math.round(U.num(d.se.e, season.endsAt, 0, 8.64e15)), Date.now() + SEASON_MS),
        best: Math.max(record, Math.round(U.num(d.se.b, 0, 0, 1e9))),
        prevBest: d.se.p === null || d.se.p === undefined ? null : Math.round(U.num(d.se.p, 0, 0, 1e9))
      };
    }
    $("lobbyName").textContent = state.name;
    applyAvatar(); applyFrame(); applyBanner(); applyTitle();
    syncAudio();
    syncSeasonCountdown();
    framesConhecidas = framesLiberadas();
    bannersConhecidos = maxArena;
  }
}, 70);

/* Eventos lê daqui para montar a aba da temporada */
window.__season = function(){
  return { num:season.num, best:season.best, prevBest:season.prevBest,
    endsAt:season.endsAt, drop:seasonDrop,
    leftShort:seasonLeftShort(), leftFull:seasonLeftFull(),
    pct:Math.max(2, Math.min(100,
      Math.round((1 - Math.max(0, season.endsAt - Date.now()) / SEASON_MS) * 100))),
    dropTable:SEASON_DROP.slice() };
};
})();
