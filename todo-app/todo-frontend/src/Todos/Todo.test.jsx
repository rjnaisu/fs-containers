import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, test, vi } from 'vitest'

import Todo from './Todo'

afterEach(() => {
  cleanup()
})

describe('Todo', () => {
  test('renders the todo text', () => {
    const todo = { _id: 'todo-1', text: 'Write tests', done: false }

    render(<Todo todo={todo} deleteTodo={vi.fn()} completeTodo={vi.fn()} />)

    expect(screen.getByText('Write tests')).toBeTruthy()
  })

  test('renders the not done state with delete and complete buttons', () => {
    const todo = { _id: 'todo-1', text: 'Write tests', done: false }

    render(<Todo todo={todo} deleteTodo={vi.fn()} completeTodo={vi.fn()} />)

    expect(screen.getByText('This todo is not done')).toBeTruthy()
    expect(screen.getByRole('button', { name: /delete/i })).toBeTruthy()
    expect(screen.getByRole('button', { name: /set as done/i })).toBeTruthy()
  })

  test('renders the done state without the complete button', () => {
    const todo = { _id: 'todo-1', text: 'Finished todo', done: true }

    render(<Todo todo={todo} deleteTodo={vi.fn()} completeTodo={vi.fn()} />)

    expect(screen.getByText('This todo is done')).toBeTruthy()
    expect(screen.queryByRole('button', { name: /set as done/i })).toBeNull()
  })

  test('calls handlers with the todo when buttons are clicked', () => {
    const todo = { _id: 'todo-1', text: 'Write tests', done: false }
    const deleteTodo = vi.fn()
    const completeTodo = vi.fn()

    render(<Todo todo={todo} deleteTodo={deleteTodo} completeTodo={completeTodo} />)

    fireEvent.click(screen.getByRole('button', { name: /delete/i }))
    fireEvent.click(screen.getByRole('button', { name: /set as done/i }))

    expect(deleteTodo).toHaveBeenCalledWith(todo)
    expect(completeTodo).toHaveBeenCalledWith(todo)
  })
})
