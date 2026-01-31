import {Toaster} from 'react-hot-toast'
import ProtectedRoute from './components/ProtectedRoute'
import Reconciliation from './pages/Reconciliation'
import Dashboard from './pages/Dashboard'
import AuditLog from './pages/AuditLog'
import Upload from './pages/Upload'
import {Routes, Route} from 'react-router-dom'
import Login from './pages/Login'

function App() {
  return (
    <>
      <Toaster/>
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route element={<ProtectedRoute roles={['admin', 'analyst']}/>}>
          <Route path='/upload' element={<Upload/>}/>
          <Route path='/reconciliation' element={<Reconciliation/>}/>
        </Route>
        <Route element={<ProtectedRoute roles={['admin', 'viewer','analyst']}/>}>
          <Route path='/dashboard' element={<Dashboard/>}/>
        </Route>
        <Route element={<ProtectedRoute roles={['admin']}/>}>
          <Route path='/audit/:recordId' element={<AuditLog/>}/>
        </Route>
      </Routes>
    </>
  )
}

export default App
