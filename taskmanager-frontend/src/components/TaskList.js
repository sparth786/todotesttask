import React from "react";
import { View, Flex, Checkbox, Text, Button, DialogTrigger, ButtonGroup } from "@adobe/react-spectrum";
import DeleteDialog from "./DeleteDialog";

export default function TaskList({
  tasks,
  handleToggleStatus,
  setTaskToDelete,
  isDialogOpen,
  setIsDialogOpen,
  taskToDelete,
  handleDeleteTask,
}) {
  return (
    <View UNSAFE_style={{ padding: "16px", display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
      {tasks.map((task) => (
        <Flex
          key={task.id}
          direction="row"
          alignItems="center"
          gap="size-150"
          marginBottom="size-150"
          backgroundColor="#1a1a1a"
          borderRadius="medium"
          padding="size-150"
          UNSAFE_style={{ padding: '16px', borderRadius: "8px", boxShadow: "0px 3px 8px rgba(0,0,0,0.5)" }}
        >
          <Checkbox
            isSelected={task.status === "Completed"}
            onChange={() => handleToggleStatus(task)}
            flex="1"
            size="large"
            UNSAFE_className="custom-checkbox"
     
          >
            <Text
              UNSAFE_style={{
                color: task.status === "Completed" ? "#0fafff" : "#333",
                textDecoration: task.status === "Completed" ? "line-through" : "none",
                fontSize: "16px",
              }}
            >
              {task.title} - {task.description}
            </Text>
          </Checkbox>

          <DialogTrigger
            type="modal"
        
            isOpen={isDialogOpen && taskToDelete?.id === task.id}
            onOpenChange={(open) => {
              if (!open) setTaskToDelete(null);
              setIsDialogOpen(open);
            }}
          >
            <Button
              variant="negative"
              minWidth="size-120"
              onPress={() => {
                setTaskToDelete(task);
                setIsDialogOpen(true);
              }}
            >
              Delete
            </Button>

            <DeleteDialog
            UNSAFE_className="custom-delete-dialog"
                UNSAFE_style={{backgroundColor: "#ff4d4d", borderRadius: "6px"}}
              task={taskToDelete}
              isOpen={isDialogOpen && taskToDelete?.id === task.id}
              setIsOpen={setIsDialogOpen}
              handleDeleteTask={handleDeleteTask}

            />
          </DialogTrigger>
        </Flex>
      ))}
    </View>
  );
}
