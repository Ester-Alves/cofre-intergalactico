import { fakerPT_BR as faker } from '@faker-js/faker';
import { Logger } from './Logger'

export class GerarDados {
  /** Nome de empresa aleatório, sem acentos e sem símbolos. Ex.: "Braga Souza LTDA" */
  static nomeEmpresa(): string {
    const nome = faker.company
      .name()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9 ]/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    const resultado = `${nome} ${faker.helpers.arrayElement(['LTDA', 'SA', 'ME'])}`;
    Logger.info(`[GerarDados] Nome da empresa gerado: ${resultado}`);
    return resultado;
  }

  /** Valor inteiro aleatório entre min e max (sem vírgula ou ponto). Ex.: valorRandomico(100, 5000) -> "2371" */
  static valorRandomico(min: number, max: number): string {
    const resultado = String(faker.number.int({ min, max }));
    Logger.info(`[GerarDados] Valor gerado entre ${min} e ${max}: ${resultado}`);
    return resultado;
  }

  /** Número aleatório com exatamente N dígitos. Ex.: valorComLimite(5) -> "48213" */
  static valorComLimite(quantidade: number): string {
    const resultado = faker.string.numeric({ length: quantidade, allowLeadingZeros: false });
    Logger.info(`[GerarDados] Valor gerado com ${quantidade} caracteres: ${resultado}`);
    return resultado;
  }

  /** Data futura a partir de hoje, somando N dias, no formato DD/MM/YYYY. Ex.: dataFutura(10) */
  static dataFutura(dias: number): string {
    const data = new Date();
    data.setDate(data.getDate() + dias);

    const dd = String(data.getDate()).padStart(2, '0');
    const mm = String(data.getMonth() + 1).padStart(2, '0');
    const resultado = `${dd}/${mm}/${data.getFullYear()}`;
    Logger.info(`[GerarDados] Data futura gerada (+${dias} dias): ${resultado}`);
    return resultado;
  }
}