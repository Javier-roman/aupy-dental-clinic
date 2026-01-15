// ---- Notas ----
function saveNote() {
    const text = document.getElementById('noteInput').value.trim();
    if (!text) return;
  
    // Obtener notas guardadas o crear array vacío
    let notes = JSON.parse(localStorage.getItem('notes')) || [];
    notes.unshift(text); // agregar al inicio
    localStorage.setItem('notes', JSON.stringify(notes));
  
    renderNotes();
    document.getElementById('noteInput').value = '';
  }
  
  function renderNotes() {
    const notes = JSON.parse(localStorage.getItem('notes')) || [];
    const list = document.getElementById('notesList');
    list.innerHTML = ''; // limpiar lista antes de renderizar
  
    notes.forEach((note, index) => {
      const li = document.createElement('li');
      li.style.display = 'flex';
      li.style.justifyContent = 'space-between';
      li.style.alignItems = 'center';
  
      const span = document.createElement('span');
      span.textContent = note;
  
      // Botón eliminar
      const btn = document.createElement('button');
      btn.textContent = 'Eliminar';
      btn.style.backgroundColor = '#f44336';
      btn.style.color = 'white';
      btn.style.border = 'none';
      btn.style.borderRadius = '5px';
      btn.style.padding = '3px 7px';
      btn.style.cursor = 'pointer';
      btn.onclick = () => deleteNote(index);
  
      li.appendChild(span);
      li.appendChild(btn);
      list.appendChild(li);
    });
  }
  
  function deleteNote(index) {
    let notes = JSON.parse(localStorage.getItem('notes')) || [];
    notes.splice(index, 1); // eliminar la nota correspondiente
    localStorage.setItem('notes', JSON.stringify(notes));
    renderNotes(); // actualizar la lista
  }
  
  // Inicializar notas al cargar la página
  window.addEventListener('load', renderNotes);
  

  
