import {Event} from "@lib/types/message";
import {State} from "./state";
import {SessionTask} from "@lib/multi-model-store/session";
import {KennelAdded} from "../../../../commands/add-kennel/events/kennel-added";
import {insertDocument} from "@lib/multi-model-store/task-factories";
import {KENNEL_LIST_COLLECTION} from "../../kennel-list";

export default function apply(event: Event<KennelAdded>, state: State): SessionTask[] {
  // Return one or more tasks to modify information
  return [
    insertDocument(
      KENNEL_LIST_COLLECTION,
      event.payload.kennelNumber,
      event.payload
    )
  ];
}
