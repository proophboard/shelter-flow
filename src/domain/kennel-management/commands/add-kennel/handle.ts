import {Command, Event} from "@lib/types/message";
import {Payload} from "./payload";
import {State} from "./state";
import {messageFactory} from "@lib/message-factory/message-factory";
import {KennelAdded} from "./events/kennel-added";

export default function handle(cmd: Command<Payload>, state: State): Event[] {
  const {kennelNumber, location, kennelType, animalType, size, capacity, description, specialFeatures} = cmd.payload;

  // Validate capacity
  if (capacity < 1) {
    throw new Error("Capacity must be at least 1");
  }

  // Check for duplicate kennel number
  if (state.existingKennelNumbers.includes(kennelNumber)) {
    throw new Error(`A kennel with number ${kennelNumber} already exists`);
  }

  const kennelAdded = messageFactory().makeEvent<KennelAdded>(
    "KennelManagement.KennelAdded",
    {
      kennelNumber,
      location,
      kennelType,
      animalType,
      size,
      capacity,
      description,
      specialFeatures,
    },
    cmd.meta
  );

  // Return the KennelAdded event
  return [kennelAdded];
}
