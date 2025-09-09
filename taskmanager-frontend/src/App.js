import React, { useState, useEffect } from "react";
import { RelayEnvironmentProvider, useLazyLoadQuery, useMutation, requestSubscription } from "react-relay/hooks";
import environment from "./RelayEnvironment";
import { Provider, defaultTheme, View, Heading } from "@adobe/react-spectrum";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import {
  GetAllTasksQuery,
  CreateTaskMutation,
  UpdateTaskStatusMutation,
  DeleteTaskMutation,
  TaskSubscription
} from "./services/taskService";


function Tasks() {
  const data = useLazyLoadQuery(GetAllTasksQuery, {});
  const [commitCreateTask] = useMutation(CreateTaskMutation);
  const [commitUpdateTaskStatus] = useMutation(UpdateTaskStatusMutation);
  const [commitDeleteTask] = useMutation(DeleteTaskMutation);

  const [tasks, setTasks] = useState(data.allTasks || []);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [taskToDelete, setTaskToDelete] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    const subscription = requestSubscription(environment, {
      subscription: TaskSubscription,
      variables: {},
      onNext: (response) => {
        const { task, mutationType } = response.onTaskUpdated;
        setTasks((prev) => {
          switch (mutationType) {
            case "CREATED":
              if (prev.some((t) => t.id === task.id)) return prev;
              return [...prev, { ...task, status: task.status || "Pending" }];
            case "UPDATED":
              return prev.map((t) => (t.id === task.id ? task : t));
            case "DELETED":
              return prev.filter((t) => t.id !== task.id);
            default:
              return prev;
          }
        });
      },
    });
    return () => subscription.dispose();
  }, []);

  const handleCreateTask = () => {
    if (!title.trim()) return;
    commitCreateTask({
      variables: { title, description },
      onCompleted: () => {
        setTitle("");
        setDescription("");
      },
      onError: (err) => console.error("Create failed:", err),
    });
  };

  const handleToggleStatus = (task) => {
    const newStatus = task.status === "Pending" ? "Completed" : "Pending";
    commitUpdateTaskStatus({
      variables: { id: parseInt(task.id), status: newStatus },
    });
  };

  const handleDeleteTask = (taskId) => {
    commitDeleteTask({
      variables: { id: parseInt(taskId) },
      onCompleted: () => {
        setTaskToDelete(null);
      },
      onError: (err) => console.error("Delete failed:", err),
    });
  };

  return (
    <View minHeight="100vh" UNSAFE_style={{ background: "#f5f5f5" }}>
      <Heading level={1} margin="0"  UNSAFE_style={{ color: "#fff", background: "#333", padding: "16px", textAlign: "center" }}>
        Task Manager
      </Heading>
      <TaskForm
        title={title}
        setTitle={setTitle}
        description={description}
        setDescription={setDescription}
        handleCreateTask={handleCreateTask}
      />
      <TaskList
        tasks={tasks}
        handleToggleStatus={handleToggleStatus}
        setTaskToDelete={setTaskToDelete}
        isDialogOpen={isDialogOpen}
        setIsDialogOpen={setIsDialogOpen}
        taskToDelete={taskToDelete}
        handleDeleteTask={handleDeleteTask}
      />
    </View>
  );
}

export default function App() {
  return (
    <Provider theme={defaultTheme} colorScheme="dark">
      <RelayEnvironmentProvider environment={environment}>
        <Tasks />
      </RelayEnvironmentProvider>
    </Provider>
  );
}
