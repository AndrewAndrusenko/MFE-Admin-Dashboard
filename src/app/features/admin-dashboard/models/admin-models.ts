import { IAuthData } from "@core/models/user.models"
import { IJWTPayload } from "@mfe/contracts"

export type TRefreshTokenTable = IJWTPayload & Pick<IAuthData,'refreshToken'> 
export interface ITokenDeleted {
  userId:string,
  deleted:number
}