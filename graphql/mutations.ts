// graphql/mutations.ts
import { gql } from '@apollo/client';

export const REGISTER_USER = gql`
  mutation RegisterUser($input: RegisterUserInput!) {
    registerUser(input: $input) {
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
    }
  }
`;

export const LOGIN = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user {
        id
        name
        email
        phone
        userType {
          id
          name
        }
      }
    }
  }
`;

export const CREATE_COMPANY = gql`
  mutation CreateCompany($input: CreateCompanyInput!) {
    createCompany(input: $input) {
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

export const CREATE_EXPERIENCE = gql`
  mutation CreateExperience($input: CreateExperienceInput!) {
    createExperience(input: $input) {
      id
      title
      shortDescription
      description
      price
      durationMinutes
      address
      city
      isActive
      company {
        id
        name
      }
      type {
        id
        name
      }
    }
  }
`;

export const CREATE_BOOKING = gql`
  mutation CreateBooking($input: CreateBookingInput!) {
    createBooking(input: $input) {
      id
      experienceId
      bookingDate
      peopleCount
      pricePerPerson
      totalAmount
      userNotes
      bookingStatusId
      createdAt
    }
  }
`;

export const RATE_EXPERIENCE = gql`
  mutation RateExperience($input: RateExperienceInput!) {
    rateExperience(input: $input) {
      id
      experienceId
      userId
      rating
      comment
      createdAt
    }
  }
`;

export const START_CONVERSATION = gql`
  mutation StartConversation($companyId: Int!) {
    startConversation(companyId: $companyId) {
      id
      userId
      companyId
      isClosed
      createdAt
    }
  }
`;

export const SEND_MESSAGE = gql`
  mutation SendMessage($input: SendMessageInput!) {
    sendMessage(input: $input) {
      id
      conversationId
      senderUserId
      messageText
      sentAt
      readAt
    }
  }
`;