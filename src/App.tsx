import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Order from './pages/Order';
import AdminQR from './pages/AdminQR';
import Kitchen from './pages/Kitchen';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/admin/qr" replace />} />
        <Route path="/order" element={<Order />} />
        <Route path="/admin/qr" element={<AdminQR />} />
        <Route path="/kitchen" element={<Kitchen />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
