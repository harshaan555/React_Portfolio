import profileImg from "../assets/profile.jpg"

function Home() {
  return (
    <section className="page">
    <img src={profileImg} alt="Sri Harshaan" className="profile-image" />
      <h1>Hi, I'm Sri Harshaan - Full Stack Developer</h1>
      <p>
        I build responsive and scalable web applications using HTML, CSS,
        JavaScript, React.js, Node.js, Express.js and MongoDB.
      </p>
    </section>
  );
}
export default Home;
