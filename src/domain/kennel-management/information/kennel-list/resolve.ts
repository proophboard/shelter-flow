import {Query} from "@lib/types/message";
import {Query as Payload} from "./query";
import {ServiceRegistry} from "@lib/types/service-registry";
import {KENNEL_LIST_COLLECTION, KennelList} from "./kennel-list";
import {DocumentStore} from "@lib/document-store/document-store";
import {SERVICE_KEY_DOCUMENT_STORE} from "../../services";
import {AnyFilter} from "@lib/document-store/filter/AnyFilter";
import {asyncIteratorToArray} from "@lib/helpers/async-iterator-to-array";
import {asyncMap} from "@lib/helpers/async-map";

export default async function resolve(query: Query<Payload>, services: ServiceRegistry): Promise<KennelList> {
  const ds = services.get<DocumentStore>(SERVICE_KEY_DOCUMENT_STORE);
  const cursor = await ds.findDocs<KennelList[0]>(KENNEL_LIST_COLLECTION, new AnyFilter());

  return asyncIteratorToArray(asyncMap(cursor, ([id, doc]) => doc));
}
