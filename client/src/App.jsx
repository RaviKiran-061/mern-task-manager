

import './App.css'
import CommonLayout from './components/common-layout'
import AuthPage from './pages/auth'
import { Route, Routes } from 'react-router-dom'
import TaskPage from './pages/tasks'
import ScrumBoardPage from './pages/scrum-broad'

function App() {

  return (
    <Routes>
      <Route path='/auth' element={<AuthPage />} />
      <Route path='tasks' element={<CommonLayout />}>
        <Route path='list' element={<TaskPage />} />
        <Route path='scrum-board' element={<ScrumBoardPage />} />
      </Route>
    </Routes>
  )
}

export default App
