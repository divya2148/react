
import React from "react";
import "./Blog.css";
import "./Blog";
const Blog=()=>{
    return(

<div className="blog">
    <h2>LATEST NEWS</h2>
    <div className="blog-items">
      <div className="blog-post">
        <img src="/public/blog1.jpg" alt="Blog 1 Image" />
        <h3>Blog heading</h3>
        <p className="post-body">Blog description goes here.</p>
        <div className="post-meta">
          <span>Divya</span> | 21 December 2024
        </div>
      </div>
      <div className="blog-post">
        <img src="/public/blog2.jpg" alt="Blog 2 Image" />
        <h3>Blog heading</h3>
        <p className="post-body">Blog description goes here.</p>
        <div className="post-meta">
          <span>Divya</span> | 1 July 2024
        </div>
      </div>
      <div className="blog-post">
        <img src="/public/blog3.jpg" alt="Blog 3 Image" />
        <h3>Blog heading</h3>
        <p className="post-body">Blog description goes here.</p>
        <div className="post-meta">
          <span>Divya</span> | 2 September 2024
        </div>
      </div>
    </div>
    <div className="view">
      <a className="main-button">VIEW MORE</a>
    </div>
  </div>
    );
  }
export default Blog;