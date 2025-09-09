/**
 * @generated SignedSource<<c5a0156be6862c0fe519b5b1af81a0a6>>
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
    "name": "taskServiceSubscription",
    "selections": (v0/*: any*/),
    "type": "Subscription",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": [],
    "kind": "Operation",
    "name": "taskServiceSubscription",
    "selections": (v0/*: any*/)
  },
  "params": {
    "cacheID": "402d298368433bebc9efb51103349b57",
    "id": null,
    "metadata": {},
    "name": "taskServiceSubscription",
    "operationKind": "subscription",
    "text": "subscription taskServiceSubscription {\n  onTaskUpdated {\n    task {\n      id\n      title\n      description\n      status\n    }\n    mutationType\n  }\n}\n"
  }
};
})();

node.hash = "6333ed3d405d609f0e522e9cdcc58594";

export default node;
