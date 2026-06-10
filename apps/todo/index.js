import { html } from "htm/preact"
import { render } from "preact"
import { useState, useCallback, useEffect } from "preact/hooks"

import { Button } from "shadcn-htm/button.js"
import { Input } from "shadcn-htm/input.js"
import { Badge } from "shadcn-htm/badge.js"
import { TabsList, TabsTrigger } from "shadcn-htm/tabs.js"
import { Dialog, DialogContent, DialogHeader, DialogFooter, DialogTitle, DialogDescription } from "shadcn-htm/dialog.js"
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuSeparator
} from "shadcn-htm/dropdown-menu.js"

let nextId = 4

const INITIAL_TODOS = [
  { id: 1, text: "Learn htm/preact", done: true },
  { id: 2, text: "Build a todo app", done: true },
  { id: 3, text: "Ship it", done: false },
]

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  return html`
    <div class="flex items-center gap-3 rounded-lg border px-4 py-3 transition-colors ${todo.done ? 'bg-muted/50' : 'bg-card'}">
      <button
        onClick=${() => onToggle(todo.id)}
        class="flex shrink-0 items-center justify-center size-5 rounded-full border-2 transition-colors ${
          todo.done ? 'bg-primary border-primary text-primary-foreground' : 'border-input hover:border-primary'
        }"
      >
        ${todo.done && html`<iconify-icon icon="lucide:check" width=${12}></iconify-icon>`}
      </button>
      <span class="flex-1 text-sm ${todo.done ? 'line-through text-muted-foreground' : ''}">
        ${todo.text}
      </span>
      <${DropdownMenu}>
        <${DropdownMenuTrigger}>
          <${Button} variant="ghost" size="icon-xs">
            <iconify-icon icon="lucide:more-horizontal" width=${14}></iconify-icon>
          <//>
        <//>
        <${DropdownMenuContent}>
          <${DropdownMenuItem} onClick=${() => onEdit(todo)}>
            <iconify-icon icon="lucide:pencil"></iconify-icon>
            Edit
          <//>
          <${DropdownMenuSeparator} />
          <${DropdownMenuItem} className="text-destructive hover:text-destructive" onClick=${() => onDelete(todo.id)}>
            <iconify-icon icon="lucide:trash-2"></iconify-icon>
            Delete
          <//>
        <//>
      <//>
    </div>
  `
}

function App() {
  const [todos, setTodos] = useState(INITIAL_TODOS)
  const [input, setInput] = useState("")
  const [filter, setFilter] = useState("all")
  const [editDialog, setEditDialog] = useState(null)
  const [editText, setEditText] = useState("")

  const addTodo = useCallback(() => {
    const text = input.trim()
    if (!text) return
    setTodos(prev => [...prev, { id: nextId++, text, done: false }])
    setInput("")
  }, [input])

  const toggleTodo = useCallback((id) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }, [])

  const deleteTodo = useCallback((id) => {
    setTodos(prev => prev.filter(t => t.id !== id))
  }, [])

  const openEdit = useCallback((todo) => {
    setEditText(todo.text)
    setEditDialog(todo)
  }, [])

  const saveEdit = useCallback(() => {
    if (!editDialog) return
    setTodos(prev => prev.map(t => t.id === editDialog.id ? { ...t, text: editText } : t))
    setEditDialog(null)
  }, [editDialog, editText])

  useEffect(() => {
    const dialog = document.getElementById("edit-todo-dialog")
    if (!dialog) return
    if (editDialog) dialog.showModal()
    else dialog.close()
  }, [editDialog])

  const filtered = filter === "all" ? todos
    : filter === "active" ? todos.filter(t => !t.done)
    : todos.filter(t => t.done)

  const doneCount = todos.filter(t => t.done).length

  return html`
    <div class="mx-auto max-w-lg p-6 space-y-6">
      <div class="space-y-1">
        <h1 class="text-2xl font-bold tracking-tight">Todos</h1>
        <p class="text-sm text-muted-foreground">
          ${doneCount} of ${todos.length} completed
        </p>
      </div>

      <form onSubmit=${(e) => { e.preventDefault(); addTodo() }} class="flex gap-2">
        <${Input}
          value=${input}
          onInput=${(e) => setInput(e.target.value)}
          placeholder="What needs to be done?"
          className="flex-1"
        />
        <${Button} type="submit" disabled=${!input.trim()}>
          <iconify-icon icon="lucide:plus"></iconify-icon>
          Add
        <//>
      </form>

      <div class="flex items-center justify-between">
        <${TabsList}>
          <${TabsTrigger} active=${filter === "all"} onClick=${() => setFilter("all")}>
            All${' '}<${Badge} variant="secondary" className="ml-1">${todos.length}<//>
          <//>
          <${TabsTrigger} active=${filter === "active"} onClick=${() => setFilter("active")}>Active<//>
          <${TabsTrigger} active=${filter === "done"} onClick=${() => setFilter("done")}>Done<//>
        <//>
        ${doneCount > 0 && html`
          <${Button}
            variant="ghost"
            size="sm"
            onClick=${() => setTodos(prev => prev.filter(t => !t.done))}
          >
            Clear done
          <//>
        `}
      </div>
      <div class="space-y-2">
        ${filtered.length === 0 && html`
          <p class="py-8 text-center text-sm text-muted-foreground">
            ${filter === "all" ? "No todos yet. Add one above!" : `No ${filter} todos.`}
          </p>
        `}
        ${filtered.map(todo => html`
          <${TodoItem}
            key=${todo.id}
            todo=${todo}
            onToggle=${toggleTodo}
            onDelete=${deleteTodo}
            onEdit=${openEdit}
          />
        `)}
      </div>

      <${Dialog} id="edit-todo-dialog" onClose=${() => setEditDialog(null)}>
        <${DialogContent}>
          <${DialogHeader}>
            <${DialogTitle}>Edit todo<//>
            <${DialogDescription}>Update the todo text below.<//>
          <//>
          <${Input}
            value=${editText}
            onInput=${(e) => setEditText(e.target.value)}
            onKeyDown=${(e) => e.key === 'Enter' && saveEdit()}
          />
          <${DialogFooter}>
            <${Button} variant="outline" onClick=${() => setEditDialog(null)}>Cancel<//>
            <${Button} onClick=${saveEdit}>Save<//>
          <//>
        <//>
      <//>
    </div>
  `
}

render(html`<${App} />`, document.getElementById("app"))
