import {Event} from "@lib/types/message";
import {ServiceRegistry} from "@lib/types/service-registry";
import {State} from "./state";
import {KennelAdded} from "../../../../commands/add-kennel/events/kennel-added";

export default async function prepare(event: Event<KennelAdded>, services: ServiceRegistry): Promise<State> {
  // Load additional information needed for apply(), e.g. the currently stored information
  return {};
}
