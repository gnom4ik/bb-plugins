import { experimental_defineHostEntry } from "@get-bb/plugin-sdk/host";
import { hostContract } from "./contract.js";
import { runBcat, runApi } from "./bcat.js";
export default experimental_defineHostEntry({
  contract: hostContract,
  handlers: {
    api: (i, c) => runApi(i.binary, i.request, i.baseUrl, c.signal),
    execute: (i, c) => runBcat(i.binary, i.request, i.baseUrl, c.signal),
  },
});
