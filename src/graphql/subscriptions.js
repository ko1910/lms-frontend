/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const onCreateCourse = /* GraphQL */ `
  subscription OnCreateCourse(
    $filter: ModelSubscriptionCourseFilterInput
    $owner: String
  ) {
    onCreateCourse(filter: $filter, owner: $owner) {
      id
      title
      description
      thumbnailUrl
      modules {
        nextToken
        __typename
      }
      enrollments {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      owner
      __typename
    }
  }
`;
export const onUpdateCourse = /* GraphQL */ `
  subscription OnUpdateCourse(
    $filter: ModelSubscriptionCourseFilterInput
    $owner: String
  ) {
    onUpdateCourse(filter: $filter, owner: $owner) {
      id
      title
      description
      thumbnailUrl
      modules {
        nextToken
        __typename
      }
      enrollments {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      owner
      __typename
    }
  }
`;
export const onDeleteCourse = /* GraphQL */ `
  subscription OnDeleteCourse(
    $filter: ModelSubscriptionCourseFilterInput
    $owner: String
  ) {
    onDeleteCourse(filter: $filter, owner: $owner) {
      id
      title
      description
      thumbnailUrl
      modules {
        nextToken
        __typename
      }
      enrollments {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      owner
      __typename
    }
  }
`;
export const onCreateModule = /* GraphQL */ `
  subscription OnCreateModule(
    $filter: ModelSubscriptionModuleFilterInput
    $owner: String
  ) {
    onCreateModule(filter: $filter, owner: $owner) {
      id
      title
      course {
        id
        title
        description
        thumbnailUrl
        createdAt
        updatedAt
        owner
        __typename
      }
      courseID
      videoUrl
      contentText
      createdAt
      updatedAt
      owner
      __typename
    }
  }
`;
export const onUpdateModule = /* GraphQL */ `
  subscription OnUpdateModule(
    $filter: ModelSubscriptionModuleFilterInput
    $owner: String
  ) {
    onUpdateModule(filter: $filter, owner: $owner) {
      id
      title
      course {
        id
        title
        description
        thumbnailUrl
        createdAt
        updatedAt
        owner
        __typename
      }
      courseID
      videoUrl
      contentText
      createdAt
      updatedAt
      owner
      __typename
    }
  }
`;
export const onDeleteModule = /* GraphQL */ `
  subscription OnDeleteModule(
    $filter: ModelSubscriptionModuleFilterInput
    $owner: String
  ) {
    onDeleteModule(filter: $filter, owner: $owner) {
      id
      title
      course {
        id
        title
        description
        thumbnailUrl
        createdAt
        updatedAt
        owner
        __typename
      }
      courseID
      videoUrl
      contentText
      createdAt
      updatedAt
      owner
      __typename
    }
  }
`;
export const onCreateEnrollment = /* GraphQL */ `
  subscription OnCreateEnrollment(
    $filter: ModelSubscriptionEnrollmentFilterInput
    $owner: String
  ) {
    onCreateEnrollment(filter: $filter, owner: $owner) {
      id
      progress
      userID
      user {
        id
        username
        email
        createdAt
        updatedAt
        owner
        __typename
      }
      courseID
      course {
        id
        title
        description
        thumbnailUrl
        createdAt
        updatedAt
        owner
        __typename
      }
      createdAt
      updatedAt
      owner
      __typename
    }
  }
`;
export const onUpdateEnrollment = /* GraphQL */ `
  subscription OnUpdateEnrollment(
    $filter: ModelSubscriptionEnrollmentFilterInput
    $owner: String
  ) {
    onUpdateEnrollment(filter: $filter, owner: $owner) {
      id
      progress
      userID
      user {
        id
        username
        email
        createdAt
        updatedAt
        owner
        __typename
      }
      courseID
      course {
        id
        title
        description
        thumbnailUrl
        createdAt
        updatedAt
        owner
        __typename
      }
      createdAt
      updatedAt
      owner
      __typename
    }
  }
`;
export const onDeleteEnrollment = /* GraphQL */ `
  subscription OnDeleteEnrollment(
    $filter: ModelSubscriptionEnrollmentFilterInput
    $owner: String
  ) {
    onDeleteEnrollment(filter: $filter, owner: $owner) {
      id
      progress
      userID
      user {
        id
        username
        email
        createdAt
        updatedAt
        owner
        __typename
      }
      courseID
      course {
        id
        title
        description
        thumbnailUrl
        createdAt
        updatedAt
        owner
        __typename
      }
      createdAt
      updatedAt
      owner
      __typename
    }
  }
`;
export const onCreateUser = /* GraphQL */ `
  subscription OnCreateUser(
    $filter: ModelSubscriptionUserFilterInput
    $owner: String
  ) {
    onCreateUser(filter: $filter, owner: $owner) {
      id
      username
      email
      enrolledCourses {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      owner
      __typename
    }
  }
`;
export const onUpdateUser = /* GraphQL */ `
  subscription OnUpdateUser(
    $filter: ModelSubscriptionUserFilterInput
    $owner: String
  ) {
    onUpdateUser(filter: $filter, owner: $owner) {
      id
      username
      email
      enrolledCourses {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      owner
      __typename
    }
  }
`;
export const onDeleteUser = /* GraphQL */ `
  subscription OnDeleteUser(
    $filter: ModelSubscriptionUserFilterInput
    $owner: String
  ) {
    onDeleteUser(filter: $filter, owner: $owner) {
      id
      username
      email
      enrolledCourses {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      owner
      __typename
    }
  }
`;
