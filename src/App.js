import Body from './Components/Body.jsx';
import { Provider } from 'react-redux';
import appStore from './Utils/appStore.js';
import AuthProvider from './Components/AuthProvider.jsx';

function App() {
  return (
    <Provider store={appStore}>
      <AuthProvider>
        <Body />
      </AuthProvider>
    </Provider>
  );
}

export default App;
