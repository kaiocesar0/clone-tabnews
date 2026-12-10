import Link from "next/link";

export default function Home() {
  return (
    <main className="home">
      <p className="home__eyebrow">curso.dev · clone do TabNews</p>
      <h1 className="home__title">FinTab</h1>
      <p className="home__lead">
        Projeto de estudo Full Stack: uma aplicação web construída do zero para
        praticar engenharia de verdade — do Git ao deploy, passando por banco,
        testes, autenticação e infraestrutura de e-mail.
      </p>
      <p className="home__label">O que entrou no caminho</p>
      <ul className="home__list">
        <li>Git a fundo (blob, tree, commit) e fluxo com PRs</li>
        <li>Next.js + API REST com Postgres e migrations</li>
        <li>Docker, CI/CD e qualidade de código</li>
        <li>Auth: sessão, cookie, bcrypt e autorização por features</li>
        <li>E-mail local + SPF, DKIM e DMARC</li>
        <li>Testes automatizados e TDD de ponta a ponta</li>
      </ul>
      <p className="home__link">
        <Link href="/status">Ver status da API →</Link>
      </p>
    </main>
  );
}
