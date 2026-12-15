import { wrap } from "./_wrap.mjs";
import handler from "../netlify/functions/sugestoes.mjs";
export const { GET, POST, PUT, DELETE } = wrap(handler, 30);
