export interface UpdateResult {
  acknowledged: boolean;
  matchedCount: number;
  modifiedCount: number;
  upsertedCount: number;
  upsertedId: string | null;
}

export interface DeleteResult {
  acknowledged: boolean;
  deletedCount: number;
}

export interface MongoServerError {
  code?: number;
  codeName?: string;
  message: string;
  keyPattern?: Record<string, number>;
  keyValue?: Record<string, unknown>;
}
export interface InsertOneResult {
  acknowledged: boolean;
  insertedId: string;
}
