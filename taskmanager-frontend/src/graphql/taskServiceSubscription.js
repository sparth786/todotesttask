import graphql from "babel-plugin-relay/macro";

export const TaskSubscription = graphql`
  subscription taskServiceSubscription {
    onTaskUpdated {
      task {
        id
        title
        description
        status
      }
      mutationType
    }
  }
`;
