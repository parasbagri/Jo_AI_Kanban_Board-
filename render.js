// render.js
class TaskRenderer {
  constructor(storage) {
    this.storage = storage
  }
  render() {
    document.querySelectorAll(".dropzone").forEach(z => z.innerHTML = "")
      ;["todo", "inprogress", "done"].forEach(s => {
        this.storage.getTasksByStatus(s).forEach(t => this.createTask(t))
      })
  }
  createTask(t) {
    const d = document.createElement("div")
    d.className = "task"
    d.draggable = true
    d.dataset.id = t.id
    d.dataset.status = t.status
    const c = document.createElement("div")
    c.className = "task-content"
    const p = t.priority || "medium"
    const pi = document.createElement("div")
    pi.className = `priority-indicator priority-${p}`
    pi.textContent = this.getPriorityIcon(p)
    pi.title = `Priority: ${p[0].toUpperCase() + p.slice(1)}`
    const tt = document.createElement("div")
    tt.className = "task-title"
    tt.textContent = t.title
    c.appendChild(pi)
    c.appendChild(tt)
    d.appendChild(c)
    const btns = document.createElement("div")
    btns.className = "task-buttons"
    const eb = document.createElement("button")
    eb.textContent = "✏️"
    eb.className = "edit-btn"
    eb.title = "Edit task"
    eb.onclick = e => { e.stopPropagation(); this.startEdit(t.id, c) }
    btns.appendChild(eb)
    const db = document.createElement("button")
    db.textContent = "x"
    db.className = "delete-btn"
    db.title = "Delete task"
    db.onclick = e => { e.stopPropagation(); this.removeTask(t.id) }
    btns.appendChild(db)
    d.appendChild(btns)
    d.addEventListener("dragstart", e => {
      d.classList.add("dragging")
      e.dataTransfer.setData("text/plain", t.id)
    })
    d.addEventListener("dragend", () => d.classList.remove("dragging"))
    const col = document.getElementById(t.status)
    col ? col.appendChild(d) : console.log("Column not found:", t.status)
  }
  removeTask(id) {
    this.storage.deleteTask(id) ? this.render() : console.log("Failed to delete task:", id)
  }
  addTask(title, priority = "medium") {
    this.storage.addTask(this.storage.createTask(title, priority))
    this.render()
  }
  getPriorityIcon(p) {
    return { high: "🔴", medium: "🟡", low: "🟢" }[p] || "🟡"
  }
  startEdit(id, c) {
    const t = this.storage.getTask(id)
    if (!t) return console.log("Task not found:", id)
    const ti = document.createElement("input")
    ti.type = "text"
    ti.value = t.title
    ti.className = "task-edit-input"
    const ps = document.createElement("select")
    ps.className = "task-edit-priority"
    ps.value = t.priority || "medium"
      ;[{ v: "high", tx: "🔴 High" }, { v: "medium", tx: "🟡 Medium" }, { v: "low", tx: "🟢 Low" }].forEach(o => {
        const op = document.createElement("option")
        op.value = o.v
        op.textContent = o.tx
        ps.appendChild(op)
      })
    const sb = document.createElement("button")
    sb.textContent = "💾"
    sb.className = "save-btn"
    const cb = document.createElement("button")
    cb.textContent = "❌"
    cb.className = "cancel-btn"
    const ei = document.createElement("div")
    ei.className = "edit-input-row"
    ei.appendChild(ti)
    ei.appendChild(ps)
    const er = document.createElement("div")
    er.className = "edit-button-row"
    er.appendChild(sb)
    er.appendChild(cb)
    const ef = document.createElement("div")
    ef.className = "task-edit-form"
    ef.appendChild(ei)
    ef.appendChild(er)
    c.innerHTML = ""
    c.appendChild(ef)
    ti.focus()
    ti.select()
    const save = () => {
      const nt = ti.value.trim()
      const np = ps.value
      if (nt && (nt !== t.title || np !== t.priority)) {
        const ch = {}
        if (nt !== t.title) ch.title = nt
        if (np !== t.priority) ch.priority = np
        this.storage.updateTask(id, ch) ? this.render() : console.log("Failed to update task")
      } else this.render()
    }
    const cancel = () => this.render()
    sb.onclick = e => { e.stopPropagation(); save() }
    cb.onclick = e => { e.stopPropagation(); cancel() }
    ti.addEventListener("keydown", e => {
      if (e.key === "Enter") { e.preventDefault(); save() }
      else if (e.key === "Escape") { e.preventDefault(); cancel() }
    })
    ti.addEventListener("blur", () => setTimeout(() => {
      if (!document.activeElement.closest(".edit-button-row")) save()
    }, 100))
  }
}
window.TaskRenderer = TaskRenderer
