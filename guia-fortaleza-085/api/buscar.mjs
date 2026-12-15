import { wrap } from "./_wrap.mjs";
import handler from "../netlify/functions/buscar.mjs";
export const { GET, POST, PUT, DELETE } = wrap(handler, 30);
