import React from "react";
import GitHubCalendar from "react-github-calendar";
import { Row } from "react-bootstrap";

function Github({ username = "ashwail" }) {
  const url = `https://leetcard.jacoblin.cool/${encodeURIComponent(username)}?ext=heatmap&theme=dark&font=Baloo%202&bg=1a102d&border=9b59b6&text=ffffff&heat=9b59b6&radius=10`;

  return (
    <Row style={{ justifyContent: "center", paddingBottom: "30px", color: "white" }}>
      <h1 className="project-heading pb-4" style={{ textAlign: "center", width: "100%" }}>
        LeetCode <strong className="purple">Stats</strong>
      </h1>

      <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
        <a href={`https://leetcode.com/${username}`} target="_blank" rel="noreferrer" aria-label="Open LeetCode profile">
          <img
            src={url}
            alt={`LeetCode stats for ${username}`}
            style={{
              maxWidth: 2000,
              width: "100%",
              height: "auto",
              borderRadius: 12,
              boxShadow: "0 8px 30px rgba(155,89,182,0.25)",
              display: "block",
            }}
          />
        </a>
      </div>
    </Row>
  );
}

export default Github;
