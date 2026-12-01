// 1- Types & Variables
type ItemID = number | string;
type ItemCategory = "electronics" | "books" | "personal";
enum ItemStatus {Lost = "Lost", Found = "Found", Returned = "Returned"};

let category_1 : ItemCategory = "electronics";
let x = 3;

// 2- Interfaces & Objects
interface LostItem {
    id: ItemID;
    name: string;
    category: ItemCategory;
    status: ItemStatus;
    description?: string;
    readonly reportedAt: Date;
}

let item1: LostItem = {
    id: 1,
    name: "Clean Code",
    category: "books",
    status: ItemStatus.Lost,
    // optional description
    reportedAt: new Date("2026-11-30") // :)
}

let item2: LostItem = {
    id: 2,
    name: "LG TV",
    category: "electronics",
    status: ItemStatus.Lost,
    description: "How can you lose a tv??",
    reportedAt: new Date("2026-10-23")
}

// 3- Functions
function reportItem(itemName:string, itemCategory:ItemCategory, itemID:ItemID, itemStatus = ItemStatus.Lost):LostItem {
    const reportedItem: LostItem = {
        id: itemID,
        name: itemName,
        category: itemCategory,
        status: itemStatus,
        reportedAt: new Date() // returns date now
    }

    return reportedItem;
}

function findItem(items:LostItem[], itemID:ItemID): LostItem | undefined {
    return items.find((item)=>item.id === itemID);
}

// 4- Arrays & Tuples
let reportedItems: LostItem[] = [item1, item2];
let lostItemLocation: [string, number] = ["Building A",15];
console.log(lostItemLocation[0] + " room: " + lostItemLocation[1]);

// 5- Union Types & Type Narrowing
function insertItemID(itemID:ItemID):ItemID{
     if (itemID && typeof itemID === "number"){
        return itemID + " is a number";
     } else return itemID + " is a string";

}


// 6- Generics
interface ApiResponse<T> {
    success: boolean;
    data: T;
}

function wrapInResponse<T>(data:T, success:boolean):ApiResponse<T>{
    return {success,data};
}

wrapInResponse<LostItem>(item1,true);
wrapInResponse<LostItem[]>([item1,item2],true);

// 7️- Utility Types

function updateLostItem(item:LostItem,updates:Partial<LostItem>) : LostItem {
    return {...item,...updates};
}

// 8️- Classes & Access Modifiers
class RescueTeam {
    constructor(
        public readonly teamName:string ,
        private reportedItems: LostItem[] = [],
    ){}
    addItem(item:LostItem):void{this.reportedItems.push(item)}
    displayItems():void{console.log(this.reportedItems)}
}

// 9- Bonus
let externalReport: unknown = { report: "Found a phone near genedy!" };

if (
  externalReport &&
  typeof externalReport === "object" &&
  "report" in externalReport &&
  typeof externalReport.report === "string"
) {
  console.log(externalReport.report.toUpperCase());
}