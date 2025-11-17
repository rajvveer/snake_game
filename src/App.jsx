import SnakeGame from './components/SnakeGame'
import Stars from './components/Stars'

function App() {
  return (
    <div className="min-h-screen bg-gradient-radial from-[#0f1729] to-game-bg text-white flex items-center justify-center p-2.5 relative">
      <Stars />
      <SnakeGame />
    </div>
  )
}

export default App
