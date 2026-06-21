// Task Management Board Application
class TaskBoard {
    constructor() {
        this.tasks = [];
        this.draggedTask = null;
        this.taskModal = null;
        this.deleteModal = null;
        this.init();
    }

    init() {
        this.loadTasks();
        this.initializeModals();
        this.attachEventListeners();
        this.render();
    }

    initializeModals() {
        this.taskModal = new bootstrap.Modal(document.getElementById('taskModal'));
        this.deleteModal = new bootstrap.Modal(document.getElementById('deleteModal'));
    }

    attachEventListeners() {
        // Save task button
        document.getElementById('saveTaskBtn').addEventListener('click', () => this.saveTask());

        // Confirm delete button
        document.getElementById('confirmDeleteBtn').addEventListener('click', () => this.deleteTask());

        // Clear all button
        document.getElementById('clearAllBtn').addEventListener('click', () => this.clearAllTasks());

        // Search input
        document.getElementById('searchInput').addEventListener('input', () => this.render());

        // Filter priority
        document.getElementById('filterPriority').addEventListener('change', () => this.render());

        // Filter due date
        document.getElementById('filterDueDate').addEventListener('change', () => this.render());

        // Reset filters
        document.getElementById('resetFilters').addEventListener('click', () => this.resetFilters());

        // Modal reset on close
        document.getElementById('taskModal').addEventListener('hidden.bs.modal', () => this.resetTaskForm());

        // Drag and drop for columns
        this.setupDragAndDrop();
    }

    setupDragAndDrop() {
        const columns = document.querySelectorAll('.column-body');
        
        columns.forEach(column => {
            column.addEventListener('dragover', (e) => this.handleDragOver(e));
            column.addEventListener('dragleave', (e) => this.handleDragLeave(e));
            column.addEventListener('drop', (e) => this.handleDrop(e));
        });
    }

    handleDragOver(e) {
        e.preventDefault();
        e.currentTarget.classList.add('drag-over');
    }

    handleDragLeave(e) {
        e.currentTarget.classList.remove('drag-over');
    }

    handleDrop(e) {
        e.preventDefault();
        e.currentTarget.classList.remove('drag-over');
        
        const columnId = e.currentTarget.id;
        const newStatus = columnId.replace('-tasks', '');
        
        if (this.draggedTask) {
            this.updateTaskStatus(this.draggedTask, newStatus);
            this.draggedTask = null;
        }
    }

    handleDragStart(taskId) {
        this.draggedTask = taskId;
        event.target.classList.add('dragging');
    }

    handleDragEnd(event) {
        event.target.classList.remove('dragging');
    }

    loadTasks() {
        const stored = localStorage.getItem('taskBoardTasks');
        if (stored) {
            this.tasks = JSON.parse(stored);
        }
    }

    saveTasks() {
        localStorage.setItem('taskBoardTasks', JSON.stringify(this.tasks));
    }

    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    openTaskModal(taskId = null) {
        this.resetTaskForm();
        
        if (taskId) {
            const task = this.tasks.find(t => t.id === taskId);
            if (task) {
                document.getElementById('taskId').value = task.id;
                document.getElementById('taskTitle').value = task.title;
                document.getElementById('taskDescription').value = task.description || '';
                document.getElementById('taskPriority').value = task.priority;
                document.getElementById('taskDueDate').value = task.dueDate || '';
                document.getElementById('taskStatus').value = task.status;
                document.getElementById('taskModalTitle').textContent = 'Edit Task';
            }
        } else {
            document.getElementById('taskModalTitle').textContent = 'New Task';
        }
        
        this.taskModal.show();
    }

    openDeleteModal(taskId) {
        document.getElementById('deleteTaskId').value = taskId;
        this.deleteModal.show();
    }

    resetTaskForm() {
        document.getElementById('taskForm').reset();
        document.getElementById('taskId').value = '';
        document.getElementById('taskPriority').value = 'medium';
        document.getElementById('taskStatus').value = 'todo';
    }

    saveTask() {
        const taskId = document.getElementById('taskId').value;
        const title = document.getElementById('taskTitle').value.trim();
        const description = document.getElementById('taskDescription').value.trim();
        const priority = document.getElementById('taskPriority').value;
        const dueDate = document.getElementById('taskDueDate').value;
        const status = document.getElementById('taskStatus').value;

        if (!title) {
            alert('Please enter a task title');
            return;
        }

        if (taskId) {
            // Edit existing task
            const taskIndex = this.tasks.findIndex(t => t.id === taskId);
            if (taskIndex !== -1) {
                this.tasks[taskIndex] = {
                    ...this.tasks[taskIndex],
                    title,
                    description,
                    priority,
                    dueDate,
                    status,
                    updatedAt: new Date().toISOString()
                };
            }
        } else {
            // Create new task
            const newTask = {
                id: this.generateId(),
                title,
                description,
                priority,
                dueDate,
                status,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            this.tasks.push(newTask);
        }

        this.saveTasks();
        this.render();
        this.taskModal.hide();
    }

    deleteTask() {
        const taskId = document.getElementById('deleteTaskId').value;
        this.tasks = this.tasks.filter(t => t.id !== taskId);
        this.saveTasks();
        this.render();
        this.deleteModal.hide();
    }

    updateTaskStatus(taskId, newStatus) {
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            task.status = newStatus;
            task.updatedAt = new Date().toISOString();
            this.saveTasks();
            this.render();
        }
    }

