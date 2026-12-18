import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import '@fontsource-variable/josefin-sans/wght.css'
import '@fontsource-variable/dm-sans/wght.css'
import '@fontsource/amatic-sc/700.css'
import './styles.css'
import { TimeProvider } from './lib/time'
import { BasketProvider } from './lib/basket'
import Layout from './components/Layout'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Juice from './pages/Juice'
import Shop from './pages/Shop'
import Product from './pages/Product'
import Checkout from './pages/Checkout'
import Story from './pages/Story'
import Visit from './pages/Visit'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TimeProvider>
      <BasketProvider>
        <HashRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="menu" element={<Menu />} />
              <Route path="juice" element={<Juice />} />
              <Route path="shop" element={<Shop />} />
              <Route path="shop/:id" element={<Product />} />
              <Route path="checkout" element={<Checkout />} />
              <Route path="story" element={<Story />} />
              <Route path="visit" element={<Visit />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </HashRouter>
      </BasketProvider>
    </TimeProvider>
  </StrictMode>,
)
