import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchLorem } from "../actions/loremActions";

const LoremDisplay = () => {
  const dispatch = useDispatch();
  const { loading, title, body, error } = useSelector((state) => state.lorem);

  useEffect(() => {
    dispatch(fetchLorem());
  }, [dispatch]);

  const handleRefetch = () => {
    dispatch(fetchLorem());
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Fetching lorem ipsum data...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="error-state">
          <div className="error-icon">⚠️</div>
          <h3>Failed to fetch data</h3>
          <p>{error}</p>
        </div>
      );
    }

    if (title && body) {
      return (
        <div className="content">
          <div className="content-label">Title</div>
          <h2 className="content-title">{title}</h2>
          <hr className="content-divider" />
          <div className="content-label">Body</div>
          <p className="content-body">{body}</p>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="app-wrapper">
      <div className="app-header">
        <h1>Lorem Redux</h1>
        <p className="subtitle">API · Redux · React</p>
        <div className="redux-badge">
          <span>⚡</span> Redux State Management
        </div>
      </div>

      <div className="card">{renderContent()}</div>

      <button
        className="fetch-btn"
        onClick={handleRefetch}
        disabled={loading}
        style={{ maxWidth: "720px" }}
      >
        {loading ? "Fetching..." : "Fetch New Data"}
      </button>

      <div className="store-info">
        <div className="store-title">Redux Store State</div>
        <div>loading: {String(loading)}</div>
        <div>title: {title ? `"${title.slice(0, 40)}..."` : '""'}</div>
        <div>body: {body ? `"${body.slice(0, 40)}..."` : '""'}</div>
        <div>error: {error ? `"${error}"` : '""'}</div>
      </div>
    </div>
  );
};

export default LoremDisplay;
