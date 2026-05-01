import React, { useEffect, useRef } from "react";
import { i18n } from "../i18n";
import webdevImage from "../images/webdev.jpg";


const Section3 = () => {
  const contentRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const node = contentRef.current;
    const imgNode = imgRef.current;
    if (!node || !imgNode) return;

    // If IntersectionObserver is not available (e.g. in Jest/jsdom),
    // fall back to instantly applying the animation classes to avoid runtime errors.
    if (typeof window.IntersectionObserver === "undefined") {
      node.classList.add("fade-in-up");
      imgNode.classList.add("fade-in-up");
      return;
    }

    const observer = new window.IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === node) node.classList.add("fade-in-up");
            if (entry.target === imgNode) imgNode.classList.add("fade-in-up");
            if (node.classList.contains("fade-in-up") && imgNode.classList.contains("fade-in-up")) {
              obs.disconnect();
            }
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    observer.observe(imgNode);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section3">
      <img src={webdevImage} alt="Web Development" ref={imgRef} loading="lazy" decoding="async" />
      <div className="section3-content" ref={contentRef}>
        <h2 className="section3-title">{i18n.section3.title}</h2>
        <p>{i18n.section3.description}</p>
      </div>
    </section>
  );
};

export default Section3;