import { Environment, Network, RecordSource, Store, Observable } from "relay-runtime";
import { SubscriptionClient } from "subscriptions-transport-ws";

// WebSocket client for subscriptions
const subscriptionClient = new SubscriptionClient("ws://localhost:8080/graphql", {
  reconnect: true,
});

// Function to fetch normal queries/mutations
function fetchQuery(operation, variables) {
  return fetch("http://localhost:8080/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: operation.text, variables }),
  }).then(res => res.json());
}

// Function to handle subscriptions
function setupSubscription(config) {
  return Observable.create(sink => {
    const sub = subscriptionClient.request({
      query: config.text,
      variables: config.variables,
    }).subscribe({
      next: sink.next.bind(sink),
      error: sink.error.bind(sink),
      complete: sink.complete.bind(sink),
    });
    return () => sub.unsubscribe();
  });
}

const environment = new Environment({
  network: Network.create(fetchQuery, setupSubscription),
  store: new Store(new RecordSource()),
});

export default environment;
