import graphql from "babel-plugin-relay/macro";

export const DeleteTaskMutation = graphql`
  mutation taskServiceDeleteTaskMutation($id: Int!) {
    deleteTask(id: $id) {
      id
    }
  }
`;
