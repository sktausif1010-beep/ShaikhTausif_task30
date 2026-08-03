import "../styles/Home.css";

import hero from "../assets/images/hero.avif";
import profile from "../assets/images/pencil.avif";

import post1 from "../assets/images/post1.jpg";
import post2 from "../assets/images/post2.jpg";
import post3 from "../assets/images/post3.jpg";

function Home() {
  return (
    <div className="home">
      <div className="left-side">
        <div className="hero-card">
          <img src={hero} alt="" className="hero-image"/>
          <div className="blog-content">
            <h2>TITLE HEADING</h2>
            <h5>
              Title description,
              <span> April 7, 2014</span>
            </h5>
            <p>
              Mauris neque quam, fermentum ut nisl vitae,
              convallis maximus nisl. Sed mattis nunc id
              lorem euismod placerat. Vivamus porttitor magna
              enim, ac accumsan tortor cursus at.
              Phasellus sed ultricies mi non congue ullam
              corper. Praesent tincidunt sed tellus ut
              rutrum. Sed vitae justo condimentum,
              porta lectus vitae, ultricies congue gravida.
            </p>

            <div className="blog-footer">
              <button>READ MORE »</button>
              <p>
                Comments
                <span>0</span>
              </p>

            </div>

          </div>
        </div>

      </div>


      <div className="right-side">
        <div className="about-card">
          <img src={profile} alt="" className="profile"/>
          <div className="about-content">
            <h3>My Name</h3>
            <p>
              Just me, myself and I, exploring the universe
              of unknownment. I have a heart of love and
              an interest of lorem ipsum and mauris neque
              quam blog. I want to share my world with you.
            </p>
          </div>

        </div>

        <div className="popular-card">
          <h3>Popular Posts</h3>

          <div className="post">
            <img src={post1} alt="" />
            <div>
              <h4>Lorem</h4>
              <p>Sed mattis nunc</p>
            </div>
          </div>

          <div className="post">
            <img src={post2} alt="" />
            <div>
              <h4>Ipsum</h4>
              <p>Praes tinci sed</p>
            </div>
          </div>

          <div className="post">

            <img src={post3} alt="" />
            <div>
              <h4>Dorum</h4>
              <p>Ultricies congue</p>
            </div>
          </div>

        </div>

        <div className="tags-card">
          <h3>Tags</h3>
          <div className="tags">
            <span className="active">Travel</span>
            <span>New York</span>
            <span>London</span>
            <span>IKEA</span>
            <span>NORWAY</span>
            <span>DIY</span>
            <span>Ideas</span>
            <span>Baby</span>
            <span>Family</span>
            <span>News</span>
            <span>Sports</span>
            <span>Games</span>
          </div>

        </div>

      </div>
    </div>

  );

}

export default Home;