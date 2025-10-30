import './style.css'
import { Scene3D } from './scene'

// Initialize the 3D scene
const container = document.querySelector<HTMLDivElement>('#app')!
container.innerHTML = ''
new Scene3D(container)
