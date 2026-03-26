import { createApi } from '@reduxjs/toolkit/query/react'
import { graphqlRequestBaseQuery } from '@rtk-query/graphql-request-base-query'
import { gql } from 'graphql-request'
import useAuthStore from '../useAuthStore'

export const gqlApi = createApi({
  reducerPath: 'gqlApi',
  baseQuery: graphqlRequestBaseQuery({
    url: 'http://localhost:3000/graphql',
    prepareHeaders: (headers) => {
      const token = useAuthStore.getState().token
      if (token) {
        headers.set('Authorization', `Bearer ${token}`)
      }
      return headers
    },
  }),
  endpoints: (builder) => ({
    getAllCategories: builder.query<string[], void>({
      query: () => ({
        document: gql`
          query { getAllCategories }
        `
      }),
      transformResponse: (response: any) => response.getAllCategories
    }),
    getAllChallenges: builder.query<any[], string | void>({
      query: (category) => ({
          document: gql`
            query getAllChallenges($category: String) {
                getAllChallenges(category: $category) {
                    _id
                    title
                    category
                    level
                    status
                    solutionRate
                }
            }
          `,
          variables: { category }
      }),
      transformResponse: (response: any) => response.getAllChallenges
    }),
    getChallengeById: builder.query<any, string>({
       query: (id) => ({
           document: gql`
             query getChallengeById($id: ID!) {
                getChallengeById(id: $id) {
                    _id
                    title
                    category
                    description
                    level
                    code {
                        functionName
                        codeText { language text }
                        inputs { name type }
                    }
                    test {
                        weight
                        inputs { name value }
                        output
                    }
                }
             }
           `,
           variables: { id }
       }),
       transformResponse: (response: any) => response.getChallengeById
    })
  })
})

export const { useGetAllCategoriesQuery, useGetAllChallengesQuery, useGetChallengeByIdQuery } = gqlApi
