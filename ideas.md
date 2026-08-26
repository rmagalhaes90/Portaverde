# Direção de Design — Porta Verde

## Referência de origem

O arquivo `preview.html` fornecido é a especificação visual e editorial de referência. A reconstrução preservará a proposta de uma consultoria de intercâmbio brasileira focada na Irlanda, a metáfora de portas, o tom acolhedor e direto em português e a narrativa sequencial: descoberta, destino, processo, benefícios, dúvidas e contato. A implementação deve elevar a linguagem original para uma experiência responsiva e acessível, sem inventar depoimentos ou avaliações de clientes.

## Direção escolhida: Editorial de viagem com portas irlandesas

**Movimento de design.** Um editorial contemporâneo de viagem inspirado em placas tipográficas europeias, fachadas georgianas de Dublin e um caderno de rota cuidadosamente anotado.

**Princípios centrais.** A página deve combinar hospitalidade com precisão, usar a metáfora da porta como uma progressão visual e manter a informação complexa simples de escanear. O ritmo alterna grandes respiros editoriais com blocos compactos de orientação prática, sem centrar toda a experiência em cartões.

**Filosofia de cor.** Um azul-marinho profundo comunica planejamento e confiança; verde-garrafa conecta o nome à paisagem irlandesa; o cobre/terracota dá calor humano e torna ações importantes inequívocas. O ouro envelhecido funciona como detalhe de orientação, e não como decoração excessiva.

**Paradigma de layout.** Uma composição de coluna editorial à esquerda e “janela de destino” à direita no herói. As seções se conectam por linhas, números de percurso e limiares arquitetônicos; os grids são utilizados só para comparar opções e passos.

**Elementos de assinatura.** Portais arredondados, microtipografia de coordenadas/etapas e um motivo de linhas cartográficas em baixa opacidade. A marca aparece como uma porta geométrica aberta com folha verde.

**Filosofia de interação.** As interações confirmam orientação: links e botões se movimentam de forma breve e as portas de serviço se elevam discretamente ao apontar. A FAQ abre uma resposta por vez, com estados acessíveis e claros.

**Animação.** Entradas suaves em cascata, com deslocamento máximo de 14 px e duração entre 180 e 420 ms; estados de clique abaixo de 160 ms. Nenhuma animação essencial é executada quando `prefers-reduced-motion` estiver ativo.

**Sistema tipográfico.** Fraunces é a voz editorial nos títulos, Manrope sustenta leitura e navegação, e IBM Plex Mono marca etapas e informação operacional. Títulos usam contraste de peso e itálico com parcimônia; corpo mantém espaçamento generoso para leitura em telas pequenas.

**Essência da marca.** A Porta Verde é a consultoria em português que transforma a mudança para a Irlanda em um caminho claro, para pessoas que querem estudar com planejamento e acolhimento. Personalidade: calorosa, criteriosa, descomplicada.

**Voz da marca.** A escrita é humana, específica e sem promessas grandiosas. Títulos convidam ao movimento; CTAs deixam explícito o próximo passo. Exemplos: “Vamos desenhar sua rota para a Irlanda.” e “Conte onde você está hoje — a gente organiza o próximo passo.”

**Wordmark e logo.** Um símbolo sem texto, composto por um arco de porta terracota entreaberto e uma folha verde em negativo; usado em tamanho generoso ao lado do wordmark editorial “Porta Verde”.

**Cor de assinatura.** Terracota de partida — `#D9583B`.

## Style Decisions

1. O conteúdo de contato permanece visivelmente identificado como configurável enquanto os dados reais não forem fornecidos.
2. A seção de depoimentos da referência será substituída por uma seção institucional de apoio e acompanhamento, pois não serão exibidas avaliações não verificadas.
3. Fotos e arte gerada terão áreas de respiro para texto, com contraste garantido por sobreposição escura quando necessário.
