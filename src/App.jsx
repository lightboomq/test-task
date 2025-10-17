import React from 'react';
import { Route } from 'react-router-dom';
import { BrowserRouter, Routes, Navigate } from 'react-router-dom';
import Auth from './Componets/Auth';
import Map from './Componets/Map';

function App() {
  const [isAuth, setIsAuth] = React.useState(localStorage.getItem('isAuth') === 'true');
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={isAuth ? <Navigate to='/map' /> : <Auth setIsAuth={setIsAuth} />}
        />
        <Route
          path="/map"
          element={isAuth ? <Map setIsAuth={setIsAuth} /> : <Navigate to='/' />}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;