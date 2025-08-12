import { gql, useQuery } from '@apollo/client';
import { User } from '../models/User';

//In order to create a graphql query , we fetch gql from apolloclient.
//and to this gql , we pass in a string literal ``.
// gql - a tag function from apollo client , which parses a string into a Grapqhl Query (GraphQl DocumentNode more formally)
// `` - Backticks - allow us to use a multiline string.
// query Me - query keyword specifies the Graphql operation here and 'Me' is the name of the operation (which is optional and only there for debugging and caching purpose).
//me - name of the query - which has to match with the resolver from backend exactly.
//{ _id email} - fields to be fetched from the backend query.
//Inside the string literal , we then define the graphql query

const GET_ME = gql`
  query Me {
    me {
      _id
      email
    }
  }
`;

const useGetMe = () => {
  return useQuery<User>(GET_ME);
};

export { useGetMe };
