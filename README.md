# Isabele & Alexandre — Nosso Universo ❤️

Projeto estático para GitHub Pages, feito em HTML, CSS e JavaScript puro.

## Pastas
- `index.html`: estrutura do site
- `style.css`: visual, responsividade e animações
- `app.js`: cadastro de fotos, vídeos e filtros
- `assets/fotos/`: fotos do casal
- `assets/videos/`: vídeos do casal

## Adicionar fotos
1. Envie suas fotos para `assets/fotos/`, usando nomes simples sem espaços ou acentos, como `foto-01.jpg`.
2. Escolha uma foto para a capa e nomeie `foto-capa.jpg`.
3. Abra `app.js` e cadastre cada imagem no array `photos`, por exemplo:

```js
const photos = [
 {src:"assets/fotos/foto-01.jpg", caption:"Nosso primeiro passeio", category:"special"},
 {src:"assets/fotos/foto-02.jpg", caption:"Aquela viagem", category:"travel"},
 {src:"assets/fotos/foto-03.jpg", caption:"Um dia comum", category:"everyday"}
];
```
Categorias: `special`, `travel`, `everyday`.

## Adicionar vídeos
Envie MP4 para `assets/videos/` e cadastre no array `videos` em `app.js`:

```js
const videos = [
 {src:"assets/videos/video-01.mp4", title:"Nossa viagem", description:"Um dia para guardar."}
];
```

**Importante:** GitHub Pages é hospedagem estática. Não é possível que uma pessoa envie uma foto pelo site e ela seja gravada automaticamente no repositório. Para Isabele ver as mídias pelo link, elas devem ser adicionadas ao projeto antes da publicação.

## Publicar
1. Crie no GitHub um repositório chamado `nosso-universo`.
2. Envie todo o conteúdo deste ZIP para a raiz do repositório.
3. Abra `Settings → Pages`.
4. Em `Build and deployment`, selecione `Deploy from a branch`.
5. Escolha a branch `main` e a pasta `/ (root)`, clique em `Save`.
6. Após a publicação, o endereço será `https://SEU-USUARIO.github.io/nosso-universo/`.

Se o repositório se chamar `SEU-USUARIO.github.io`, o endereço será `https://SEU-USUARIO.github.io/`.

## Observações
- O site aceita quantas fotos e vídeos forem cadastrados, mas esta estrutura já está preparada para 50 fotos e 20 vídeos.
- Prefira imagens JPG/WebP otimizadas. Para vídeos, MP4 H.264/AAC em 720p ou 1080p.
- Arquivos grandes podem deixar o carregamento lento e dificultar o envio ao GitHub. Mantenha cada arquivo abaixo de 50 MB sempre que possível.
- Música opcional: adicione `assets/musica.mp3`. O navegador só permite tocar após a pessoa clicar no botão Som.
- A carta pode ser editada diretamente no `index.html`, na seção `id="letter"`.
