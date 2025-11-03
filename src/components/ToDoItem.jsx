import { useState } from 'react';
import React from 'react';
import './ToDoItem.css';

function ToDoItem({ task, completed, id, onToggle, onDelete, onEdit}) {

    const [isEditing, setIsEditing] = useState(false);
    const [newTitle, setNewTitle] = useState(task);

    const handleEdit = () => {
        setIsEditing(true);
    }

    const handleCancel = () => {
        setIsEditing(false);
        setNewTitle(task);
    }

    const handleSave = () => {
        if (newTitle.trim() && newTitle !== task) {
            onEdit(id, newTitle);
        }
        setIsEditing(false);
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSave();
        } else if (e.key === 'Escape') {
            handleCancel();
        }
    }

    return (
        <li className={`todo-item ${completed ? 'completed' : ''}`}>
            <input
                type="checkbox"
                checked={completed}
                onChange={onToggle}
                disabled={isEditing}
            />

            {isEditing ? (
                <input
                    type="text"
                    className="edit-input"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    onKeyDown={handleKeyDown}
                    autoFocus
                />
            ) : (
                <span className='text'>{task}</span>
            )}
            <div className="item-buttons">
                {isEditing ? (
                    <>
                        <button className="save-btn" onClick={handleSave}>
                            Save
                        </button>
                        <button className="cancel-btn" onClick={handleCancel}>
                            Cancel
                        </button>
                    </>
                ) : (
                    <>
                        <button className="edit-btn" onClick={handleEdit}>
                            Edit
                        </button>
                        <button className="delete-btn" onClick={onDelete}>
                            Delete
                        </button>
                    </>
                )}
            </div>
        </li>
    );
}

export default React.memo(ToDoItem);