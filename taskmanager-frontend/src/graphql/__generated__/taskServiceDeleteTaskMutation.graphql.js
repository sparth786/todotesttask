/**
 * @generated SignedSource<<6b8fe049869e3da9f65f53d6c425a4cf>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* eslint-disable */

'use strict';

var node = (function(){
var v0 = [
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "id"
  }
],
v1 = [
  {
    "alias": null,
    "args": [
      {
        "kind": "Variable",
        "name": "id",
        "variableName": "id"
      }
    ],
    "concreteType": "TaskItem",
    "kind": "LinkedField",
    "name": "deleteTask",
    "plural": false,
    "selections": [
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "id",
        "storageKey": null
      }
    ],
    "storageKey": null
  }
];
return {
  "fragment": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "taskServiceDeleteTaskMutation",
    "selections": (v1/*: any*/),
    "type": "Mutation",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "taskServiceDeleteTaskMutation",
    "selections": (v1/*: any*/)
  },
  "params": {
    "cacheID": "f980050cd68f842270f39c91a1c0f7e9",
    "id": null,
    "metadata": {},
    "name": "taskServiceDeleteTaskMutation",
    "operationKind": "mutation",
    "text": "mutation taskServiceDeleteTaskMutation(\n  $id: Int!\n) {\n  deleteTask(id: $id) {\n    id\n  }\n}\n"
  }
};
})();

node.hash = "3ce121197053edbfa7b52de3e6d3744a";

export default node;
