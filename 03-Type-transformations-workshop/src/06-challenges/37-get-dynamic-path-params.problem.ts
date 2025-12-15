import { S } from 'ts-toolbelt';
import { Equal, Expect } from '../helpers/type-utils';

type UserPath = '/users/:id';
type UserOrganisationPath = '/users/:id/organisations/:organisationId';

// type SplitPathToArray = S.Split<UserOrganisationPath, `/`>;
// type FilterArrayToStringUnionWithId<T> = T extends `:${string}${'id' | 'Id'}` ? T : never;
// type ObjectOfArrayKeys = Record<FilterArrayToStringUnionWithId<SplitPathToArray[number]>, string>;
// type RemapArrayKeys = {
//   [key in keyof ObjectOfArrayKeys as ``]: string;
// };

type ExtractPathParams<T extends string> = {
  [key in S.Split<T, `/`>[number] as key extends `:${infer id}` ? id : never]: string;
};

type tests = [Expect<Equal<ExtractPathParams<UserPath>, { id: string }>>, Expect<Equal<ExtractPathParams<UserOrganisationPath>, { id: string; organisationId: string }>>];
