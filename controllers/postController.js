const Post = require("../models/postModel");

// Головна сторінка
const getHome = (req, res) => {
  res.render("index");
};

// Отримати всі пости
const getPosts = (req, res) => {
  Post.find()
    .sort({ createdAt: -1 })
    .then((posts) => res.render("posts", { posts }))
    .catch((error) => {
      console.error("Finding error!", error);
      res.status(500).send("Помилка під час отримання постів");
    });
};

// Сторінка створення поста
const getAddPost = (req, res) => {
  res.render("add-post");
};

// Створення нового поста
const addPost = (req, res) => {
  const { title, description, author } = req.body;
  const post = new Post({ title, description, author });

  post
    .save()
    .then(() => res.redirect("/posts"))
    .catch((error) => {
      console.error("Saving error!", error);
      res.status(500).send("Помилка під час збереження поста");
    });
};

// Сторінка редагування поста
const getEditPost = (req, res) => {
  Post.findById(req.params.id)
    .then((post) => {
      if (!post) return res.status(404).send("Пост не знайдено");
      res.render("edit-post", { post });
    })
    .catch((error) => {
      console.error("Edit page error!", error);
      res.status(500).send("Помилка під час завантаження поста");
    });
};

// Оновлення поста
const updatePost = (req, res) => {
  const { title, description, author } = req.body;

  Post.findByIdAndUpdate(req.params.id, { title, description, author })
    .then(() => res.redirect("/posts"))
    .catch((error) => {
      console.error("Update error!", error);
      res.status(500).send("Помилка під час оновлення поста");
    });
};

// Видалення поста
const deletePost = (req, res) => {
  Post.findByIdAndDelete(req.params.id)
    .then(() => res.redirect("/posts"))
    .catch((error) => {
      console.error("Delete error!", error);
      res.status(500).send("Помилка під час видалення поста");
    });
};

module.exports = {
  getHome,
  getPosts,
  getAddPost,
  addPost,
  getEditPost,
  updatePost,
  deletePost,
};