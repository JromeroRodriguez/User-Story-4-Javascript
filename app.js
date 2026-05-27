// ==========================================
// 1. SELECCIÓN DE ELEMENTOS DEL DOM
// ==========================================
const btnSubmit = document.getElementById('btn')
const form = document.getElementById('form')
const list = document.getElementById('list')
const message = document.getElementById('message')
const productInput = document.getElementById('product')
const priceInput = document.getElementById('price')
const descriptionInput = document.getElementById('description')
const btnSync = document.getElementById('btn-sync') // Botón de sincronización

// URL base de la API (JSON Server)
const API_URL = "http://localhost:3000/products"

// Variable global para saber si estamos creando o editando un producto (PUT)
let editId = null;

// ==========================================
// 2. EVENTOS INICIALES Y SINCRONIZACIÓN
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    // 1. Cargar lo que haya en LocalStorage primero para que sea inmediato
    renderLocalData();
});

// Evento para el botón de sincronizar con la API (TASK 1 y 5)
btnSync.addEventListener("click", () => {
    syncWithAPI();
});

// ==========================================
// 3. EVENTO DE ENVÍO DEL FORMULARIO (POST / PUT)
// ==========================================
form.addEventListener("submit", async (e) => { 
    e.preventDefault();

    const product = productInput.value.trim();
    const price = priceInput.value.trim();
    const description = descriptionInput.value.trim();

    // VALIDACIONES (TASK 2)
    if (!product || !price || !description) {
        showMessage("All fields are required", "red");
        return;
    }
    
    if (isNaN(Number(price))) {
        showMessage("Price must be a number", "red");
        return;
    }

    const productData = { product, price, description };

    try {
        if (editId) {
            // MODO EDICIÓN: Petición PUT (TASK 5)
            await fetch(`${API_URL}/${editId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(productData)
            });
            showMessage("Product updated successfully!", "green");
            editId = null; // Salimos del modo edición
            btnSubmit.textContent = "Register Product";
        } else {
            // MODO CREACIÓN: Petición POST (TASK 5)
            await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(productData)
            });
            showMessage("Product added successfully!", "green");
        }

        // Después de enviar a la API, sincronizamos el Local Storage y el DOM
        await syncWithAPI();
        form.reset();
        productInput.focus();

    } catch (error) {
        // MANEJO DE ERRORES Y MODO OFFLINE (TASK 6)
        console.error("Error saving data:", error);
        showMessage("Error connecting to the API. Saving locally...", "orange");
        
        // Fallback a Local Storage si no hay servidor
        saveToLocalStorage(productData);
        renderLocalData();
        form.reset();
    }
})

// ==========================================
// 4. CONSUMO DE LA API (FETCH API - GET, DELETE)
// ==========================================

// GET: Obtener todos los productos y sincronizarlos (TASK 5)
async function syncWithAPI() {
    try {
        showMessage("Syncing with API...", "blue");
        
        // Uso de Fetch API 
        const response = await fetch(API_URL);
        
        if (!response.ok) throw new Error("Network response was not ok");
        
        const data = await response.json();
        
        // Guardar la data fresca de la API en LocalStorage para persistencia (TASK 4)
        localStorage.setItem("products", JSON.stringify(data));
        
        // Renderizar los datos en el DOM
        renderLocalData();
        showMessage("Synced with API successfully!", "green");
        
    } catch (error) {
        console.error("Sync error:", error);
        showMessage("Error syncing with API. Showing local data.", "red");
    }
}

// DELETE: Eliminar un producto (TASK 5)
async function deleteProduct(id) {
    try {
        // Petición DELETE a la API mediante Fetch
        await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        
        // Sincronizar de nuevo para refrescar la lista y el LocalStorage
        await syncWithAPI();
        showMessage("Product deleted", "green");
        
    } catch (error) {
        console.error("Error deleting:", error);
        showMessage("Error deleting from API", "red");
    }
}

// ==========================================
// 5. MANEJO DEL DOM Y LOCAL STORAGE (TASK 3 y 4)
// ==========================================

function renderLocalData() {
    list.innerHTML = ""; // Limpiar lista
    const products = JSON.parse(localStorage.getItem("products")) || [];
    
    // Renderiza cada elemento almacenado
    products.forEach(item => {
        // Se asume que los items traídos de la API (JSON Server) tienen un 'id' autogenerado
        renderHTML(item.id, item.product, item.price, item.description);
    });
}

// Función auxiliar para modo offline (cuando falla el POST)
function saveToLocalStorage(productData) {
    const products = JSON.parse(localStorage.getItem("products")) || [];
    productData.id = Date.now().toString(); // ID temporal
    products.push(productData);
    localStorage.setItem("products", JSON.stringify(products));
}

// Crea y añade los elementos <li> (TASK 3)
function renderHTML(id, product, price, description) {
    let newElement = document.createElement("li")
    newElement.innerHTML = `
        <div style="margin-bottom: 5px;">
            <strong>${product}</strong> 
            <span style="color: green;">($${price})</span>
            <p>${description}</p>
        </div>
    `
    
    // Botón Eliminar
    let btnDelete = document.createElement("button")
    btnDelete.textContent = "Delete"
    btnDelete.addEventListener("click", () => {
        if (id) {
            deleteProduct(id); // Llama a la API
        } else {
            // Borrado offline
            newElement.remove();
            showMessage("Product removed locally", "orange");
        }
    })

    // Botón Editar (Requisito para PUT)
    let btnEdit = document.createElement("button")
    btnEdit.textContent = "Edit"
    btnEdit.style.marginLeft = "10px"
    btnEdit.addEventListener("click", () => {
        // Rellenar formulario con los datos actuales
        productInput.value = product;
        priceInput.value = price;
        descriptionInput.value = description;
        
        // Entrar en modo edición indicando el ID
        editId = id;
        btnSubmit.textContent = "Update Product"; // Cambiamos texto del botón
        productInput.focus();
        showMessage("Edit mode activated", "blue");
    })

    newElement.appendChild(btnDelete)
    newElement.appendChild(btnEdit)
    list.appendChild(newElement)
}

// Función para mostrar mensajes visuales dinámicos
function showMessage(msg, color) {
    message.textContent = msg;
    message.style.color = color;
    // Ocultar mensaje después de 3.5 segundos
    setTimeout(() => { message.textContent = ""; }, 3500);
}