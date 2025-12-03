import "../styles/Loading.css";

export default function Loading() {
  return (
    <div className="LoadingPage" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true"></div>
      <p className="loading-message">Loading, please wait...</p>
    </div>
  );
}
