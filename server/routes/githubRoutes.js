
const express = require("express");
const router = express.Router();

const getGitHubContributions = require("../services/githubService");

router.get("/contributions", async (req, res) => {
  try {
    const contributions = await getGitHubContributions();

    return res.status(200).json({
      success: true,
      data: contributions,
    });
  } catch (error) {
    console.error("GitHub API error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch GitHub contributions.",
    });
  }
});

module.exports = router;