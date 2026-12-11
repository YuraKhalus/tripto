import { Header } from '../../components/layout/Header/Header';
export function UiPage() {
  return (
    <div>
      <p> Сторінка UI </p>
      <div>
        <Header />
        <Header loggedIn />
        <Header search />
        <Header search loggedIn />
      </div>
    </div>
  );
}
