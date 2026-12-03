import ky, { type Options } from "ky";
import { type Logger } from "../logger/logger";
interface CreateApiInstanceOptions extends Options {
  logger: Logger;
}

const BACKEND_API_URL = import.meta.env.VITE_BACKEND_API_URL;
const createApiInstance = (options?: CreateApiInstanceOptions | undefined) => {
  return ky.create({
    ...options,
    hooks: {
      beforeRequest: [
        ({ request }) => {
          const logRow = `TIME:${new Date()} METHOD:${request.method} URL:${request.url}`;
          options?.logger.log(logRow);
        },
      ],
    },
  });
};

export const apiBaseHttp = createApiInstance({
  baseUrl: BACKEND_API_URL,
  logger: console,
});
