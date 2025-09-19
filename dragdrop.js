// dragdrop.js
class DragDropManager {
  constructor(storage, renderer) {
    this.storage = storage
    this.renderer = renderer
    this.handleDragOver = this.handleDragOver.bind(this)
    this.handleDragEnter = this.handleDragEnter.bind(this)
    this.handleDragLeave = this.handleDragLeave.bind(this)
    this.handleDrop = this.handleDrop.bind(this)
    this.setupDropZones()
    this.addDragFeedback()
  }
  setupDropZones() {
    const zones = document.querySelectorAll(".dropzone")
    zones.forEach(z => {
      z.removeEventListener("dragover", this.handleDragOver)
      z.removeEventListener("dragenter", this.handleDragEnter)
      z.removeEventListener("dragleave", this.handleDragLeave)
      z.removeEventListener("drop", this.handleDrop)
      z.addEventListener("dragover", this.handleDragOver)
      z.addEventListener("dragenter", this.handleDragEnter)
      z.addEventListener("dragleave", this.handleDragLeave)
      z.addEventListener("drop", this.handleDrop)
    })
  }
  handleDragOver(e) {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
  }
  handleDragEnter(e) {
    e.preventDefault()
    e.currentTarget.classList.add("drag-over")
  }
  handleDragLeave(e) {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      e.currentTarget.classList.remove("drag-over")
    }
  }
  handleDrop(e) {
    e.preventDefault()
    const zone = e.currentTarget
    zone.classList.remove("drag-over")
    const id = e.dataTransfer.getData("text/plain")
    if (!id) return console.warn("No task ID found")
    const task = this.storage.getTask(id)
    if (!task) return console.warn("Task not found:", id)
    const col = zone.closest(".column")
    const status = col?.dataset.status
    if (!status) return console.warn("Could not determine new status")
    if (this.storage.updateTaskStatus(id, status)) this.renderer.render()
  }
  addDragFeedback() {
    if (document.getElementById("dd-style")) return
    const style = document.createElement("style")
    style.id = "dd-style"
    style.textContent = `
      .drag-over{
        background-color:rgba(34,197,94,.1)!important;
        border:2px dashed #22c55e!important;
        border-radius:12px;
      }
    `
    document.head.appendChild(style)
  }
}
window.DragDropManager = DragDropManager
