// src/schema.js

const { gql } = require('graphql-tag');

const typeDefs = gql`
    type Query {
        specializations(city: String!): [Specialty!]!

        doctorsBySpecialty(city: String!, specialtyId: ID!): [Doctor!]!
    }
    
    type Mutation {
        rateDoctor(doctorId: ID!, score: Int!): Doctor!
    }

    type Doctor {
        id: ID!
        name: String!
        city: String!
        contact: String!
        rating: Float
    }

    type Specialty {
        id: ID!
        name: String!
    } 

`;

module.exports = typeDefs;