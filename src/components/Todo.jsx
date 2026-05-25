import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, deleteTodo, updateTodo } from "../features/todoSlice";

const Todo = () => {
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);

  const dispatch = useDispatch();
  const todos = useSelector((state) => state.todo.todos);


  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleAdd = () => {
    if (!text.trim()) return;

    if (editId) {
      dispatch(updateTodo({ id: editId, text }));
      setEditId(null);
    } else {
      dispatch(addTodo(text));
    }

    setText("");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-4">Todo App</h1>

   
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter task..."
            className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            onClick={handleAdd}
            className={`px-4 py-2 rounded-lg text-white ${
              editId ? "bg-yellow-500" : "bg-blue-500"
            }`}
          >
            {editId ? "Update" : "Add"}
          </button>
        </div>

        <ul className="space-y-2">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between bg-gray-50 p-3 rounded-lg shadow-sm"
            >
           
              <span className="text-gray-800">{todo.text}</span>

            
              <div className="flex gap-2">
                <button
                  onClick={() => dispatch(deleteTodo(todo.id))}
                  className="bg-red-500 text-white px-2 py-1 rounded-lg"
                >
                  Delete
                </button>

                <button
                  onClick={() => {
                    setText(todo.text);
                    setEditId(todo.id);
                  }}
                  className="bg-blue-500 text-white px-2 py-1 rounded-lg"
                >
                  Edit
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Todo;
