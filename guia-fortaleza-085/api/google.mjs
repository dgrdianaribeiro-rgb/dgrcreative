import { wrap } from "./_wrap.mjs";
import handler from "../netlify/functions/google.mjs";
export const { GET, POST, PUT, DELETE } = wrap(handler, 60);
