export interface Logger {
  log: (msg: string) => void;
  warn: (msg: string) => void;
}
// Пример
// export class ConsoleLogger implements Logger {
//   log(msg: string) {
//     console.log(msg);
//   }
//   warn(msg: string) {
//     console.warn(msg);
//   }
// }
