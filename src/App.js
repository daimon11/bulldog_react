import Header from './components/Header';
import Main from './components/Main';

// import {Provider} from 'react-redux';
// import {store} from './store/';
import {Footer} from './components/Footer/Footer';
import {useSmoothScroll} from './hooks/useSmoothScroll';

const App = () => {
  useSmoothScroll();

  return (
    <>
      <Header />
      <Main />
      <Footer/>
    </>
  );
};

export default App;
