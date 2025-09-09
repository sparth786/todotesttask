import graphql from "babel-plugin-relay/macro";
import { requestSubscription } from "react-relay";
import environment from "../RelayEnvironment";

const TaskSubscription = graphql`
  subscription TaskSubscription {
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

export function subscribeToTasks() {
  return requestSubscription(environment, {
    subscription: TaskSubscription,
    variables: {},
    onNext: (response) => {
      const { task, mutationType } = response.onTaskUpdated;
      console.log("Task update received:", task, mutationType);

      // Option 1: Update Relay store here (advanced)
      // Option 2: Use React state in your component to refresh the UI
    },
    onError: (err) => console.error("Subscription error:", err),
  });
}
