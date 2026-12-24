import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, map, Observable, throwError } from 'rxjs';
import { ITokenDeleted, TRefreshTokenTable } from '../models/admin-models';
import { DeleteResult, MongoServerError, UpdateResult } from '@core/models/mongo-models';
import { ConfigService } from '@core/services/config.service';
import { IAuthData, IUser } from '@core/models/user.models';
export type TTablesNames = 'tokenData'|'userData'
@Injectable()
export class AdminDataAPIService {
    private configService = inject(ConfigService)
    private http = inject(HttpClient)

  reloadTable(table:TTablesNames):Observable<TRefreshTokenTable[]|IUser[]> {
    switch (table) {
      case 'tokenData': return this.getAdminPage()
      case 'userData': return this.getAllUsersData()
    }
  }
  getAllUsersData():Observable<IUser[]> {
    console.log('this.configService.config',this.configService.config )
    return this.http.get<IUser[]>(this.configService.config?.REST_ENDPOINT+'admin/all')
    .pipe(catchError(err => throwError(() => err)))
  }
  adminUpdateUser(data:IUser):Observable<UpdateResult | MongoServerError> {
    return this.http.post<UpdateResult>(this.configService.config?.REST_ENDPOINT+'users/update',data)
  }
  deleteUser(userId:string):Observable<DeleteResult> {
    return this.http.post<DeleteResult>(this.configService.config?.REST_ENDPOINT+'admin/user-del',{userId:userId})
  }
  getAdminPage():Observable<TRefreshTokenTable[]> {
    return this.http.get<{userId:string,data:IAuthData}[]>(this.configService.config?.REST_ENDPOINT+'admin/getAllTokens').pipe(
      map(data=>
        data.map(el=>{
          return {...el, ...el.data.jwtInfo, ...el.data,refreshToken:el.data.refreshToken.split('.')[2], action:0} 
        })
      ),
      catchError(err => throwError(() => err))
    )
  }
  deleteRefreshToken(data:TRefreshTokenTable):Observable<ITokenDeleted> {
    return this.http.post<ITokenDeleted>(this.configService.config?.REST_ENDPOINT+'admin/delToken',{userId:data.userId})
  }
}
