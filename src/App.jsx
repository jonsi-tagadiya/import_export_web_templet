import { useState } from 'react'
import LoginPage from './pages/auth/Login'
import RegisterPage from './pages/auth/Register'

function App() {
	const [view, setView] = useState('login')

	return view === 'login' ? (
		<LoginPage onNavigate={() => setView('register')} />
	) : (
		<RegisterPage onNavigate={() => setView('login')} />
	)
}

export default App
