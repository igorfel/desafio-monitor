# Desafio: monitor de máquinas

Uma fábrica tem três máquinas, cada uma com um sensor de temperatura DS18B20 ligado a um ESP32. Hoje ninguém percebe quando uma máquina esquenta demais ou para de enviar dados. Você vai construir um sistema pequeno para resolver isso.

**Tempo:** até 4 horas. Se o tempo acabar, pare e escreva no README o que faltou. Isso não é um problema.

## O que construir

1. **Receber os dados.** Uma API com `POST /leituras`, que recebe as leituras das máquinas.
2. **Guardar os dados.** Memória, arquivo ou banco de dados: você escolhe e explica o motivo.
3. **Mostrar a situação atual.** Uma tela que se atualiza sozinha e mostra, para cada máquina, a última temperatura, o horário da medição e o estado:
   - **Normal**
   - **Quente**: acima de 80 °C
   - **Sem sinal**: mais de 10 segundos sem receber dados
4. **Mostrar o histórico de alertas.** Uma lista com os alertas de temperatura: qual máquina, quando começou e quando terminou.

A tela pode ser simples. Não avaliamos beleza, só se o operador entende a situação em poucos segundos.

Login, deploy, Docker e gráficos **não** são necessários.

## O simulador

Você não precisa de nenhum hardware. O arquivo `simulador.mjs` faz o papel das três máquinas. Ele precisa do Node 18 ou mais novo e não usa bibliotecas.

```
node simulador.mjs http://localhost:3000/leituras
```

Sua api: http://localhost:3000/leituras
Troque o endereço se a sua API usar outra porta. Cada máquina faz uma medição a cada 2 segundos. O cenário dura 3 minutos e depois recomeça: deixe rodar um ciclo inteiro e observe o que acontece.

Cada leitura chega assim:

```json
{
  "id": "0b0c2f0e-6c1c-4a57-9d55-0f0f3c1a7a11",
  "maquina": "M1",
  "temperatura": 60.2,
  "medidoEm": "2026-01-15T13:45:10.000Z"
}
```

| Campo | Significado |
| --- | --- |
| `id` | identificador único da medição |
| `maquina` | `M1`, `M2` ou `M3` |
| `temperatura` | em °C |
| `medidoEm` | quando o sensor mediu, em UTC |

As máquinas ficam em uma fábrica de verdade: a rede falha e os sensores também. Quando o comportamento certo não estiver claro, decida o que é melhor para o operador e anote a decisão.

## Tecnologia

Use a linguagem e as ferramentas com que você se sente mais à vontade. Nossos projetos usam principalmente React e C#, e alguns usam Python, mas escolher uma delas não vale pontos extras.

Pode pesquisar e usar IA. Conte no README onde usou, e garanta que você consegue explicar e alterar qualquer parte do código.

## O que entregar

Um repositório Git ou um arquivo zip com o código e um README curto contendo:

- como rodar o projeto;
- as principais decisões e o que você assumiu;
- os problemas que encontrou nos dados e como tratou cada um;
- o que faria com mais tempo.

Dúvidas? Pergunte. Perguntar faz parte do trabalho.
