import { wrap } from "./_wrap.mjs";
import handler from "../netlify/functions/locais.mjs";
export const { GET, POST, PUT, DELETE } = wrap(handler, 120);
