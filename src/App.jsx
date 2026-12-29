import { Provider } from 'react-redux';
import { store } from './store';
import ComponentA from './components/ComponentA';

export default function App() {
  return (
    <Provider store={store}>
      <ComponentA />
    </Provider>
  );
}