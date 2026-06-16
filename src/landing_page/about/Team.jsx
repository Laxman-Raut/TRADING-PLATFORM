import React from "react";

function Team() {
  return (
    <div className="container text-center">
      <h3 className="mt-5">People</h3>

      <div className="row mt-5">
        <div className="col-6">
          <img
            src="/Gemini_Generated_Image_lhud46lhud46lhud.png"
            alt="Profile"
            style={{
              width: "250px",
              height: "250px",
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />
        </div>

        <div className="col-6 mt-">
            <p   className=' text-start'  style={{ lineHeight: "2" ,fontSize: "1.2rem" }}>Hi, I'm Laxman.

I am a passionate Full Stack Developer with a strong interest in building scalable web applications and solving real-world problems through technology. I enjoy working with modern technologies such as React, Node.js, Express.js, MongoDB, and Java. 
<p   className=' text-start'  style={{ lineHeight: "2" ,fontSize: "1.2rem" }}>Currently, I am pursuing my Bachelor's degree and continuously improving my skills in Data Structures & Algorithms, MERN Stack Development, and System Design. My goal is to create innovative products that deliver exceptional user experiences and make a meaningful impact.</p>
          
</p>  
               <h4 className="mt-4">Connect</h4>

<div className="d-flex gap-3 mt-3">
  <a
    href="https://www.instagram.com/your_username"
    target="_blank"
    rel="noreferrer"
    className="text-decoration-none"
  >
    Instagram
  </a>

  <a
    href="https://www.linkedin.com/in/your_username"
    target="_blank"
    rel="noreferrer"
    className="text-decoration-none"
  >
    LinkedIn
  </a>

  <Link
    href="https://twitter.com/your_username"
    target="_blank"
    rel="noreferrer"
    className="text-decoration-none"
  >
    Twitter
  </Link>
</div>       
        </div>
      </div>
      
    </div>
  );
}

export default Team;