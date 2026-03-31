import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import AcademyPage from './pages/AcademyPage.jsx'
import CoachesPage from './pages/CoachesPage.jsx'
import CategoriesPage from './pages/CategoriesPage.jsx'
import SchedulePage from './pages/SchedulePage.jsx'
import RegistrationPage from './pages/RegistrationPage.jsx'
import GalleryPage from './pages/GalleryPage.jsx'
import BlogPage from './pages/BlogPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import JoinPage from './pages/JoinPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="academia" element={<AcademyPage />} />
        <Route path="entrenadores" element={<CoachesPage />} />
        <Route path="categorias" element={<CategoriesPage />} />
        <Route path="horarios" element={<SchedulePage />} />
        <Route path="inscripciones" element={<RegistrationPage />} />
        <Route path="galeria" element={<GalleryPage />} />
        <Route path="blog" element={<BlogPage />} />
        <Route path="contacto" element={<ContactPage />} />
        <Route path="sumate" element={<JoinPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
