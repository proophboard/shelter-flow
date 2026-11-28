import {CommandRegistry} from "@lib/types/command-registry";
import prepareAddKennel from "./commands/add-kennel/prepare";
import handleAddKennel from "./commands/add-kennel/handle";

export const commands: CommandRegistry = {
  // Register commands here
  "KennelManagement.AddKennel": {
    prepare: prepareAddKennel,
    exec: handleAddKennel
  },
};
