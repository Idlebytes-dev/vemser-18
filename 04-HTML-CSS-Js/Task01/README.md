# Task01: mini site de plano de saúde acessível

Site da **Aroeira Saúde**, uma operadora fictícia, feito com HTML, CSS e JavaScript puros. A meta é cumprir a WCAG 2.2 no nível AA.

Para ver o site, abra `index.html` no navegador ou use o Live Server.

| Arquivo | Conteúdo |
| --- | --- |
| `index.html` | Apresentação, canais de atendimento e diferenciais |
| `planos.html` | Modalidades, tabelas de coberturas e carências, glossário |
| `contato.html` | Formulário de cotação e atendimento, passo a passo da guia de exame |
| `css/style.css` | Estilos das 3 páginas |
| `js/script.js` | A+ e A-, alto contraste, filtro da imagem, validação do formulário e ano do rodapé |

## Tabela de auditoria WCAG

| Nível | Foco técnico | Exemplo prático em plano de saúde | Impacto para usuários reais |
| --- | --- | --- | --- |
| **A** | Navegação por teclado, textos alternativos e rótulos nos campos | O link "Ligar para 192" funciona só com Tab e Enter. Cada campo da cotação tem `<label>`, e o leitor de tela diz o que preencher. | Sem este nível, quem usa tecnologia assistiva fica bloqueado e não consegue usar o site. |
| **AA** | Contraste de 4.5:1, texto até 200% sem quebrar e foco visível | Contraste mínimo no texto das carências e foco evidente ao navegar pelos planos. | Pessoas com baixa visão e idosos leem os prazos sem esforço. Quem está no celular sob o sol ainda enxerga o texto. Quem não usa mouse sabe sempre onde está. |
| **AAA** | Contraste de 7:1, sem interrupções e linguagem simples | Glossário que abre e fecha, com exemplos de carência, coparticipação e sinistralidade. Contraste de 7:1 no modo "Alto contraste". | Ajuda pessoas com deficiência cognitiva, daltonismo acentuado ou pouca familiaridade com termos técnicos, em momentos de vulnerabilidade. |

## Cores

| Cor | O que comunica | Onde aparece |
| --- | --- | --- |
| Azul | Confiança e serenidade | Links, botões e rodapé |
| Verde | Bem-estar e prevenção | Faixas e diferenciais |
| Branco e off-white | Limpeza e clareza | Fundos |
| Vermelho-aroeira | Alerta | Só em urgências e erros |

Contraste medido (o AA pede 4.5:1 em texto e 3:1 em componentes):

| Combinação | Cores | Contraste |
| --- | --- | --- |
| Texto no fundo da página | `#12292f` em `#f8fbf9` | 14.6:1 |
| Texto suave na faixa verde | `#3d5257` em `#e3f2e9` | 7.1:1 |
| Link na faixa verde | `#0b5a75` em `#e3f2e9` | 6.6:1 |
| Texto do botão | `#ffffff` em `#0b5a75` | 7.7:1 |
| Painel de urgência | `#ffffff` em `#a81c48` | 7.2:1 |
| Borda dos campos | `#5d7378` em `#ffffff` | 5.0:1 |
| Contorno do foco na faixa verde | `#b45309` em `#e3f2e9` | 4.3:1 |

## Fonte

**Atkinson Hyperlegible Next**, criada pelo Braille Institute para pessoas com baixa visão. As letras que costumam se confundir têm desenhos diferentes (`I`, `l` e `1`; `O` e `0`), o que ajuda em telefones e prazos.

## Validação

- [x] Navegação só com teclado nas 3 páginas, com foco sempre visível
- [x] A+ até 200% sem texto cortado ou sobreposto
- [x] Largura de 640px (zoom de 200% em uma tela de 1280px) e de 320px sem rolagem lateral da página
- [x] Nenhuma violação no axe-core, nos modos normal, alto contraste e com erros no formulário
- [ ] Teste manual com leitor de tela (NVDA, Orca ou VoiceOver)
