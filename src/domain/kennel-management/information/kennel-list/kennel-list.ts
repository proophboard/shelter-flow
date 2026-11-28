export type KennelList = Array<{
  readonly kennelNumber: string;
  readonly location: string;
  readonly kennelType: string;
  readonly animalType: string;
  readonly size: string;
  readonly capacity: number;
  readonly description: string;
  readonly specialFeatures: string;
}> /* Define readonly type of information */

export const KENNEL_LIST_COLLECTION = 'kennels_collection';
