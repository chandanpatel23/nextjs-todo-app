'use client'

import { useEffect, useMemo, useState } from 'react'

const starter = [
  { id: 1, text: 'Plan the day', done: true },
  { id: 2, text: 'Finish the important task', done: false },
  { id: 3, text: 'Take a short break', done: false },
]

export default function Home() {
  const [todos, setTodos] = useState(starter)
  const [text, setText] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const saved = localStorage.getItem('todos')
    if (saved) setTodos(JSON.parse(saved))
  }, [])

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const remaining = todos.filter(t => !t.done).length
  const visible = useMemo(() => todos.filter(t => filter === 'all' ? true : filter === 'active' ? !t.done : t.done), [todos, filter])

  function addTodo(e) {
    e.preventDefault()
    const value = text.trim()
    if (!value) return
    setTodos(prev => [...prev, { id: Date.now(), text: value, done: false }])
    setText('')
  }

  function toggle(id) { setTodos(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t)) }
  function remove(id) { setTodos(prev => prev.filter(t => t.id !== id)) }
  function clearCompleted() { setTodos(prev => prev.filter(t => !t.done)) }

  return (
    <main className="page">
      <section className="shell">
        <header className="hero">
          <div>
            <p className="eyebrow">YOUR DAY, SIMPLIFIED</p>
            <h1>Todo<span>.</span></h1>
            <p className="subtitle">A calm place to capture what matters and keep moving.</p>
          </div>
          <div className="count"><strong>{remaining}</strong><span>left</span></div>
        </header>

        <form className="composer" onSubmit={addTodo}>
          <input value={text} onChange={e => setText(e.target.value)} placeholder="What needs to get done?" aria-label="New todo" />
          <button type="submit">Add task</button>
        </form>

        <div className="toolbar">
          <div className="filters" role="tablist" aria-label="Filter tasks">
            {['all', 'active', 'done'].map(item => <button key={item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)} type="button">{item}</button>)}
          </div>
          <button className="clear" type="button" onClick={clearCompleted}>Clear completed</button>
        </div>

        <div className="list">
          {visible.length === 0 ? <div className="empty">Nothing here yet. Add a task above.</div> : visible.map(todo => (
            <article className={`todo ${todo.done ? 'completed' : ''}`} key={todo.id}>
              <button className="check" type="button" onClick={() => toggle(todo.id)} aria-label={todo.done ? 'Mark active' : 'Mark complete'}>{todo.done ? '✓' : ''}</button>
              <span>{todo.text}</span>
              <button className="delete" type="button" onClick={() => remove(todo.id)} aria-label="Delete task">×</button>
            </article>
          ))}
        </div>

        <footer><span>{todos.length} {todos.length === 1 ? 'task' : 'tasks'}</span><span>Saved in your browser</span></footer>
      </section>
    </main>
  )
}
