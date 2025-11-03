import React from 'react'
import './App.css'
import ToDoList from './components/ToDoList';

function App() {
  return (
    <div className='app'>
      <h1 className='title'>My ToDo App</h1>
      <ToDoList />
    </div>
  );
}

export default App;
