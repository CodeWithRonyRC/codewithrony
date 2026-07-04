import './style.css'

interface Course {
  id: number;
  title: string;
  description: string | null;
  price: number | null;
}

const app = document.querySelector<HTMLDivElement>('#app')

const renderCourses = (courses: Course[]) => {
  const courseList = document.getElementById('course-list')
  if (courseList) {
    courseList.innerHTML = courses.length
      ? courses.map((course) => `<li><strong>${course.title}</strong> — ${course.description || 'Sin descripción'}${course.price ? ` · $${course.price}` : ''}</li>`).join('')
      : '<li>No hay cursos disponibles</li>'
  }
}

const renderFeaturedCourses = (courses: Course[]) => {
  const coursesGrid = document.getElementById('courses-grid')
  if (coursesGrid) {
    coursesGrid.innerHTML = courses.length
      ? courses.map((course) => `
          <article class="info-card">
            <h3>${course.title}</h3>
            <p>${course.description || 'Sin descripción'}</p>
            <strong>${course.price ? `$${course.price}` : 'Gratis'}</strong>
          </article>
        `).join('')
      : '<article class="info-card"><h3>No hay cursos disponibles</h3></article>'
  }
}

const renderPrivateArea = async () => {
  const token = localStorage.getItem('token')
  if (!token) return

  try {
    const response = await fetch('/api/me', {
      headers: { Authorization: `Bearer ${token}` },
    })

    if (!response.ok) return

    const data = await response.json()
    const userPanel = document.getElementById('user-panel')
    if (!userPanel) return

    const role = data.user?.role || 'guest'
    const isAdmin = role === 'admin'

    userPanel.innerHTML = `
      <div class="portal-panel">
        <h3>${isAdmin ? 'Panel de administración' : 'Área privada de estudiante'}</h3>
        <p>Hola ${data.user?.name || data.user?.email}, tu acceso está habilitado.</p>
        <ul>
          <li>${isAdmin ? 'Gestionar cursos' : 'Acceder a materiales'}</li>
          <li>${isAdmin ? 'Administrar usuarios' : 'Ver contenido exclusivo'}</li>
        </ul>
      </div>
    `

    if (isAdmin) {
      const adminPanel = document.getElementById('admin-panel')
      if (adminPanel) {
        adminPanel.innerHTML = `
          <div class="portal-panel">
            <h3>CRUD de cursos</h3>
            <form id="course-form" class="auth-form">
              <input id="course-title" placeholder="Título" required />
              <input id="course-slug" placeholder="Slug" required />
              <input id="course-description" placeholder="Descripción" />
              <input id="course-price" type="number" placeholder="Precio" />
              <div class="auth-actions">
                <button type="submit" class="primary-btn">Guardar curso</button>
              </div>
            </form>
            <div id="admin-course-list" class="course-list"></div>
          </div>
        `
        await loadAdminCourses()
      }
    }
  } catch (error) {
    console.error(error)
  }
}

const loadAdminCourses = async () => {
  try {
    const response = await fetch('/api/courses')
    const courses = await response.json()
    const adminCourseList = document.getElementById('admin-course-list')
    if (adminCourseList) {
      adminCourseList.innerHTML = courses.map((course: Course) => `
        <li>
          <strong>${course.title}</strong> — ${course.description || 'Sin descripción'}
          <button class="ghost-btn" data-delete-id="${course.id}">Eliminar</button>
        </li>
      `).join('')
    }
  } catch (error) {
    console.error(error)
  }
}

const loadCourses = async () => {
  try {
    const response = await fetch('/api/courses')
    const courses = await response.json()
    renderCourses(courses)
    renderFeaturedCourses(courses)
  } catch (error) {
    const courseList = document.getElementById('course-list')
    if (courseList) {
      courseList.innerHTML = '<li>No se pudo conectar con la API</li>'
    }
  }
}

