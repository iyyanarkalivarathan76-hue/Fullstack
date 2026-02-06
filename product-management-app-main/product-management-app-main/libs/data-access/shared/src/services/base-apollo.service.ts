import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { ApolloQueryResult, QueryOptions } from '@apollo/client/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BaseApolloService {
  constructor(private readonly apollo: Apollo) {}

  query<TData, TVariables extends Record<string, unknown> = Record<string, unknown>>(
    options: QueryOptions<TVariables, TData>,
  ): Observable<ApolloQueryResult<TData>> {
    return this.apollo.query<TData, TVariables>(options);
  }
}
