import React, { Suspense } from "react";
import Section1 from "./components/Section1";
import Section2 from "./components/Section2";
import ScrollToTop from "./components/ScrollToTop";
import "./App.css";

const Section3 = React.lazy(() => import("./components/Section3"));
const Section4 = React.lazy(() => import("./components/Section4"));
const Section5 = React.lazy(() => import("./components/Section5"));

const LazySectionWrapper = ({ children }) => (
  <Suspense fallback={<div aria-hidden="true" style={{ minHeight: 200 }} />}>{children}</Suspense>
);

const App = () => (
  <div>
    <Section1 />
    <Section2 />
    <LazySectionWrapper>
      <Section3 />
      <Section4 />
      <Section5 />
    </LazySectionWrapper>
    <ScrollToTop />
  </div>
);

export default App;
