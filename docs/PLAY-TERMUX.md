# Download de áudio com #play (Termux)

## Dependências

No Termux atualizado:

```bash
pkg update && pkg upgrade -y
pkg install nodejs-lts python ffmpeg -y
python -m pip install --upgrade yt-dlp yt-dlp-ejs
```

Na pasta do Tiger Bot:

```bash
npm ci
npm run check
npm test
npm start
```

O `ffmpeg` só é chamado quando o formato recebido não é M4A. Quando o YouTube fornece M4A, o bot envia o arquivo original sem recodificar.

## Limites e otimizações

- Busca: limite de 20 segundos.
- Download: limite de 45 segundos, com uma tentativa curta de retry e timeout de socket.
- Conversão de fallback: limite de 10 segundos.
- Áudio: máximo de 20 minutos e 18 MiB.
- Formato preferido: M4A; fallback para outro formato de áudio com conversão AAC leve a 96 kbit/s.
- Cache em memória/disco temporário por vídeo: 10 minutos, até 15 itens; a segunda solicitação reutiliza o arquivo enquanto estiver válido.
- Downloads simultâneos e cooldown por usuário continuam controlados pelo comando `#play`.
- O bot avisa antes de iniciar o download e informa quando excede o limite.

## Medição real

Não declare tempo médio ou garantia de entrega abaixo de um minuto sem executar um teste com rede e YouTube acessíveis no mesmo Termux/servidor usado pelo bot. Para medir:

```bash
/usr/bin/time -f 'elapsed=%e s' yt-dlp \
  --ignore-config --no-playlist --no-warnings \
  --socket-timeout 8 --retries 1 --fragment-retries 1 \
  -f 'bestaudio[ext=m4a]/bestaudio' \
  -o '/tmp/tiger-play-test.%(ext)s' \
  'https://www.youtube.com/watch?v=ID_VALIDO'
```

Repita uma vez com o mesmo vídeo para medir o efeito do cache do Tiger Bot via `#playaudio ID_VALIDO`. Registre tamanho, formato e duração; apague o arquivo de teste ao terminar.

**Observação:** 45 segundos é o limite configurado para o processo de download, não uma medição de desempenho nem promessa de que a rede/WhatsApp concluirá o envio nesse prazo.
