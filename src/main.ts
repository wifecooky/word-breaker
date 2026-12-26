import './styles.css'
import { WordBreaker } from './game'

function main() {
  const app = document.getElementById('app')!
  const canvas = document.createElement('canvas')
  app.appendChild(canvas)

  new WordBreaker(canvas)
}

main()
