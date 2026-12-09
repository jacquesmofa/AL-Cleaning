import { Route, Routes } from 'react-router-dom';
import { Header, Footer, ActionBar } from './components/Chrome';
import { HeadSync, useReveal } from './components/Bits';
import Home from './pages/Home';
import { Services, Service, Quote } from './pages/Services';
import { Areas, Area, About, FaqPage, Book, Contact } from './pages/More';
import NotFound from './pages/NotFound';

const PAGES: [string, React.ReactNode][] = [
  ['', <Home />], ['/services', <Services />], ['/services/:id', <Service />], ['/quote', <Quote />],
  ['/areas', <Areas />], ['/areas/:id', <Area />], ['/about', <About />], ['/faq', <FaqPage />], ['/book', <Book />], ['/contact', <Contact />],
];

export default function Root() {
  useReveal();
  return (
    <>
      <HeadSync />
      <Header />
      <main id="main">
        <Routes>
          {PAGES.flatMap(([p, el]) => [<Route key={`en${p}`} path={p || '/'} element={el} />, <Route key={`fr${p}`} path={`/fr${p}`} element={el} />])}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <ActionBar />
    </>
  );
}
