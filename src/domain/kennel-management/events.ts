import {EventRegistry} from "@lib/types/event-registry";

import prepareKennelListKennelAdded from "./information/kennel-list/projection/kennel-added/prepare";
import applyKennelListKennelAdded from "./information/kennel-list/projection/kennel-added/apply";

export const events: EventRegistry = {
  "KennelManagement.KennelAdded": {
    apply: [
      {
        information: "KennelManagement.KennelList",
        inline: true,
        addsTodoJob: false,
        prepare: prepareKennelListKennelAdded,
        exec: applyKennelListKennelAdded
      }
    ],
    automate: []
  }
};