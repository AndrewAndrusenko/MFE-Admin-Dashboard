import { IJWTPayload, TAcRole } from "@mfe/contracts"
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