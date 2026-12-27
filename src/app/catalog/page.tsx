import {Shop} from "@/components/Shop";
import {getItems} from "@/lib/shop";
export default async function Catalog(){return <Shop  items={await getItems()}/>}
