# Site Imera Refrigeração: regras para editar

Site institucional da Imera Soluções em Refrigeração (Campinas-SP).
Está no ar em https://imera-sp.vercel.app.

## Como funciona a publicação
- O site é HTML estático e não tem build. Cada página tem o CSS e o JS dentro do próprio arquivo.
- Todo envio (push) para a branch `main` é publicado sozinho pela Vercel, em 1 ou 2 minutos. Por isso, o que for para a `main` vai para o ar.
- Antes de enviar, confira se o HTML continua válido e se as imagens citadas existem em `assets/`.
- Ao terminar uma alteração, faça commit na `main` com uma mensagem clara em português e envie (push), a não ser que a pessoa peça só uma prévia.

## Arquivos
- `index.html`: página principal, com estas seções na ordem:
  1. Hero
  2. Faixa de marcas (`#track-top`)
  3. Sobre nós (`#sobre`)
  4. Serviços (`#servicos`)
  5. Equipamentos (`#equipamentos`)
  6. Novidades (`#novidades`)
  7. Marcas e peças (`#pecas`)
  8. Contato e formulário (`#contato`)
  9. Rodapé
- `bau-refrigerado/index.html`: página dos baús refrigerados Catarina. Os caminhos de imagem são absolutos (`/assets/...`).
- `assets/`: imagens. Fotos de modelos ficam em `assets/modelos/`, as da Catarina em `assets/catarina/`. Use preferencialmente o formato `.webp` e no máximo cerca de 300 KB por imagem.
- `api/reviews.js`: função da Vercel que busca as avaliações do Google. Não alterar.

## Identidade visual (não mudar)
- Cores: verde `#6B8163`, azul gelo `#60BFF3`, azul escuro `#0b1824`.
- Fontes: Montserrat nos títulos e Poppins nos textos.
- Siga o estilo dos blocos que já existem. Para adicionar um item, copie um bloco parecido e troque só o conteúdo.

## Pode editar à vontade
- Textos, telefones, endereço e horários.
- Fotos e logos.
- Cards de Novidades.
- Marcas e modelos em Equipamentos.
- Perguntas do FAQ.
- Opções do formulário.

## Não mexer sem pedido explícito
- A abertura animada do caminhão, no topo do `index.html`: o SVG e o JS da intro.
- O arquivo `api/reviews.js` e as configurações da Vercel.
- O objeto `CONFIG` no fim do `bau-refrigerado/index.html`, que guarda os IDs de rastreamento.
- Os arquivos `.gitignore` e `.vercelignore`.

## Regras de conteúdo
- WhatsApp oficial: 5519986101394. Não inventar outros números.
- Na página de baús, a IMERA é o canal comercial da Catarina Implementos e nunca deve aparecer como fabricante.
- Não inventar dados técnicos, preços ou certificações. Quando não souber, escreva "sob consulta".
- Na seção Sobre nós não aparecem nomes de marcas.
- O card de garantia não cita marcas.
- O menu não tem o botão "Fale Conosco". "Baús Refrigerados" fica como aba destacada no fim do menu.
- Nunca colocar no repositório arquivos `.env`, senhas ou chaves.
