import { Navigate, Route, Routes } from 'react-router-dom'
import SiteLayout from './components/SiteLayout'
import Home from './routes/Home'
import Writing from './routes/Writing'
import Post from './routes/Post'
import Projects from './routes/Projects'
import About from './routes/About'
import NotFound from './routes/NotFound'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/en" replace />} />
      <Route path="/:lang" element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="writing" element={<Writing />} />
        <Route path="writing/:slug" element={<Post />} />
        <Route path="projects" element={<Projects />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
