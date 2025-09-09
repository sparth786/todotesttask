import graphql from "babel-plugin-relay/macro";

export const GetAllTasksQuery = graphql`
  query taskServiceGetAllTasksQuery {
    allTasks {
      id
      title
      description
      status
    }
  }
`;
