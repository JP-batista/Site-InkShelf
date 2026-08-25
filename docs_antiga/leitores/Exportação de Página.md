# Exportação de Página

Salva a imagem da página atual do [Leitor HQ](Leitor%20HQ.md) na galeria pública do dispositivo, para compartilhar ou guardar fora do app — sem precisar de captura de tela.

## Onde a página é salva

Em `Pictures/InkShelf`, uma pasta pública visível para qualquer app de galeria ou gerenciador de arquivos — o mesmo padrão usado por leitores de quadrinhos como o CDisplayEx.

## Como é salva, por versão do Android

- **Android 10 e mais recente**: usa o MediaStore do sistema. Não exige nenhuma permissão de armazenamento — o arquivo é registrado como pendente durante a escrita e só aparece na galeria depois de completo.
- **Versões mais antigas**: escreve diretamente na pasta pública (exige a permissão de armazenamento, solicitada pela tela antes de chamar a exportação) e notifica o scanner de mídia do sistema manualmente, para o arquivo aparecer na galeria sem precisar de um reboot ou scan manual.

## Nome do arquivo

Construído a partir do título do arquivo de origem e do número da página: título sanitizado (sem extensão, sem caracteres além de letras/números/espaço/hífen/underscore, espaços viram underscore, limitado a 60 caracteres) seguido de `_p{número da página}`. Um título que resulte em nome vazio depois da sanitização cai para `pagina` genérico.

## Formato do arquivo exportado

A extensão da imagem de origem é preservada quando é uma das reconhecidas (`png`, `jpg`, `jpeg`, `webp`, `gif`, `bmp`); qualquer outra cai para `jpg` por padrão. O arquivo original dentro do CBZ/CBR/PDF nunca é modificado — a exportação sempre gera uma cópia.
