import {Command} from "@lib/types/message";
import {Payload} from "./payload";
import {State} from "./state";
import {ServiceRegistry} from "@lib/types/service-registry";
import contextModule from "../../index";
import {messageFactory} from "@lib/message-factory/message-factory";

export default async function prepare(cmd: Command<Payload>, services: ServiceRegistry): Promise<State> {
  /**
   * Prepare state for handle()
   *
   * Load existing kennel numbers from the KennelList information projection.
   * This is needed to check for duplicate kennel numbers.
   */
  const kennelList = await contextModule.resolve(
    messageFactory().makeQuery("KennelManagement.KennelList", {}, cmd.meta)
  );

  const existingKennelNumbers = Array.isArray(kennelList)
    ? kennelList.map((k: any) => k.kennelNumber)
    : [];

  return {
    existingKennelNumbers,
  };
}
