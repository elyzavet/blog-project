const express = require("express");
const router = express.Router();
const {
  getHome,
  getPosts,
  getAddPost,
  addPost,
  getEditPost,
  updatePost,
  deletePost,
} = require("../controllers/postController");

router.get("/", getHome);
router.get("/posts", getPosts);
router.get("/add-post", getAddPost);
router.post("/add-post", addPost);
router.get("/edit-post/:id", getEditPost);
router.post("/edit-post/:id", updatePost);
router.post("/delete-post/:id", deletePost);

module.exports = router;