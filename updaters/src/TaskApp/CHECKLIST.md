### 📝 Task App Features (for React Practice)

#### 1. **Add a New Task**

- Fields: `title`, `description`, `status` (e.g. `"pending"`)
- Append a new task object to an array stored in state

#### 3. **Toggle Task Completion**

- Each task has a `completed: true/false` flag
- Toggling changes that specific task’s object in the array

#### 4. **Delete a Task**

- Remove a task from the array of tasks using its ID or index

#### 5. **Filter Tasks by Status**

- Show all, only completed, or only pending tasks
- Use a simple `useState` string value for the current filter, and filter the rendered list accordingly

#### 6. **Clear All Completed Tasks.**

- Remove all tasks with `completed: true` from the task array

#### 7. **Task Counter**

- Show the number of pending and completed tasks
- Derive from the `tasks` array in state

#### 8. **Move Tasks to arrange priority**

- Move tasks up or down the list

---

### 💡 Optional Stretch Goals (More Practice)

- Store tasks in `localStorage` (using `useEffect`)
- Drag and drop to reorder tasks (for array index updates)
- Add priority levels or due dates (deeper object manipulation)

---
