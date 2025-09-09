import graphql from "babel-plugin-relay/macro";

export const CreateTaskMutation = graphql`
  mutation taskServiceCreateTaskMutation($title: String!, $description: String!) {
    createTask(title: $title, description: $description) {
      id
      title
      description
      status
    }
  }
`;