    clearAllTasks() {
        if (confirm('Are you sure you want to delete all tasks? This action cannot be undone.')) {
            this.tasks = [];
            this.saveTasks();
            this.render();
        }
    }

    resetFilters() {
        document.getElementById('searchInput').value = '';
        document.getElementById('filterPriority').value = 'all';
        document.getElementById('filterDueDate').value = 'all';
        this.render();
    }

    getFilteredTasks() {
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();
        const priorityFilter = document.getElementById('filterPriority').value;
        const dueDateFilter = document.getElementById('filterDueDate').value;

        return this.tasks.filter(task => {
            // Search filter
            const matchesSearch = task.title.toLowerCase().includes(searchTerm) ||
                                 (task.description && task.description.toLowerCase().includes(searchTerm));

            // Priority filter
            const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;

            // Due date filter
            let matchesDueDate = true;
            if (dueDateFilter !== 'all' && task.dueDate) {
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                const taskDueDate = new Date(task.dueDate);
                taskDueDate.setHours(0, 0, 0, 0);
                
                const weekFromNow = new Date(today);
                weekFromNow.setDate(weekFromNow.getDate() + 7);

                switch (dueDateFilter) {
                    case 'overdue':
                        matchesDueDate = taskDueDate < today;
                        break;
                    case 'today':
                        matchesDueDate = taskDueDate.getTime() === today.getTime();
                        break;
                    case 'week':
                        matchesDueDate = taskDueDate >= today && taskDueDate <= weekFromNow;
                        break;
                }
            } else if (dueDateFilter !== 'all' && !task.dueDate) {
                matchesDueDate = false;
            }

            return matchesSearch && matchesPriority && matchesDueDate;
        });
    }

    getDueDateStatus(dueDate) {
        if (!dueDate) return null;
        
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const taskDueDate = new Date(dueDate);
        taskDueDate.setHours(0, 0, 0, 0);
        
        if (taskDueDate < today) return 'overdue';
        if (taskDueDate.getTime() === today.getTime()) return 'today';
        return null;
    }

    formatDueDate(dueDate) {
        if (!dueDate) return '';
        const date = new Date(dueDate);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }

    render() {
        const filteredTasks = this.getFilteredTasks();
        const columns = {
            todo: filteredTasks.filter(t => t.status === 'todo'),
            inprogress: filteredTasks.filter(t => t.status === 'inprogress'),
            completed: filteredTasks.filter(t => t.status === 'completed')
        };

        // Render each column
        this.renderColumn('todo', columns.todo);
        this.renderColumn('inprogress', columns.inprogress);
        this.renderColumn('completed', columns.completed);

        // Update task counts
        document.querySelector('#todo .task-count').textContent = columns.todo.length;
        document.querySelector('#inprogress .task-count').textContent = columns.inprogress.length;
        document.querySelector('#completed .task-count').textContent = columns.completed.length;
    }

    renderColumn(columnId, tasks) {
        const container = document.getElementById(`${columnId}-tasks`);
        
        if (tasks.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="bi bi-inbox"></i>
                    <p>No tasks</p>
                </div>
            `;
            return;
        }

        container.innerHTML = tasks.map(task => this.createTaskCard(task)).join('');

        // Attach event listeners to task cards
        container.querySelectorAll('.task-card').forEach(card => {
            const taskId = card.dataset.taskId;
            
            card.addEventListener('dragstart', () => this.handleDragStart(taskId));
            card.addEventListener('dragend', (e) => this.handleDragEnd(e));
            
            card.querySelector('.edit-btn').addEventListener('click', () => this.openTaskModal(taskId));
            card.querySelector('.delete-btn').addEventListener('click', () => this.openDeleteModal(taskId));
        });
    }

    createTaskCard(task) {
        const dueDateStatus = this.getDueDateStatus(task.dueDate);
        const dueDateClass = dueDateStatus ? dueDateStatus : '';
        const formattedDueDate = this.formatDueDate(task.dueDate);

        return `
            <div class="task-card priority-${task.priority}" draggable="true" data-task-id="${task.id}">
                <div class="task-header">
                    <h6 class="task-title">${this.escapeHtml(task.title)}</h6>
                    <div class="task-actions">
                        <button class="btn btn-sm btn-outline-primary edit-btn">
                            <i class="bi bi-pencil"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger delete-btn">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </div>
                ${task.description ? `<p class="task-description">${this.escapeHtml(task.description)}</p>` : ''}
                <div class="task-meta">
                    <span class="priority-badge ${task.priority}">${task.priority}</span>
                    ${task.dueDate ? `
                        <span class="due-date ${dueDateClass}">
                            <i class="bi bi-calendar"></i>
                            ${formattedDueDate}
                        </span>
                    ` : ''}
                </div>
            </div>
        `;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TaskBoard();
});
