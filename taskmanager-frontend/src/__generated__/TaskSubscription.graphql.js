/**
 * @generated SignedSource<<5a9c342136f98917ccaa23db7c8b760a>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* eslint-disable */

'use strict';

var node = (function(){
var v0 = [
  {
    "alias": null,
    "args": null,
    "concreteType": "TaskEvent",
    "kind": "LinkedField",
    "name": "onTaskUpdated",
    "plural": false,
    "selections": [
      {
        "alias": null,
        "args": null,
        "concreteType": "TaskItem",
        "kind": "LinkedField",
        "name": "task",
        "plural": false,
        "selections": [
          {
            "alias": null,
            "args": null,
            "kind": "ScalarField",
            "name": "id",
            "storageKey": null
          },
          {
            "alias": null,
            "args": null,
            "kind": "ScalarField",
            "name": "title",
            "storageKey": null
          },
          {
            "alias": null,
            "args": null,
            "kind": "ScalarField",
            "name": "description",
            "storageKey": null
          },
          {
            "alias": null,
            "args": null,
            "kind": "ScalarField",
            "name": "status",
            "storageKey": null
          }
        ],
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "mutationType",
        "storageKey": null
      }
    ],
    "storageKey": null
  }
];
return {
  "fragment": {
    "argumentDefinitions": [],
    "kind": "Fragment",
    "metadata": null,
    "name": "TaskSubscription",
    "selections": (v0/*: any*/),
    "type": "Subscription",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": [],
    "kind": "Operation",
    "name": "TaskSubscription",
    "selections": (v0/*: any*/)
  },
  "params": {
    "cacheID": "0ebaf6e796913ab4b825337fd7d444f3",
    "id": null,
    "metadata": {},
    "name": "TaskSubscription",
    "operationKind": "subscription",
    "text": "subscription TaskSubscription {\n  onTaskUpdated {\n    task {\n      id\n      title\n      description\n      status\n    }\n    mutationType\n  }\n}\n"
  }
};
})();

node.hash = "46e8a1b807646ccc2cef86046c584630";

export default node;
