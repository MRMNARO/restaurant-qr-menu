import React, { useState } from 'react';
import { DataProvider } from './contexts/DataContext';
import AdminView from './components/admin/AdminView';
import CustomerView from './components/customer/CustomerView';
import Login from './components/admin/Login';

const App: React.FC = () => {
  const [isAdminView, setIsAdminView] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsAdminView(false); // Switch back to customer view on logout
  };
  
  const handleToggleView = () => {
    if (isAdminView && isAuthenticated) {
        handleLogout();
    } else {
        setIsAdminView(!isAdminView);
    }
  };

  const renderAdminContent = () => {
    if (isAuthenticated) {
      return <AdminView onLogout={handleLogout} />;
    }
    return <Login onLoginSuccess={handleLoginSuccess} />;
  };
  
  const getButtonText = () => {
      if (isAdminView && isAuthenticated) return 'Çıkış Yap';
      if (isAdminView && !isAuthenticated) return 'Müşteri Görünümü';
      return 'Admin Paneli';
  }
  
  const getButtonIcon = () => {
      if (isAdminView && isAuthenticated) return 'fa-sign-out-alt';
      if (isAdminView && !isAuthenticated) return 'fa-users';
      return 'fa-user-shield';
  }

  return (
    <DataProvider>
      <div className="min-h-screen">
        {isAdminView ? renderAdminContent() : <CustomerView />}
        
        <footer className="fixed bottom-4 right-4 z-50">
          <button
            onClick={handleToggleView}
            className="flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-amber-600 rounded-full shadow-lg hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 focus:ring-offset-gray-800 transition-all duration-300 transform hover:scale-110"
            aria-label={getButtonText()}
          >
            <i className={`fas ${getButtonIcon()} mr-2`}></i>
            {getButtonText()}
          </button>
        </footer>
      </div>
    </DataProvider>
  );
};

export default App;
