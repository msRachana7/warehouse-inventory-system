
export interface ItemApi {
  id: number;
  itemCode: string;
  itemName: string;
  category: string;
  unit: string;
  reorderLevel: number;
  active: boolean;
}

export interface ItemApiRequest {
  itemCode: string;
  itemName: string;
  category: string;
  unit: string;
  reorderLevel: number;
}
