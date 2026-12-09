import { Link } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { services, ui } from '../lib/content';
import Icon from '../components/Icon';

export default function NotFound() {
  const { t, to } = useLang();
  return (
    <section className="wrap py-24 lg:py-32">
      <p className="display text-8xl text-marine">404</p>
      <h1 className="mt-6 text-4xl font-extrabold sm:text-6xl">{t(ui.c.notFoundTitle)}</h1>
      <p className="mt-4 max-w-xl text-lg text-slate">{t(ui.c.notFoundText)}</p>
      <Link to={to('/')} className="btn btn-ink mt-8">{t(ui.c.backHome)}<Icon name="arrow" className="h-4 w-4" /></Link>
      <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {services.items.map((s) => <li key={s.id}><Link to={to(`/services/${s.id}`)} className="block rounded-2xl bg-white p-5 font-bold ring-1 ring-line hover:ring-ink">{t(s.title)}</Link></li>)}
      </ul>
    </section>
  );
}
