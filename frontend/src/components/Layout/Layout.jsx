import Navbar from './Navbar';
import ToastContainer from '../common/ToastContainer';
export default function Layout({ children }) {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        {children}
      </main>
      <ToastContainer />
    </div>
  );
}
