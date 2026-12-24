export type TTableActions = 'Create'|'Create_Example'|'Edit'|'Delete'|'View'
export interface ITableHeaders {
  fieldName:string,
  displayName:string
}

export type TFormAction = 'Canceled'|'Created'|'Deleted'|'Edited'|'Error'