import { gql } from '@apollo/client';

export const GET_BRANDS = gql`
  query GetBrands {
    findAllBrands {
      id
      name
      origin
      image
    }
  }
`;

export const GET_BRAND = gql`
  query GetBrand($brandId: ID!) {
    findUniqueBrand(id: $brandId) {
      id
      name
      origin
      image
    }
  }
`;

export const GET_MODELS = gql`
  query GetModels($brandId: ID!) {
    findBrandModels(id: $brandId, sortBy: {field: name, order: ASC}) {
      id
      name
      type
      description
      price
      image
    }
  }
`;

export const GET_GUITAR_DETAILS = gql`
  query GetGuitarDetails($brandId: ID!, $modelId: ID!) {
    findUniqueModel(brandId: $brandId, modelId: $modelId) {
      id
      name
      type
      description
      price
      image
      specs {
        bodyWood
        neckWood
        fingerboardWood
        pickups
        tuners
        scaleLength
        bridge
      }
      musicians {
        name
        musicianImage
        bands
      }
    }
  }
`; 