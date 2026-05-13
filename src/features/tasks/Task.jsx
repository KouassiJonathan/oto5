import { useState } from "react";
import { useDispatch } from "react-redux";

import {
  deleteTask,
  toggleTask,
  editTask,
} from "./taskSlice";

function Task({ task }) {
  const dispatch = useDispatch();

  const [editMode, setEditMode] = useState(false);

  const [newText, setNewText] = useState(
    task.description
  );

  const handleEdit = () => {
    dispatch(
      editTask({
        id: task.id,
        description: newText,
      })
    );

    setEditMode(false);
  };

  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "10px",
        marginBottom: "10px",
      }}
    >
      {editMode ? (
        <>
          <input
            type="text"
            value={newText}
            onChange={(e) =>
              setNewText(e.target.value)
            }
          />

          <button onClick={handleEdit}>
            Sauvegarder
          </button>
        </>
      ) : (
        <>
          <h3
            style={{
              textDecoration: task.isDone
                ? "line-through"
                : "none",
            }}
          >
            {task.description}
          </h3>

          <button
            onClick={() =>
              dispatch(toggleTask(task.id))
            }
          >
            {task.isDone
              ? "Annuler"
              : "Terminer"}
          </button>

          <button
            onClick={() => setEditMode(true)}
          >
            Modifier
          </button>

          <button
            onClick={() =>
              dispatch(deleteTask(task.id))
            }
          >
            Supprimer
          </button>
        </>
      )}
    </div>
  );
}

export default Task;