import './normalize.css'
import './style.css'

import { App } from './app'

const root = document.querySelector<HTMLDivElement>('#app')
if (!root) {
  throw new Error('No existe #app')
}

App(root)