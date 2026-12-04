# Carol Rodrigues · Nutrição e Saúde da Mulher

Site institucional estático em português do Brasil com guia interativo de autocuidado, especialidades, linha do tempo, depoimentos, conteúdos educativos, FAQ, mapa sob demanda e agendamento pelo WhatsApp.

## Executar

Abra `index.html` diretamente no navegador. Para testar com HTTP, execute `python3 -m http.server 3000` na raiz da pasta e abra `http://localhost:3000/`. HTML, CSS e JavaScript funcionam sem instalação ou compilação. WhatsApp, Instagram, busca de avaliações, rotas e mapa dependem da conexão da visitante.

## Estrutura e tecnologias

- `index.html`, `privacidade.html` e `404.html` são páginas HTML5.
- `assets/css/` contém os estilos, ajustes responsivos e transições.
- `assets/js/main.js` controla navegação, abas, modais, depoimentos e mapa.
- `assets/js/animations.js` usa GSAP e ScrollTrigger 3.13.0, além de Intersection Observer. As animações respeitam a preferência de movimento reduzido.
- `assets/js/whatsapp.js` centraliza o número e as mensagens de WhatsApp, além da montagem da mensagem do formulário.
- `assets/fonts/` contém Cormorant Garamond e DM Sans, distribuídas sob SIL OFL 1.1. `assets/licenses/` reúne as licenças.
- Os ícones Lucide 0.468.0 usados estão embutidos no HTML como SVG para que funcionem também via `file://`. Os demais SVGs são elementos gráficos do projeto.
- As imagens são WebP. O mapa do Google é solicitado somente após a ativação do botão.

## Atualizar fotos e informações

| Informação | Onde editar |
| --- | --- |
| Retrato da abertura e foto da seção Sobre | Substitua `assets/images/carol-hero.webp` e `assets/images/carol-sobre.webp`. Recrie também as versões menores `carol-hero-480.webp`, `carol-hero-750.webp` e `carol-sobre-420.webp` para o `srcset`. Ajuste as dimensões e textos alternativos no HTML se necessário. Ao mudar o nome da imagem principal, atualize também o preload e os metadados sociais. |
| Fotos editoriais | Substitua `climaterio.webp`, `nutricao-feminina.webp` e `longevidade.webp` em `assets/images/`. Se a nova foto transmitir informação essencial, descreva-a no atributo `alt`. |
| Fotos opcionais | Quando houver arquivos aprovados, use `carol-atendimento.webp`, `consultorio.webp` e `palestra.webp` nas seções correspondentes do HTML. As seções atuais usam composições tipográficas. |
| Telefone, WhatsApp e mensagens | Edite o número e o objeto `messages` em `assets/js/whatsapp.js`. Atualize também o telefone visível, `tel:`, os links `wa.me` usados sem JS e os dados estruturados do HTML. Revise `privacidade.html`. |
| Endereço, Instagram, rotas e avaliações | Edite os links, os textos visíveis e o JSON-LD em `index.html`. O endereço usado para carregar o mapa está em `assets/js/main.js`. |
| Indicadores | Edite o texto e os atributos `data-count` na faixa de credibilidade, além das ocorrências da nota e do total na abertura e nos depoimentos. |
| CRN | Adicione o registro confirmado no rodapé, junto à identificação da profissional. |

## Publicar gratuitamente no GitHub Pages

1. Crie um repositório público e envie **o conteúdo** desta pasta para a raiz da branch `main`, incluindo `.nojekyll`.
2. No GitHub, abra **Settings → Pages**. Em **Build and deployment**, escolha **Deploy from a branch**, selecione `main` e `/ (root)`, e salve.
3. Acompanhe a implantação em **Actions** e abra o endereço informado em **Settings → Pages**. Em um site de projeto, a URL normalmente inclui `/nome-do-repositorio/`.
4. Para usar domínio próprio, preencha **Custom domain** em **Settings → Pages**, configure o DNS conforme as instruções do GitHub e habilite **Enforce HTTPS** quando disponível.

A página inicial e os recursos usam caminhos relativos. Em um projeto publicado sob um prefixo, o GitHub Pages pode servir a página 404 para uma URL aninhada. Ao definir o endereço final, ajuste os caminhos dos recursos e dos links em `404.html` para começar pelo prefixo de publicação (por exemplo, `/carol-rodrigues/assets/css/style.css` e `/carol-rodrigues/`).

## Configurar o endereço de publicação para SEO

1. Adicione a canonical absoluta na página inicial e na política de privacidade. Na página inicial, adicione `og:url` e substitua as imagens relativas de Open Graph e Twitter pela URL absoluta do retrato. Inclua também a propriedade `url` na entidade LocalBusiness do JSON-LD.
2. Em `sitemap.xml`, inclua entradas para a página inicial e para a política de privacidade, com URLs completas, incluindo o prefixo do repositório quando aplicável. Até lá, o arquivo contém o modelo sem URLs publicáveis.
3. Em `robots.txt`, adicione a linha `Sitemap:` com a URL completa do sitemap. O arquivo de regras de um subdiretório não controla outros caminhos do domínio GitHub Pages. Em domínio próprio, publique-o na raiz.
4. Verifique o endereço publicado e envie o sitemap pelo Google Search Console.

## Créditos de imagem

- Retrato e recorte da seção Sobre obtidos a partir do endereço de imagem presente no arquivo de referência `foto principal carol nutri.htm`. A segunda referência foi uma peça de comunicação da marca.
- Fotografias complementares decorativas de [climatério](https://images.unsplash.com/photo-1506126613408-eca07ce68773), [nutrição](https://images.unsplash.com/photo-1512621776951-a57141f2eefd) e [longevidade](https://images.unsplash.com/photo-1470252649378-9c29740c9fa8), disponibilizadas pelo Unsplash sob sua [licença](https://unsplash.com/license). São usadas nos conteúdos educativos.

## Validação comercial

Consulte [VALIDACAO.md](VALIDACAO.md) para a lista de confirmações com a profissional.
