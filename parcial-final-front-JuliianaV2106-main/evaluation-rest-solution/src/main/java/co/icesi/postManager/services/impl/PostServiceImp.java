package co.icesi.postManager.services.impl;

import java.sql.Timestamp;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import co.icesi.postManager.model.Comments;
import co.icesi.postManager.model.Post;
import co.icesi.postManager.repositories.CommentsRepository;
import co.icesi.postManager.repositories.PostRepository;
import co.icesi.postManager.services.interfaces.PostService;

@Service
public class PostServiceImp implements PostService {

    @Autowired
    private PostRepository postRepository;

    @Autowired
    private CommentsRepository commentsRepository;

    @Override
    public Post createPost(Post post) {
        if (post.getCreatedAt() == null) {
            post.setCreatedAt(new Timestamp(System.currentTimeMillis()));
        }
        return postRepository.save(post);
    }

    @Override
    public Post updatePost(Post post) {
        if (postRepository.existsById(post.getId())) {
            return postRepository.save(post);
        }
        return null;
    }

    @Override
    public void deletePost(long postId) {
        if (postRepository.existsById(postId)) {
            postRepository.deleteById(postId);
        }
    }

    @Override
    public Post getPostById(long postId) {
        return postRepository.findById(postId).orElse(null);
    }

    @Override
    public List<Post> getAllPosts() {
        return postRepository.findAll();
    }

    @Override
    public Comments addCommentToPost(Post post, Comments comment) {
        if (comment.getCreatedAt() == null) {
            comment.setCreatedAt(new Timestamp(System.currentTimeMillis()));
        }
        comment.setPost(post);
        return commentsRepository.save(comment);
    }
}
