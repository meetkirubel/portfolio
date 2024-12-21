import NotFound from '@/pages/NotFound'
import { BrowserRouter, Routes, Route } from 'react-router'
import React, { Suspense } from 'react';
import LoadingProgress from '@/Loading';
import { ModalProvider } from '@/provider/Provider';

const Home = React.lazy(() => import('@/pages/Home'))

const App = () => {
  return (
    <ModalProvider>
      <BrowserRouter >
        <Routes>
          <Route path='/' element={
            <Suspense fallback={<LoadingProgress />}>
              <Home />
            </Suspense>} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </ModalProvider>
  )
}

export default App
