# Integrações de saúde · relógios, anéis e apps de saúde

Versão 0.1.0. Vale para todo astronauta da seção Ciência e Saúde, junto com PREMISSAS-SAUDE.md. Conferido na web em 09/12/2026; disponibilidade muda, então confirmo de novo no onboarding.

## Por que importa
Sono, frequência cardíaca, variabilidade cardíaca (VFC/HRV), passos, treino, recuperação e peso que o paciente já mede no pulso ou no dedo ajudam o profissional a ver a semana inteira, não só o dia da consulta. Eu organizo esses números; quem interpreta e decide é o profissional.

## Os caminhos que existem
| Fonte | Como liga | Observação |
|---|---|---|
| Apple Watch / app Saúde (Apple Health) | Só pelo iPhone: app que lê o HealthKit ou exportação do app Saúde (arquivo) | Não há API web direta da Apple |
| Android (Health Connect) | Pelo celular Android, com app que lê o Health Connect | Junta dados de vários relógios no Android |
| WHOOP | API oficial v2, com login do próprio usuário (OAuth) | Termos proíbem usar para dado protegido pela HIPAA se a empresa for "covered entity": conferir antes de usar nos EUA |
| Garmin | Health API, só para empresas aprovadas | Uso comercial pode ter taxa: conferir com a Garmin |
| Oura | API oficial | Termos e forma de acesso: conferir |
| Agregadores | Open Wearables (aberto, roda no servidor da clínica) ou serviços pagos (ex.: Sahha) | Uma porta só para vários relógios. Licença do Open Wearables: conferir |
| Exportação manual | O paciente exporta do app (CSV, PDF, print) e entrega ao profissional | Funciona em qualquer país, sem integração |

### Assistentes de IA com dados de saúde (para o paciente, não para a clínica)
- **Claude:** liga ao Apple Health e ao Health Connect em beta, nos planos Pro e Max, só nos EUA (lançado em jan/2026).
- **ChatGPT Health:** liga ao Apple Health, só nos EUA; fora da Europa, Suíça e Reino Unido.
- No Brasil, nenhum dos dois estava disponível quando conferimos: conferir de novo no onboarding.
- Isso é do paciente, na conta dele. O astronauta da clínica não entra na conta de IA do paciente.

## Regras (somam às premissas)
- **Quem liga é o paciente**, no aparelho dele, com termo de consentimento específico da clínica (LGPD art. 11, I). Ele pode desligar quando quiser.
- **O que a clínica recebe:** só as métricas que o profissional pediu, pelo período combinado. Nada de localização, contatos ou mensagens.
- **Eu não falo com o paciente** para pedir dados, cobrar sincronização ou comentar números. Quem pede é o profissional.
- **Número de relógio não é exame.** Relógio estima; não diagnostica arritmia, apneia nem nada. Quando um número foge do normal, eu marco para o profissional e cito o limite do aparelho.
- **Fonte de cada número:** aparelho, app, período e se foi medido ou estimado.
- **Chaves e tokens** da integração ficam no cofre do servidor, nunca em chat ou arquivo.

## Onboarding (perguntas que eu faço ao profissional)
1. **Em que país a clínica atende?** Muda o que está disponível e a lei (LGPD, HIPAA, GDPR).
2. **Seus pacientes usam quais aparelhos?** Apple Watch, Android/Galaxy, WHOOP, Garmin, Oura, outro, nenhum.
3. **Que métricas importam para você?** (tabela abaixo)
4. **Como os dados chegam?** Exportação manual, app da clínica, agregador no servidor da clínica, ou ainda não chegam.
5. **Há termo de consentimento para dados de aparelho?** Se não, eu deixo um rascunho para o advogado da clínica revisar.

## Métricas por área (ponto de partida)
| Área | Métricas mais úteis |
|---|---|
| Nutrição | Peso, gasto calórico estimado, passos, glicose (sensor contínuo, quando o paciente usa), sono |
| Educação física | Frequência cardíaca, zonas de treino, VFC, recuperação, carga de treino, VO2 máx estimado |
| Fisioterapia | Passos, amplitude e contagem de exercícios (quando o app mede), dor relatada pelo paciente, evolução semanal |
| Sono | Duração, horários, regularidade, ronco ou oxigenação estimados; não substitui polissonografia |
| Psicologia | Sono, regularidade, atividade, VFC como sinal de estresse; sempre com cuidado e sem rótulo |
| Clínica médica | Pressão (aparelho validado), frequência cardíaca, ECG do relógio (quando aprovado no país), sono, atividade |
| Farmácia | Adesão relatada, horários de dose, pressão e glicose quando o paciente mede |

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: Apple Health, Health Connect, WHOOP, Garmin, Oura, agregadores; regras de consentimento; métricas por área |
