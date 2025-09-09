/**
 * @generated SignedSource<<e81dd3386d087471c33dcb3dc81d5581>>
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
    "concreteType": "TaskItem",
    "kind": "LinkedField",
    "name": "allTasks",
    "plural": true,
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
  }
];
return {
  "fragment": {
    "argumentDefinitions": [],
    "kind": "Fragment",
    "metadata": null,
    "name": "taskServiceGetAllTasksQuery",
    "selections": (v0/*: any*/),
    "type": "Query",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": [],
    "kind": "Operation",
    "name": "taskServiceGetAllTasksQuery",
    "selections": (v0/*: any*/)
  },
  "params": {
    "cacheID": "f87f1bb962eab07cac2b6e833c5209a8",
    "id": null,
    "metadata": {},
    "name": "taskServiceGetAllTasksQuery",
    "operationKind": "query",
    "text": "query taskServiceGetAllTasksQuery {\n  allTasks {\n    id\n    title\n    description\n    status\n  }\n}\n"
  }
};
})();

node.hash = "862402cab31afba706ec0487a434cd33";

export default node;
