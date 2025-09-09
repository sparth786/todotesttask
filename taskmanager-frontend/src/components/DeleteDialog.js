import React from "react";
import { Dialog, Heading, Content, ButtonGroup, Button } from "@adobe/react-spectrum";

export default function DeleteDialog({ task, setIsOpen, handleDeleteTask }) {
  return (
    <Dialog unsAFE_className="custom-delete-dialog"  UNSAFE_style={{backgroundColor: "#f5f5f5", color: '#333', borderRadius: "6px", padding: 0,}}>
      <Heading UNSAFE_style={{color: '#333', fontSize: '24px'}}>Confirm Delete</Heading>
      <Content  UNSAFE_style={{color: '#333', fontSize: '16px', padding: '16px 6px'}}>
        Are you sure you want to delete the task "{task?.title}"?
      </Content>

      
      <ButtonGroup UNSAFE_style={{ paddingBlockStart: "0"}}>
        <Button variant="default" onPress={() => setIsOpen(false)}>
          Cancel
        </Button>
        <Button
          variant="negative"
          treatment="fill"
          onPress={() => {
            handleDeleteTask(task.id);
            setIsOpen(false);
          }}
        >
          Delete
        </Button>
      </ButtonGroup>
    </Dialog>
  );
}
