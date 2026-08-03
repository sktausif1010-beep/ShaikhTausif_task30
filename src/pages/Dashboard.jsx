import "../styles/Dashboard.css";

import dashboard from "../assets/images/hero2.avif";
import profile from "../assets/images/pencil.avif";
import post1 from "../assets/images/post1.jpg";
import post2 from "../assets/images/post2.jpg";
import post3 from "../assets/images/post3.jpg";

function Dashboard() {
  return (
    <div className="dashboard">
      <div className="sidebar">
        <div className="card">
          <img src={profile} alt="profile" className="profile-img" />
          <div className="card-body">
            <h3>My Name</h3>
            <p>
              Just me, myself and I, exploring the universe
              of unknownment. I have a heart of love and
              an interest of lorem ipsum and mauris neque
              quam blog. I want to share my world with you
            </p>
          </div>
        </div>

        <div className="card">
          <h3 className="heading">Popular Posts</h3>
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
              <h4>Mingsum</h4>
              <p>Lorem ipsum</p>
            </div>
          </div>
        </div>


        <div className="card">
          <h3 className="heading">Tags</h3>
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

      <div className="content">
        <div className="blog-card">
          <img
            src={dashboard}
            alt=""
            className="blog-image"
          />
          <div className="blog-body">
            <h2>TITLE HEADING</h2>
            <h5>
              Title description,
              <span> April 7, 2014</span>
            </h5>
            <p>
              Mauris neque quam, fermentum ut nisl vitae,
              convallis maximus nisl. Sed mattis nunc id
              lorem euismod placerat.
            </p>
            <p>
              Vivamus porttitor magna enim, ac accumsan
              tortor cursus at. Phasellus sed ultricies mi
              non congue ullamcorper.
            </p>

            <div className="bottom">
              <button>
                READ MORE »
              </button>
              <div className="comment">
                Comments
                <span>0</span>

              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Dashboard;