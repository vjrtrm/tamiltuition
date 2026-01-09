import logoImg from '../assets/tamil-logo.jpg';

export default function Header() {
  return (
    <header>
      <img src={logoImg} alt="Quiz logo" />
      <h1>வினாடி வினா</h1>
    </header>
  );
}
