import './style.css'
import './normalize.css'
import './spinner.css'
import { app } from './app'


const root = document.querySelector<HTMLDivElement>('#app')
if (!root) {
  throw new Error('No existe #app')
}

app(root);