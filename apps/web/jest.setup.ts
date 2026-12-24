import "@testing-library/jest-dom";

// Mock IntersectionObserver (used by framer-motion whileInView)
class MockIntersectionObserver {
  observe = () => null;
  disconnect = () => null;
  unobserve = () => null;
  root = null;
  rootMargin = "";
  thresholds = [];
}
// Guarded so suites that opt into the node environment (e.g. route handlers) can share this setup
if (typeof window !== "undefined") {
  window.IntersectionObserver = MockIntersectionObserver as unknown as typeof IntersectionObserver;
}
