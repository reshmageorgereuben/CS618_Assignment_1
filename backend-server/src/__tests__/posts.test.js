import mongoose from "mongoose";
import { describe, expect, test, beforeAll } from "@jest/globals";
import {
  createPost,
  listAllPosts,
 // getPostById
 
} from "../services/posts.js";
import { Post } from "../db/models/posts.js";

import { createUser } from '../services/users.js'
let testUser = null
let createdSamplePosts = [];
// const samplePosts = [
//   { title: "Learning Redux", author: "Daniel Bugl", tags: ["redux"] },
//   { title: "Learn React Hooks", author: "Daniel Bugl", tags: ["react"] },
//   {
//     title: "Full-Stack React Projects",
//     author: "Daniel Bugl",
//     tags: ["react", "nodejs"],
//   },
//   { title: "Guide to TypeScript" },
// ];

//let createdSamplePosts = [];


beforeAll(async () => {
  testUser = await createUser({ username: 'sample', password: 'user' })

  
 const  samplePosts = [
    { title: 'Learning Redux', author: testUser._id, tags: ['redux'] },
    { title: 'Learn React Hooks', author: testUser._id, tags: ['react'] },
    {
      title: 'Full-Stack React Projects',
      author: testUser._id,
      tags: ['react', 'nodejs'],
    },
  ]
    createdSamplePosts = await Post.insertMany(samplePosts)
});

describe("listing posts", () => {
  test("should return all posts", async () => {
    const posts = await listAllPosts();
    expect(posts.length).toEqual(createdSamplePosts.length);
  });

  test("should return posts sorted by creation date descending by default", async () => {
    const posts = await listAllPosts();
    const sortedSamplePosts = createdSamplePosts.sort(
      (a, b) => b.createdAt - a.createdAt,
    );
    expect(posts.map((post) => post.createdAt)).toEqual(
      sortedSamplePosts.map((post) => post.createdAt),
    );
  });
});

test("should take into account provided sorting options", async () => {
  const posts = await listAllPosts({
    sortBy: "updatedAt",
    sortOrder: "ascending",
  });
  const sortedSamplePosts = createdSamplePosts.sort(
    (a, b) => a.updatedAt - b.updatedAt,
  );
  expect(posts.map((post) => post.updatedAt)).toEqual(
    sortedSamplePosts.map((post) => post.updatedAt),
  );
});


describe("creating posts", () => {
  test("with all parameters should succeed", async () => {
    const post = {
      title: "Hello Mongoose!",
      author: testUser._id,
      contents: "This post is stored in a MongoDB database using Mongoose.",
      tags: ["mongoose", "mongodb"],
    };
    const createdPost = await createPost(testUser._id, post);
    expect(createdPost._id).toBeInstanceOf(mongoose.Types.ObjectId);
    const foundPost = await Post.findById(createdPost._id);
    expect(foundPost).toEqual(expect.objectContaining(post));
    expect(foundPost.createdAt).toBeInstanceOf(Date);
    expect(foundPost.updatedAt).toBeInstanceOf(Date);
  }, 15000);


  test("without title should fail", async () => {
    const post = {
      author: testUser.username,
      contents: "Post with no title",
      tags: ["empty"],
    };
    try {
      await createPost(testUser._id,post);
    } catch (err) {
      expect(err).toBeInstanceOf(mongoose.Error.ValidationError);
      expect(err.message).toContain("`title` is required");
    }
  });

  test("with minimal parameters should succeed", async () => {
    const post = {
      title: "Only a title",
    };
    const createdPost = await createPost(testUser._id,post);
    expect(createdPost._id).toBeInstanceOf(mongoose.Types.ObjectId);
  }, 15000);
});


// describe("getting a post", () => {
//   test("should return the full post", async () => {
//     const post = await getPostById(createdSamplePosts[0]._id);
//     expect(post.toObject()).toEqual(createdSamplePosts[0].toObject());
//   });
//   test("should fail if the id does not exist", async () => {
//     const post = await getPostById("000000000000000000000000");
//     expect(post).toEqual(null);
//   });
// });


