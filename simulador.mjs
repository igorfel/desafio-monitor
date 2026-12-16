// Simula três máquinas enviando temperatura por HTTP. Não precisa mexer aqui.
// Uso: node simulador.mjs [url]
import { randomUUID } from "node:crypto";

const URL_DESTINO = process.argv[2] ?? "http://localhost:3000/leituras";
const INTERVALO_MS = 2000;
const CICLO = 90; // 90 x 2 s = 3 minutos, depois recomeça

const ruido = (v) => Math.round((v + Math.random() * 0.6 - 0.3) * 10) / 10;

function temperatura(maquina, t) {
  if (maquina === "M1") return t === 20 || t === 60 ? -127 : ruido(60);
  if (maquina === "M2") {
    if (t < 15) return ruido(70);
    if (t < 25) return ruido(t % 2 ? 80.7 : 79.3);
    if (t < 41) return ruido(81 + (t - 25) * 0.5);
    if (t < 56) return ruido(88 - (t - 41) * 1.2);
    return ruido(71);
  }
  return t >= 34 && t < 39 ? ruido(84) : ruido(65);
}

async function enviar(leitura) {
  const resumo = `${leitura.maquina}  ${leitura.temperatura} °C  medida em ${leitura.medidoEm}`;
  try {
    const r = await fetch(URL_DESTINO, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(leitura),
      signal: AbortSignal.timeout(1500),
    });
    await r.arrayBuffer();
    console.log(`${r.status}  ${resumo}`);
  } catch (e) {
    console.log(`ERRO (${e.cause?.code ?? e.name})  ${resumo}`);
  }
}

const guardadas = [];
let tick = 0;

async function passo() {
  const t = tick++ % CICLO;
  const medidoEm = new Date().toISOString();
  const nova = (maquina) => ({ id: randomUUID(), maquina, temperatura: temperatura(maquina, t), medidoEm });

  const m1 = nova("M1");
  await enviar(m1);
  if (t === 10) await enviar(m1);
  await enviar(nova("M2"));

  const m3 = nova("M3");
  if (t >= 30 && t < 45) {
    guardadas.push(m3);
  } else {
    await enviar(m3);
    while (guardadas.length) await enviar(guardadas.shift());
  }
}

console.log(`Enviando para ${URL_DESTINO} (Ctrl+C para parar)`);
while (true) {
  const inicio = Date.now();
  await passo();
  await new Promise((r) => setTimeout(r, Math.max(0, INTERVALO_MS - (Date.now() - inicio))));
}
