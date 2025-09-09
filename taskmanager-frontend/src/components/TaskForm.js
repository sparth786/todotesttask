import React from "react";
import { Flex, TextField, Button, View } from "@adobe/react-spectrum";

export default function TaskForm({ title, setTitle, description, setDescription, handleCreateTask }) {
  return (
    <Flex
      direction="row"
      gap="size-200"
      marginBottom="size-300"
      alignItems="end"
      UNSAFE_style={{ padding: "16px", background: "transparent" }}
    >
    <View >
        <View UNSAFE_style={{ color: "#333",  fontWeight: "bold", marginBottom: "4px" }}>
            Title
        </View>
        <TextField
        UNSAFE_className="custom-textfield"
            value={title}
            onChange={setTitle}
            flex="1"
            UNSAFE_style={{    color: "#333", borderRadius: "6px" }}
        />
        </View>
        <View >
        <View UNSAFE_style={{ color: "#333",  fontWeight: "bold", marginBottom: "4px" }}>
            Description
        </View>
        <TextField
        UNSAFE_className="custom-textfield"
        value={description}
        onChange={setDescription}
            flex="1"
            UNSAFE_style={{    color: "#333", borderRadius: "6px" }}
        />
        </View>
      
      <Button variant="accent" onPress={handleCreateTask} minWidth="size-240">
        Add Task
      </Button>
    </Flex>
  );
}
