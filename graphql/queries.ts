import { gql } from '@apollo/client';

export const GET_USER_TYPES = gql`
  query GetUserTypes {
    userTypes {
      id
      name
    }
  }
`;

export const GET_USERS = gql`
  query GetUsers {
    users {
      id
      name
      email
      phone
      isActive
      userType {
        id
        name
      }
    }
  }
`;

export const GET_USER = gql`
  query GetUser($id: ID!) {
    user(id: $id) {
      id
      name
      email
      phone
      isActive
      userType {
        id
        name
      }
      createdAt
      updatedAt
    }
  }
`;

export const GET_COMPANIES = gql`
  query GetCompanies($city: String) {
    companies(city: $city) {
      id
      name
      description
      address
      city
      lat
      lng
      logoUrl
      isActive
      owner {
        id
        name
        email
      }
    }
  }
`;

export const GET_COMPANY = gql`
  query GetCompany($id: ID!) {
    company(id: $id) {
      id
      name
      description
      address
      city
      lat
      lng
      logoUrl
      isActive
      owner {
        id
        name
        email
      }
      experiences {
        id
        title
        shortDescription
        price
        avgRating
        totalRatings
      }
    }
  }
`;

export const GET_EXPERIENCE_TYPES = gql`
  query GetExperienceTypes {
    experienceTypes {
      id
      name
    }
  }
`;

export const GET_EXPERIENCES = gql`
  query GetExperiences($city: String, $experienceTypeId: Int, $companyId: Int) {
    experiences(city: $city, experienceTypeId: $experienceTypeId, companyId: $companyId) {
      id
      title
      shortDescription
      description
      price
      durationMinutes
      address
      city
      isActive
      avgRating
      totalRatings
      company {
        id
        name
        city
        logoUrl
      }
      type {
        id
        name
      }
      photos {
        id
        photoUrl
        isCover
        sortOrder
      }
    }
  }
`;

export const GET_EXPERIENCE = gql`
  query GetExperience($id: ID!) {
    experience(id: $id) {
      id
      title
      shortDescription
      description
      price
      durationMinutes
      address
      city
      isActive
      avgRating
      totalRatings
      company {
        id
        name
        description
        address
        city
        logoUrl
      }
      type {
        id
        name
      }
      photos {
        id
        photoUrl
        isCover
        sortOrder
      }
      ratings {
        id
        userId
        rating
        comment
        createdAt
      }
    }
  }
`;

export const GET_MY_BOOKINGS = gql`
  query GetMyBookings {
    myBookings {
      id
      experienceId
      bookingDate
      peopleCount
      pricePerPerson
      totalAmount
      userNotes
      companyNotes
      bookingStatusId
      createdAt
    }
  }
`;

export const GET_MY_CONVERSATIONS = gql`
  query GetMyConversations {
    myConversations {
      id
      userId
      companyId
      isClosed
      createdAt
      updatedAt
    }
  }
`;

export const GET_SUBSCRIPTION_STATUSES = gql`
  query GetSubscriptionStatuses {
    subscriptionStatuses {
      id
      name
    }
  }
`;

export const GET_COMPANY_SUBSCRIPTIONS = gql`
  query GetCompanySubscriptions($companyId: Int!) {
    companySubscriptions(companyId: $companyId) {
      id
      companyId
      startDate
      endDate
      amount
      status {
        id
        name
      }
      createdAt
    }
  }
`;