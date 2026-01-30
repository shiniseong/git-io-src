import './Home.css';

function Home() {
  const navigateTo = (path: string) => {
    window.location.hash = path;
  };

  return (
    <div className="home-container">
      <header className="home-header">
        <h1>HOME! HOME! HOME!</h1>
        <p>놀이 프로젝트 및 포트폴리오 모음</p>
      </header>

      <main className="home-content">
        <section className="card" onClick={() => navigateTo('/this-is-a-great-workout-generator')}>
          <div className="card-icon">
            <img src="/stun-gun.svg" alt="stun-gun" width="64" height="64" />
          </div>
          <h2>오늘 밈 많이된다~</h2>
          <p>김동현 선수의 명언으로 나만의 밈을 만들어보세요.</p>
          <button className="go-btn">만들러 가기</button>
        </section>

        <section className="card" onClick={() => window.location.href = '/portpolio.html'}>
          <div className="card-icon">👨‍💻</div>
          <h2>개발자 포트폴리오</h2>
          <p>백엔드 개발자 신희성 기술 스택과 프로젝트를 소개합니다.</p>
          <button className="go-btn">프로필 보기</button>
        </section>
      </main>

      <footer className="home-footer">
        <p>© 2026 ShineSeong. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;