if (app) {
  app.innerHTML = `
    <div class="page-shell">
      <header class="topbar">
        <div class="brand">CodewithRony</div>
        <nav class="nav-links">
          <a href="#courses">Cursos</a>
          <a href="#materials">Materiales</a>
          <a href="#community">Comunidad</a>
          <a href="#pricing">Precios</a>
        </nav>
        <div class="topbar-actions">
          <button class="ghost-btn">Iniciar sesión</button>
          <button class="primary-btn">Crear cuenta</button>
        </div>
      </header>

      <main class="main-content">
        <section class="hero-card">
          <div>
            <p class="eyebrow">LANDING PAGE + PORTAL DE ESTUDIANTES</p>
            <h1>Construye, despliega y escala con el stack moderno.</h1>
            <p class="hero-copy">
              Aprende React, Express, PostgreSQL y Prisma desde una plataforma pensada para estudiantes, miembros y creadores de contenido.
            </p>
            <div class="hero-actions">
              <button class="primary-btn">Comenzar ahora</button>
              <button class="ghost-btn">Ver cursos</button>
            </div>
          </div>
          <div class="hero-panel">
            <h3>Acceso según tu rol</h3>
            <ul>
              <li>Invitado: contenido público</li>
              <li>Estudiante: cursos y materiales</li>
              <li>Admin: gestión de contenido</li>
            </ul>
          </div>
        </section>

        <section id="courses" class="section-card">
          <h2>Cursos destacados</h2>
          <div id="courses-grid" class="card-grid"></div>
        </section>

        <section id="materials" class="section-card">
          <h2>Portal de estudiante</h2>
          <div class="portal-grid">
            <div class="portal-panel">
              <h3>Materiales recientes</h3>
              <ul>
                <li>Guía de autenticación</li>
                <li>Plantillas de proyectos</li>
                <li>Recursos premium</li>
              </ul>
            </div>
            <div class="portal-panel">
              <h3>Estado de acceso</h3>
              <p>Tu cuenta puede acceder a contenido exclusivo según tu plan.</p>
              <div id="user-panel"></div>
              <form id="auth-form" class="auth-form">
                <input id="auth-name" placeholder="Nombre" />
                <input id="auth-email" type="email" placeholder="Correo" required />
                <input id="auth-password" type="password" placeholder="Contraseña" required />
                <div class="auth-actions">
                  <button type="submit" class="primary-btn">Entrar</button>
                  <button type="button" id="toggle-auth" class="ghost-btn">Registrarme</button>
                </div>
              </form>
              <p id="auth-message" class="auth-message"></p>
              <ul id="course-list" class="course-list"></ul>
              <div id="admin-panel"></div>
            </div>
          </div>
        </section>
      </main>
    </div>
  `

  const authForm = document.getElementById('auth-form') as HTMLFormElement | null
  const authMessage = document.getElementById('auth-message')
  const toggleAuth = document.getElementById('toggle-auth') as HTMLButtonElement | null
  const authName = document.getElementById('auth-name') as HTMLInputElement | null
  const authEmail = document.getElementById('auth-email') as HTMLInputElement | null
  const authPassword = document.getElementById('auth-password') as HTMLInputElement | null

  let isRegister = false

  const handleAuth = async (event: Event) => {
    event.preventDefault()

    if (!authEmail || !authPassword) return

    const payload = {
      email: authEmail.value,
      password: authPassword.value,
      name: authName?.value || authEmail.value,
      role: 'student',
    }

    try {
      const endpoint = isRegister ? '/api/register' : '/api/login'
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.error || 'Error de autenticación')
      }

      localStorage.setItem('token', data.token)
      if (authMessage) {
        authMessage.textContent = isRegister ? 'Registro correcto' : 'Inicio de sesión correcto'
      }
      await renderPrivateArea()
      loadCourses()
    } catch (error) {
      if (authMessage) {
        authMessage.textContent = error instanceof Error ? error.message : 'Error inesperado'
      }
    }
  }

  authForm?.addEventListener('submit', handleAuth)
  document.addEventListener('click', async (event) => {
    const target = event.target as HTMLElement
    const deleteButton = target.closest('[data-delete-id]') as HTMLElement | null
    if (!deleteButton) return

    const id = deleteButton.getAttribute('data-delete-id')
    const token = localStorage.getItem('token')
    if (!id || !token) return

    await fetch(`/api/courses/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })

    await loadAdminCourses()
    await loadCourses()
  })

  document.addEventListener('submit', async (event) => {
    const target = event.target as HTMLElement
    if (!target.matches('#course-form')) return
    event.preventDefault()

    const token = localStorage.getItem('token')
    if (!token) return

    const title = (document.getElementById('course-title') as HTMLInputElement | null)?.value || ''
    const slug = (document.getElementById('course-slug') as HTMLInputElement | null)?.value || ''
    const description = (document.getElementById('course-description') as HTMLInputElement | null)?.value || ''
    const price = Number((document.getElementById('course-price') as HTMLInputElement | null)?.value || 0)

    await fetch('/api/courses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title, slug, description, price }),
    })

    await loadAdminCourses()
    await loadCourses()
  })

  toggleAuth?.addEventListener('click', () => {
    isRegister = !isRegister
    if (toggleAuth) {
      toggleAuth.textContent = isRegister ? 'Iniciar sesión' : 'Registrarme'
    }
    if (authMessage) {
      authMessage.textContent = isRegister ? 'Completa tus datos para registrarte' : 'Ingresa tus credenciales'
    }
  })

  loadCourses()
  renderPrivateArea()
}
