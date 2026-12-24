import { IJWTPayload } from "@mfe/contracts"

export const AcRoles = ['user','admin','none'] as const
export type TAcRole = (typeof AcRoles)[number]
export interface IUser {
  _id:string,
  userId:string,
  password:string
  email:string,
  regDate:string,
  role:TAcRole
}
export interface IAuthData {
  aceessToken:string,
  refreshToken:string,
  jwtInfo:IJWTPayload
  timeSaved?:string
}