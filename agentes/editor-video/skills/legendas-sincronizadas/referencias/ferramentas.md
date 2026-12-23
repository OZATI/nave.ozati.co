# Ferramentas para legenda e edição com IA

Licença e custo conferidos nas páginas em 12/12/2026. Onde está "não conferido", confirme antes de usar em trabalho de cliente.

## Livres, rodam no computador
| Ferramenta | Faz | Licença | Observação |
|---|---|---|---|
| [faster-whisper](https://github.com/SYSTRAN/faster-whisper) | Transcreve com tempo por palavra | MIT | Modelo "small" baixa uns 0,5 GB na primeira vez. Não está instalado nesta máquina |
| [rembg](https://github.com/danielgatis/rembg) com [BiRefNet](https://github.com/ZhengPeng7/BiRefNet) | Recorta a pessoa em cada quadro (máscara) | MIT e MIT | Modelo de recorte de uns 1 GB; alguns segundos por quadro no processador |
| [FFmpeg](https://ffmpeg.org/ffmpeg-filters.html#subtitles-1) com libass | Grava a legenda `.ass` no vídeo | LGPL/GPL e ISC | Já instalado |
| Fontes [Inter](https://fonts.google.com/specimen/Inter) e [Anton](https://fonts.google.com/specimen/Anton) | Legenda limpa e palavra forte | Google Fonts | Instalar na máquina antes de gravar; sem a fonte, o libass troca por outra |

### Transcrever com tempo por palavra (faster-whisper)
```bash
python3 -m venv .venv && .venv/bin/pip install faster-whisper numpy
ffmpeg -i bruto.mp4 -ar 16000 -ac 1 -f f32le audio.raw
```
```python
import json, numpy as np
from faster_whisper import WhisperModel
audio = np.fromfile("audio.raw", dtype=np.float32)        # passar o array, não o caminho
modelo = WhisperModel("small", device="cpu", compute_type="int8")
segs, _ = modelo.transcribe(audio, word_timestamps=True, language="pt")
palavras = [{"word": w.word, "start": w.start, "end": w.end} for s in segs for w in s.words]
json.dump(palavras, open("palavras.json", "w"), ensure_ascii=False, indent=1)
```
Dicas da fonte: não usar `initial_prompt`, porque ele pode fazer a transcrição pular palavras, e conferir o começo de cada palavra contra o som.

## Pagas ou na nuvem (só com ok de quem pediu)
| Ferramenta | Faz | Custo | Cuidado |
|---|---|---|---|
| [Remotion](https://www.remotion.dev/docs/license) | Monta o vídeo como código, e o agente muda qualquer palavra ou corte | Empresa pode precisar de licença paga ([termos](https://www.remotion.dev/docs/license)); valor não conferido | Ver se a empresa se encaixa na licença grátis |
| [Higgsfield MCP](https://higgsfield.ai/mcp) | Conector para agentes: efeitos sonoros no quadro (`/sfx`), edição por plano (`/editing-room`), refazer um vídeo de referência com o seu material (`/katana`, `/marketing-adapt-video`), vários ganchos para teste (`/marketing-hook-variants`), aumentar para 4K (`/upscale`) e cor no DaVinci (`color-grading`) | Planos não conferidos | O link recebido é um convite de criador (@felipetambara.ia), com código de indicação. O vídeo sobe para o serviço deles |
| Beeble | Troca o ambiente e refaz a luz na pessoa | Não conferido (o site não abriu aqui) | O vídeo sobe para o serviço |
| [Adobe Podcast, Enhance](https://podcast.adobe.com/enhance) | Limpa a voz | Não conferido | O áudio sobe para a Adobe |

**Regra:** vídeo de paciente, de cliente ou com dado pessoal não sobe para serviço de fora sem autorização escrita (premissas de saúde e LGPD).
