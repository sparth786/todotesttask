import { GetAllTasksQuery } from "../graphql/taskServiceGetAllTasks.js";
import { CreateTaskMutation } from "../graphql/taskServiceCreateTask.js";
import { UpdateTaskStatusMutation } from "../graphql/taskServiceUpdateTaskStatus.js";
import { DeleteTaskMutation } from "../graphql/taskServiceDeleteTask.js";
import { TaskSubscription } from "../graphql/taskServiceSubscription.js";

export {
  GetAllTasksQuery,
  CreateTaskMutation,
  UpdateTaskStatusMutation,
  DeleteTaskMutation,
  TaskSubscription
};
