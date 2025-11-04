
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './router/routers'
import { VentaProvider } from './context/ventas-context'
import { ProductoProvider } from './context/producto-context'

function App() {
  return (
    <BrowserRouter>
      <ProductoProvider>
        <VentaProvider>
          <AppRoutes />
        </VentaProvider>
      </ProductoProvider>
    </BrowserRouter>
  )
}
export default App
