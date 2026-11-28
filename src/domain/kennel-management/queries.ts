import {QueryRegistry} from "@lib/types/query-registry";
import resolveKennelList from "./information/kennel-list/resolve";

export const queries: QueryRegistry = {
  // Register queries here
  "KennelManagement.KennelList": {
    resolve: resolveKennelList,
  },
};
