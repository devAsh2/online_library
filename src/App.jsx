import './App.css';
import Header from './components/Header';
import { Outlet } from 'react-router-dom';
import Footer from './components/Footer';
import { Provider } from 'react-redux';
import appStore from './utils/appStore'

function App() {
  // Wrap the entire routed application with Redux Provider
  // so that any child component can access the store.
  return (
    <Provider store={appStore}>
      <div className='app-layout'>
        {/* Persistent header across all routes */}
        <Header/>
        {/* Routed page content will be rendered here */}
        <Outlet/>
        <div className='footer'>
          {/* Persistent footer across all routes */}
          <Footer/>
        </div>
      </div>
    </Provider>
  )
}

export default App
