const initialState = {
  tasks: [],
};

const todoReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_TASK": {
      const trimmed = action.payload.trim();
      if (!trimmed) return state;

      const newTask = {
        id: Date.now(),
        text: trimmed,
      };

      return {
        ...state,
        tasks: [...state.tasks, newTask],
      };
    }

    case "DELETE_TASK": {
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };
    }

    default:
      return state;
  }
};

export default todoReducer;
