# Smart Task Management Board

A modern, drag-and-drop task management board inspired by Trello. Built with vanilla JavaScript, HTML5, CSS3, and Bootstrap 5.

![Task Board](https://img.shields.io/badge/Status-Ready-success)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-purple)

## Features

- **Three-column layout**: To Do, In Progress, and Completed
- **Drag & Drop**: Seamlessly move tasks between columns using HTML5 Drag and Drop API
- **Task Management**: Create, edit, and delete tasks with ease
- **Priority Levels**: Set task priority as High, Medium, or Low with color-coded badges
- **Due Dates**: Add due dates with visual indicators for overdue and today's tasks
- **Search & Filter**: Find tasks quickly by title/description or filter by priority and due date
- **Local Storage**: All tasks persist in browser's local storage - no data loss on refresh
- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Modern UI**: Beautiful gradient design with smooth animations and transitions

## Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Custom styling with CSS Grid and Flexbox
- **JavaScript (ES6+)**: Classes, arrow functions, template literals, modern DOM manipulation
- **Bootstrap 5.3**: UI components and responsive grid system
- **Bootstrap Icons**: Icon library for intuitive UI elements
- **HTML5 Drag and Drop API**: Native drag-and-drop functionality
- **Local Storage API**: Browser-based data persistence

## Project Structure

```
STMB/
├── index.html          # Main HTML structure
├── styles.css          # Custom CSS styling
├── app.js              # JavaScript application logic
└── README.md           # Project documentation
```

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools or dependencies required

### Installation

1. Clone or download the project files
2. Open `index.html` in your web browser
3. Start managing your tasks!

### Usage

#### Creating Tasks

1. Click the "New Task" button in the header
2. Fill in the task details:
   - **Title** (required): Task name
   - **Description**: Additional details about the task
   - **Priority**: Low, Medium, or High
   - **Due Date**: Optional deadline
   - **Status**: Initial column placement
3. Click "Save Task"

#### Managing Tasks

- **Edit**: Click the pencil icon on any task card to modify it
- **Delete**: Click the trash icon to remove a task (confirmation required)
- **Move**: Drag and drop tasks between columns

#### Searching and Filtering

- **Search**: Type in the search box to filter tasks by title or description
- **Priority Filter**: Select a priority level to show only those tasks
- **Due Date Filter**: Filter by overdue, due today, or due this week
- **Reset**: Click the reset button to clear all filters

#### Clear All Tasks

Click the "Clear All" button to delete all tasks at once (confirmation required).

## Code Architecture

### ES6 Class Structure

The application uses a `TaskBoard` class that encapsulates all functionality:

```javascript
class TaskBoard {
    constructor()           // Initialize the application
    init()                  // Load tasks and set up event listeners
    loadTasks()             // Load tasks from local storage
    saveTasks()             // Save tasks to local storage
    render()                // Render all tasks to the DOM
    // ... additional methods
}
```

### Key Methods

- `setupDragAndDrop()`: Configures HTML5 drag-and-drop event listeners
- `openTaskModal()`: Opens the task creation/editing modal
- `saveTask()`: Creates or updates a task
- `deleteTask()`: Removes a task from the board
- `updateTaskStatus()`: Changes a task's column via drag-and-drop
- `getFilteredTasks()`: Applies search and filter criteria
- `renderColumn()`: Renders tasks for a specific column

### Data Structure

Each task is stored as an object:

```javascript
{
    id: "unique-id",
    title: "Task title",
    description: "Task description",
    priority: "high|medium|low",
    dueDate: "YYYY-MM-DD",
    status: "todo|inprogress|completed",
    createdAt: "ISO timestamp",
    updatedAt: "ISO timestamp"
}
```

## Browser Compatibility

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Opera: Full support

## Skills Demonstrated

- **DOM Manipulation**: Dynamic creation and modification of HTML elements
- **Drag & Drop API**: Implementation of native HTML5 drag-and-drop
- **Local Storage**: Browser-based data persistence
- **ES6 Classes**: Object-oriented programming with modern JavaScript
- **Bootstrap Components**: Integration of Bootstrap UI framework
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox
- **Event Handling**: Comprehensive event listener management
- **Form Validation**: Client-side form validation
- **State Management**: Centralized application state handling

## Customization

### Styling

Modify `styles.css` to customize:
- Color scheme (gradient background, priority colors)
- Card styling and animations
- Column layout and spacing
- Modal appearance

### Functionality

Extend `app.js` to add:
- Additional task properties (tags, assignees, etc.)
- New filter options
- Export/import functionality
- Task templates
- Keyboard shortcuts

## Future Enhancements

- [ ] Task labels/tags
- [ ] Task assignment to users
- [ ] Subtasks/checklists
- [ ] Task comments
- [ ] File attachments
- [ ] Dark mode toggle
- [ ] Export to CSV/JSON
- [ ] Keyboard shortcuts
- [ ] Undo/redo functionality
- [ ] Task templates

## License

This project is open source and available for educational purposes.

## Author

Created as a Day 1 project demonstrating modern web development skills.

---

**Happy Task Management! 📋✨**
