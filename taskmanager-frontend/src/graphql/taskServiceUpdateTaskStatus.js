import graphql from "babel-plugin-relay/macro";

export const UpdateTaskStatusMutation = graphql`
  mutation taskServiceUpdateTaskStatusMutation($id: Int!, $status: String!) {
    updateTaskStatus(id: $id, status: $status) {
      id
      status
    }
  }
`;
