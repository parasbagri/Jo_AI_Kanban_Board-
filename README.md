# Task Board Project


# README

## Why I structured the code into render/storage/dragdrop modules

🧹 **Clarity and Cleanliness**  
If all the code is written in one file, it becomes messy and hard to understand.  
By splitting into modules, each file has a specific role:  
- `render.js` → handles the UI rendering  
- `storage.js` → manages saving and loading data  
- `dragdrop.js` → manages drag-and-drop logic  

🔄 **Reusability**  
Modules can be reused in other projects without copying the whole code.  

🛠️ **Maintainability**  
If there is a bug or update, we only need to edit the related module.  
This makes debugging and updating much easier.  

📈 **Scalability**  
As the project grows, modular code can be expanded more easily.



## How to Ensure Only Changed DOM Elements Are Updated (Not Full Re-renders)

### The Problem
When you update data in your application, you don't want to rebuild the entire webpage from scratch. This would be slow and cause flickering. Instead, you want to update only the parts that actually changed.

### The Solution: Selective DOM Updates

**1. Track What Changed**
- Keep track of your data state (like tasks, their status, etc.)
- Compare the old state with the new state to see what's different
- Only update the parts of the webpage that need to change

**2. Use Specific Element Selection**
Instead of clearing everything and rebuilding:
```javascript
// ❌ BAD: Full re-render
document.getElementById('todo').innerHTML = ''; // Clear everything
// Then rebuild all tasks

// ✅ GOOD: Update only what changed
const specificTask = document.querySelector(`[data-id="${taskId}"]`);
specificTask.querySelector('.task-title').textContent = newTitle;
```

**3. Update Only Changed Properties**
- If only a task title changed → update only the title element
- If only task status changed → move only that task to the new column
- If a new task was added → add only the new task element

**4. Use Data Attributes for Easy Finding**
```javascript
// Each task has a unique ID
<div class="task" data-id="123">
  <span class="task-title">Task Name</span>
</div>

// Find and update specific task
const taskElement = document.querySelector(`[data-id="123"]`);
taskElement.querySelector('.task-title').textContent = 'New Name';
```

**5. Batch Updates When Possible**
- Collect all changes first
- Apply them all at once to avoid multiple screen redraws
- This makes the updates smoother and faster

### Benefits of This Approach
- **Faster Performance**: Only updates what needs updating
- **Smoother User Experience**: No flickering or jumping
- **Better Memory Usage**: Doesn't create unnecessary new elements
- **Maintains User Focus**: Input fields and selections stay intact

### Example in Practice
When a user drags a task from "To Do" to "In Progress":
1. Find the specific task element using its ID
2. Remove it from the "To Do" column
3. Add it to the "In Progress" column
4. Update the task count numbers
5. Don't touch any other tasks or elements

This way, only 3-4 elements change instead of rebuilding the entire page.

##  additional  Features Explained

### Task Management System
- **Column Selection**: Users can choose which column to add tasks to using a dropdown (To Do, In Progress, Done)
- **Task Counting**: Each column shows the number of tasks it contains, updating automatically when tasks are moved or added
- **Drag and Drop**: Tasks can be dragged between columns to change their status
- **Priority Levels**: Tasks have different priority levels (High 🔴, Medium 🟡, Low 🟢)

